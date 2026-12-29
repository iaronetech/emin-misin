import { Platform } from 'react-native';
import { activeRoutines, intervalSlots, reconcileAlarms } from '../domain/notificationPlan';
import { AndroidImportance } from 'expo-notifications';
import * as Notifications from 'expo-notifications';
import {
  getSoundPreset,
  resolveSmartSoundForWeatherContext,
} from '../domain/soundCatalog';
import {
  parseTimeHHMM,
  pickMedicationReminderCopy,
} from '../domain/itemReminderLogic';
import { pickWittyRoutineBody } from '../domain/wittyCopy';
import { isForecastForDay } from '../domain/weatherLogic';
import {
  computeNextInactiveTriggerDate,
  pickTrollNotification,
  resolveTrollWeatherContext,
} from '../domain/trollNotifications';
import { getExtraLocaleCopy } from '../i18n/extraLocaleCopy';
import { getLocalePack } from '../i18n/localeRegistry';
import type {
  CheckSession,
  ItemCountdownTimer,
  ItemReminderConfig,
  Language,
  NotificationSoundId,
  NotificationTone,
  RoutineReminder,
  Scenario,
  TemperatureUnit,
  TrollReminderConfig,
  WeatherForecastSnapshot,
} from '../types/models';

export function configureNotificationHandler(): void {
  if (Platform.OS === 'web') return;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  } catch {
    // Ignore on unsupported runtimes
  }
}

export async function ensureNotificationPermissions(
  soundId: NotificationSoundId,
  request = true
): Promise<boolean> {
  if (Platform.OS === 'web') {
    return false;
  }

  try {
    if (Platform.OS === 'android') {
      const preset = getSoundPreset(soundId);
      const channel = await Notifications.setNotificationChannelAsync(preset.channelId, {
        name: `Departure Reminders (${preset.labelEn})`,
        importance:
          preset.id === 'silent'
            ? AndroidImportance.LOW
            : AndroidImportance.HIGH,
        vibrationPattern: [0, 200, 100, 200],
        lightColor: '#1D4ED8',
        sound: preset.fileName ?? undefined,
      });
      if (channel?.importance === AndroidImportance.NONE) return false;
    }

    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    if (!request || !current.canAskAgain) return false;

    const asked = await Notifications.requestPermissionsAsync();
    return asked.granted;
  } catch {
    return false;
  }
}

function buildRoutineCopy(
  routine: RoutineReminder,
  language: Language,
  tone: NotificationTone,
  seed: number = Date.now()
): { title: string; body: string } {
  const appName = getLocalePack(language).ui.appName;
  const wittyBody = pickWittyRoutineBody(language, seed);
  if (language === 'tr') {
    if (tone === 'troll') {
      return {
        title: `Dur bir saniye — ${routine.label} 👀`,
        body: wittyBody,
      };
    }
    if (tone === 'friendly') {
      return {
        title: `${appName} ${routine.label}`,
        body: wittyBody,
      };
    }
    return {
      title: `${appName} ${routine.label}`,
      body: 'Evden çıkmadan önce küçük bir kontrol, daha huzurlu bir gün.',
    };
  }

  if (language === 'en') {
    if (tone === 'troll') {
      return {
        title: `Hold on — ${routine.label} 👀`,
        body: wittyBody,
      };
    }
    if (tone === 'friendly') {
      return {
        title: `${appName} ${routine.label}`,
        body: wittyBody,
      };
    }
    return {
      title: `${appName} ${routine.label}`,
      body: 'A quick check before leaving brings a calmer day.',
    };
  }

  return {
    title:
      tone === 'troll'
        ? `${appName} — ${routine.label} 👀`
        : `${appName} ${routine.label}`,
    body: wittyBody,
  };
}

// ISO weekdays are Mon=1 ... Sun=7. Expo uses Sun=1 ... Sat=7.
function toExpoWeekday(isoWeekday: number): number {
  return isoWeekday === 7 ? 1 : isoWeekday + 1;
}

type Alarm = Notifications.NotificationRequestInput & { identifier: string };
const timerId = (itemId: string) => 'emin:timer:' + itemId;
const trollId = 'emin:inactive';

// Permission checks and scheduling must target the same Android channel.
export function planInactiveReminder(
  config: TrollReminderConfig,
  sessions: CheckSession[],
  forecast: WeatherForecastSnapshot | null,
  preferredSound: NotificationSoundId
) {
  const date = computeNextInactiveTriggerDate(sessions, config.triggerHour, config.triggerMinute);
  const usable = forecast && !forecast.isSimulated && !forecast.isFallbackLocation &&
    isForecastForDay(forecast, date) ? forecast : null;
  const context = resolveTrollWeatherContext(usable);
  return { date, forecast: usable, context, sound: resolveSmartSoundForWeatherContext(context, preferredSound) };
}

interface SyncResult {
  nextIso: string | null;
  scheduledTimers: Set<string>;
  failed: boolean;
}

let syncQueue = Promise.resolve();

// Never let a slower previous sync put a deleted reminder back on the device.
export function syncRoutineNotifications(...args: Parameters<typeof syncPlan>): Promise<SyncResult> {
  const run = syncQueue.then(() => syncPlan(...args)).catch(() => ({
    nextIso: null, scheduledTimers: new Set<string>(), failed: true,
  }));
  syncQueue = run.then(() => undefined);
  return run;
}

