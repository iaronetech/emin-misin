import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { getSoundPreset } from '../domain/soundCatalog';
import { isForecastForDay } from '../domain/weatherLogic';
import {
  computeNextInactiveTriggerDate,
  pickTrollNotification,
  resolveTrollWeatherContext,
} from '../domain/trollNotifications';
import type {
  CheckSession,
  Language,
  NotificationSoundId,
  NotificationTone,
  RoutineReminder,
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
        lightColor: '#0F544D',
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
  tone: NotificationTone
): { title: string; body: string } {
  const appName = language === 'en' ? 'Are You Sure?' : 'Emin misin?';
  if (language === 'en') {
    if (tone === 'troll') {
      return {
        title: `As every mom says… ${routine.label}`,
        body: 'Check your locks and stove before leaving, sweetheart — no walking back in shame!',
      };
    }
    if (tone === 'friendly') {
      return {
        title: `${appName} ${routine.label}`,
        body: 'Quick check before heading out — door, stove, keys. Future-you says thanks!',
      };
    }
    return {
      title: `${appName} ${routine.label}`,
      body: 'A quick check before leaving brings a calmer day.',
    };
  }

  if (tone === 'troll') {
    return {
      title: `Bir anne sözü der ki… (${routine.label})`,
      body: 'Yavrum kapıya ocağa bakmadan fırlama! Sonra 2 durak sonra "acaba?" diye geri yürürsün.',
    };
  }
  if (tone === 'friendly') {
    return {
      title: `${appName} ${routine.label}`,
      body: 'Çıkmadan hızlı bir bakış: kapı, ocak, anahtar tamam mı? Yolda kafan rahat olsun!',
    };
  }
  return {
    title: `${appName} ${routine.label}`,
    body: 'Evden çıkmadan önce küçük bir kontrol, daha huzurlu bir gün.',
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
  soundId: NotificationSoundId = 'door-lock'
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
    const shouldScheduleAnything =
      enabledRoutines.length > 0 || Boolean(nextTrollDate);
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

    // Schedule the smart "didn't check in today + weather" Mom-proverb / Troll alert
    if (nextTrollDate) {
      // Today's real forecast must not be presented as tomorrow's weather.
      const usable =
        forecast && !forecast.isSimulated && isForecastForDay(forecast, nextTrollDate)
          ? forecast
          : null;
      const context = resolveTrollWeatherContext(usable);
      const trollMsg = pickTrollNotification(context, language, usable);
      await Notifications.scheduleNotificationAsync({
        content: {
          title: trollMsg.title,
          body: trollMsg.body,
          sound: soundSetting,
          data: { kind: 'troll-inactive-weather', context },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: nextTrollDate,
          channelId: Platform.OS === 'android' ? preset.channelId : undefined,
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
