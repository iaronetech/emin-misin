import { Platform } from 'react-native';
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
  soundId: NotificationSoundId = 'door-lock'
): Promise<boolean> {
  if (Platform.OS === 'web') {
    return true;
  }

  try {
    if (Platform.OS === 'android') {
      const preset = getSoundPreset(soundId);
      await Notifications.setNotificationChannelAsync(preset.channelId, {
        name: `Departure Reminders (${preset.labelEn})`,
        importance:
          preset.id === 'silent'
            ? Notifications.AndroidImportance.LOW
            : Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 200, 100, 200],
        lightColor: '#1D4ED8',
        sound: preset.fileName ?? undefined,
      });
    }

    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;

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

/**
 * Cancels previously scheduled routine reminders and reschedules all enabled routines.
 * Weekday mapping: our model uses 1=Mon..7=Sun; Expo weekly trigger uses 1=Sun..7=Sat.
 */
function toExpoWeekday(isoWeekday: number): number {
  return isoWeekday === 7 ? 1 : isoWeekday + 1;
}

export async function syncRoutineNotifications(
  routines: RoutineReminder[],
  language: Language,
  tone: NotificationTone,
  trollConfig?: TrollReminderConfig,
  sessions: CheckSession[] = [],
  forecast: WeatherForecastSnapshot | null = null,
  soundId: NotificationSoundId = 'door-lock',
  itemReminders: Record<string, ItemReminderConfig> = {},
  itemCountdowns: Record<string, ItemCountdownTimer> = {},
  temperatureUnit: TemperatureUnit = 'C'
): Promise<string | null> {
  const preset = getSoundPreset(soundId);
  const soundSetting: string | boolean = preset.fileName ?? false;

  const nextTrollDate = trollConfig?.enabled
    ? computeNextInactiveTriggerDate(
        sessions,
        trollConfig.triggerHour,
        trollConfig.triggerMinute
      )
    : null;

  if (Platform.OS === 'web') {
    return nextTrollDate ? nextTrollDate.toISOString() : null;
  }

  try {
    await Notifications.cancelAllScheduledNotificationsAsync();

    const enabledRoutines = routines.filter(
      (r) => r.enabled && r.weekdays.length > 0
    );
    const enabledItemReminders = Object.values(itemReminders).filter(
      (cfg) =>
        cfg.enabled &&
        (cfg.mode === 'interval'
          ? cfg.intervalHours >= 1
          : cfg.dailyTimes.length > 0)
    );
    const nowMs = Date.now();
    const activeCountdowns = Object.values(itemCountdowns).filter(
      (t) => new Date(t.endsAt).getTime() > nowMs + 2000
    );
    const shouldScheduleAnything =
      enabledRoutines.length > 0 ||
      enabledItemReminders.length > 0 ||
      activeCountdowns.length > 0 ||
      Boolean(nextTrollDate);
    if (!shouldScheduleAnything) return null;

    const granted = await ensureNotificationPermissions(soundId);
    if (!granted) return nextTrollDate ? nextTrollDate.toISOString() : null;

    for (const routine of enabledRoutines) {
      const { title, body } = buildRoutineCopy(routine, language, tone);

      if (routine.weekdays.length === 7) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title,
            body,
            sound: soundSetting,
            data: { routineId: routine.id, scenarioId: routine.scenarioId },
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: routine.hour,
            minute: routine.minute,
            channelId: Platform.OS === 'android' ? preset.channelId : undefined,
          },
        });
      } else {
        for (const wd of routine.weekdays) {
          await Notifications.scheduleNotificationAsync({
            content: {
              title,
              body,
              sound: soundSetting,
              data: { routineId: routine.id, scenarioId: routine.scenarioId },
            },
            trigger: {
              type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
              weekday: toExpoWeekday(wd),
              hour: routine.hour,
              minute: routine.minute,
              channelId: Platform.OS === 'android' ? preset.channelId : undefined,
            },
          });
        }
      }
    }

    // Schedule hourly interval or daily medication / item reminders (uses pill-shake sound unless silent)
    const medSoundId: NotificationSoundId =
      soundId === 'silent' ? 'silent' : 'pill-shake';
    const medPreset = getSoundPreset(medSoundId);
    const medSoundSetting: string | boolean = medPreset.fileName ?? false;
    if (enabledItemReminders.length > 0 && Platform.OS === 'android') {
      await ensureNotificationPermissions(medSoundId);
    }

    for (const reminder of enabledItemReminders) {
      const copy = pickMedicationReminderCopy(language, tone, reminder.note);
      if (reminder.mode === 'interval') {
        const seconds = Math.max(60, Math.round(reminder.intervalHours * 3600));
        await Notifications.scheduleNotificationAsync({
          content: {
            title: copy.title,
            body: copy.body,
            sound: medSoundSetting,
            data: { kind: 'item-reminder', itemId: reminder.itemId },
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds,
            repeats: true,
            channelId: Platform.OS === 'android' ? medPreset.channelId : undefined,
          },
        });
      } else {
        for (const timeStr of reminder.dailyTimes) {
          const parsed = parseTimeHHMM(timeStr);
          if (!parsed) continue;
          await Notifications.scheduleNotificationAsync({
            content: {
              title: copy.title,
              body: copy.body,
              sound: medSoundSetting,
              data: { kind: 'item-reminder', itemId: reminder.itemId },
            },
            trigger: {
              type: Notifications.SchedulableTriggerInputTypes.DAILY,
              hour: parsed.hour,
              minute: parsed.minute,
              channelId: Platform.OS === 'android' ? medPreset.channelId : undefined,
            },
          });
        }
      }
    }

    // Schedule one-shot appliance / cooking countdown alerts (uses timer-ding sound unless silent)
    const timerSoundId: NotificationSoundId =
      soundId === 'silent' ? 'silent' : 'timer-ding';
    const timerPreset = getSoundPreset(timerSoundId);
    const timerSoundSetting: string | boolean = timerPreset.fileName ?? false;
    if (activeCountdowns.length > 0 && Platform.OS === 'android') {
      await ensureNotificationPermissions(timerSoundId);
    }

    const extra = getExtraLocaleCopy(language);
    for (const timer of activeCountdowns) {
      const targetDate = new Date(timer.endsAt);
      await Notifications.scheduleNotificationAsync({
        content: {
          title: extra.banners.timerFinishedTitle(timer.label),
          body: extra.banners.timerFinishedBody(timer.durationMinutes),
          sound: timerSoundSetting,
          data: { kind: 'item-countdown', itemId: timer.itemId },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: targetDate,
          channelId: Platform.OS === 'android' ? timerPreset.channelId : undefined,
        },
      });
    }

    // Schedule the smart "didn't check in today + weather" alert with matching weather sound
    if (nextTrollDate) {
      // Today's real forecast must not be presented as tomorrow's weather.
      const usable =
        forecast && !forecast.isSimulated && isForecastForDay(forecast, nextTrollDate)
          ? forecast
          : null;
      const context = resolveTrollWeatherContext(usable);
      const trollMsg = pickTrollNotification(
        context,
        language,
        usable,
        undefined,
        temperatureUnit
      );
      const ctxSoundId = resolveSmartSoundForWeatherContext(context, soundId);
      const ctxPreset = getSoundPreset(ctxSoundId);
      if (Platform.OS === 'android' && ctxSoundId !== soundId) {
        await ensureNotificationPermissions(ctxSoundId);
      }
      await Notifications.scheduleNotificationAsync({
        content: {
          title: trollMsg.title,
          body: trollMsg.body,
          sound: ctxPreset.fileName ?? false,
          data: { kind: 'troll-inactive-weather', context },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: nextTrollDate,
          channelId: Platform.OS === 'android' ? ctxPreset.channelId : undefined,
        },
      });
    }
  } catch {
    // Graceful no-op if Expo Go restricts scheduling
  }

  return nextTrollDate ? nextTrollDate.toISOString() : null;
}

export async function sendImmediateLocalNotification(
  title: string,
  body: string,
  soundId: NotificationSoundId = 'door-lock'
): Promise<void> {
  if (Platform.OS === 'web') return;

  try {
    const preset = getSoundPreset(soundId);
    const granted = await ensureNotificationPermissions(soundId);
    if (!granted) return;

    await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: preset.fileName ?? false },
      trigger: Platform.OS === 'android' ? { channelId: preset.channelId } : null,
    });
  } catch {
    // Safe no-op
  }
}