async function syncPlan(
  routines: RoutineReminder[],
  scenarios: Scenario[],
  language: Language,
  tone: NotificationTone,
  trollConfig?: TrollReminderConfig,
  sessions: CheckSession[] = [],
  forecast: WeatherForecastSnapshot | null = null,
  soundId: NotificationSoundId = 'door-lock',
  itemReminders: Record<string, ItemReminderConfig> = {},
  itemCountdowns: Record<string, ItemCountdownTimer> = {},
  temperatureUnit: TemperatureUnit = 'C'
): Promise<SyncResult> {
  const scheduledTimers = new Set<string>();
  if (Platform.OS === 'web') return { nextIso: null, scheduledTimers, failed: false };

  const alarms: Alarm[] = [];
  const sounds = new Set<NotificationSoundId>();
  const triggers = Notifications.SchedulableTriggerInputTypes;
  const add = (
    identifier: string,
    copy: { title: string; body: string },
    sound: NotificationSoundId,
    trigger: Notifications.SchedulableNotificationTriggerInput,
    data: Record<string, string>
  ) => {
    const preset = getSoundPreset(sound);
    sounds.add(sound);
    alarms.push({
      identifier,
      content: {
        title: copy.title,
        body: copy.body,
        sound: preset.fileName ?? false,
        data: { ...data, schedule: JSON.stringify([trigger, sound]) },
      },
      trigger: Platform.OS === 'android' ? { ...trigger, channelId: preset.channelId } : trigger,
    });
  };

  for (const routine of activeRoutines(routines, scenarios)) {
    const { id, hour, minute, scenarioId, weekdays } = routine;
    const copy = buildRoutineCopy(routine, language, tone, hour * 60 + minute);
    const data = { routineId: id, scenarioId };
    if (weekdays.length === 7) {
      add(`emin:routine:${id}:daily`, copy, soundId, { type: triggers.DAILY, hour, minute }, data);
    } else {
      for (const wd of weekdays) {
        add(`emin:routine:${id}:${wd}`, copy, soundId, {
          type: triggers.WEEKLY, weekday: toExpoWeekday(wd), hour, minute,
        }, data);
      }
    }
  }

  const medSound = soundId === 'silent' ? 'silent' : 'pill-shake';
  for (const reminder of Object.values(itemReminders)) {
    if (!reminder.enabled) continue;
    const { itemId, intervalHours, mode, note } = reminder;
    const data = { kind: 'item-reminder', itemId };
    const copy = pickMedicationReminderCopy(language, tone, note, itemId.length);
    const times = mode === 'interval' ? intervalSlots(reminder) : reminder.dailyTimes;
    if (mode === 'interval' && !times.length && intervalHours >= 1) {
      // Older configurations have no anchor. Retain their repeating request
      // across syncs until the user saves a new interval.
      add(`emin:med:${itemId}:interval`, copy, medSound, {
        type: triggers.TIME_INTERVAL, seconds: Math.round(intervalHours * 3600), repeats: true,
      }, data);
    }
    for (const time of times) {
      const slot = parseTimeHHMM(time);
      if (slot) add(`emin:med:${itemId}:${time}`, copy, medSound, { type: triggers.DAILY, ...slot }, data);
    }
  }

  const timerSound = soundId === 'silent' ? 'silent' : 'timer-ding';
  const { banners } = getExtraLocaleCopy(language);
  for (const timer of Object.values(itemCountdowns)) {
    const date = new Date(timer.endsAt);
    if (date.getTime() <= Date.now()) continue;
    add(timerId(timer.itemId), {
      title: banners.timerFinishedTitle(timer.label),
      body: banners.timerFinishedBody(timer.durationMinutes),
    }, timerSound, { type: triggers.DATE, date }, { kind: 'item-countdown', itemId: timer.itemId });
  }

  const next = trollConfig?.enabled
    ? planInactiveReminder(trollConfig, sessions, forecast, soundId)
    : null;
  if (next) {
    const { date, context, sound } = next;
    const copy = pickTrollNotification(context, language, next.forecast, date.getDate(), temperatureUnit);
    add(trollId, copy, sound, { type: triggers.DATE, date }, { kind: 'troll-inactive-weather', context });
  }

  const allowed = new Set<string>();
  for (const sound of sounds) {
    if (await ensureNotificationPermissions(sound, false)) allowed.add(getSoundPreset(sound).fileName ?? '');
  }
  const permitted = alarms.filter((alarm) => allowed.has(String(alarm.content.sound || '')));
  const { confirmed, failed } = await reconcileAlarms(permitted, {
    list: Notifications.getAllScheduledNotificationsAsync,
    cancel: Notifications.cancelScheduledNotificationAsync,
    schedule: Notifications.scheduleNotificationAsync,
  });
  for (const timer of Object.values(itemCountdowns)) {
    if (confirmed.has(timerId(timer.itemId))) scheduledTimers.add(timer.itemId);
  }
  return {
    nextIso: next && confirmed.has(trollId) ? next.date.toISOString() : null,
    scheduledTimers,
    failed: failed || permitted.length < alarms.length,
  };
}

export async function sendImmediateLocalNotification(
  title: string,
  body: string,
  soundId: NotificationSoundId,
  requestPermission = true
): Promise<void> {
  if (Platform.OS === 'web') return;

  try {
    const preset = getSoundPreset(soundId);
    const granted = await ensureNotificationPermissions(soundId, requestPermission);
    if (!granted) return;

    await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: preset.fileName ?? false },
      trigger: Platform.OS === 'android' ? { channelId: preset.channelId } : null,
    });
  } catch {
    // Safe no-op
  }
}
