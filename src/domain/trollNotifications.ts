import type {
  CheckSession,
  Language,
  TemperatureUnit,
  WeatherForecastSnapshot,
} from '../types/models';
import { formatTemperature } from '../i18n/languages.ts';
import { getLocalePack } from '../i18n/localeRegistry.ts';
import { formatLocalDateKey } from './logic.ts';
import { deriveWeatherSuggestions } from './weatherLogic.ts';

export type TrollContextKind = 'rain' | 'cold-evening' | 'wind' | 'sun' | 'inactive';

export interface TrollNotificationMessage {
  context: TrollContextKind;
  title: string;
  body: string;
}

export function hasCheckedInToday(
  sessions: CheckSession[],
  now: Date = new Date()
): boolean {
  const todayKey = formatLocalDateKey(now);
  return sessions.some(
    (s) => formatLocalDateKey(new Date(s.completedAt)) === todayKey
  );
}

/**
 * Resolves the highest-priority weather context for a troll notification.
 * Falls back to 'inactive' if weather is calm or unavailable.
 */
export function resolveTrollWeatherContext(
  forecast: WeatherForecastSnapshot | null
): TrollContextKind {
  if (!forecast) return 'inactive';
  const suggestions = deriveWeatherSuggestions(forecast, []);
  if (suggestions.length === 0) return 'inactive';
  const kind = suggestions[0].weatherKind;
  if (kind === 'rain' || kind === 'storm') return 'rain';
  if (kind === 'cold-evening' || kind === 'freeze' || kind === 'temp-swing') {
    return 'cold-evening';
  }
  if (kind === 'wind' || kind === 'pollen') return 'wind';
  if (kind === 'sun') return 'sun';
  return 'inactive';
}

/**
 * Picks a funny Mom-proverb / troll-proverb notification matching the context and language.
 * Pass `seedIndex` for deterministic testing or omit for random variety.
 */
export function pickTrollNotification(
  context: TrollContextKind,
  language: Language,
  forecast?: WeatherForecastSnapshot | null,
  seedIndex?: number,
  temperatureUnit: TemperatureUnit = 'C'
): TrollNotificationMessage {
  const pool = getLocalePack(language).trollPools[context];
  const idx =
    typeof seedIndex === 'number'
      ? Math.abs(seedIndex) % pool.length
      : Math.floor(Math.random() * pool.length);
  const picked = pool[idx];

  // Enrich cold-evening message with actual evening temp in the user's °C / °F unit
  let body = picked.body;
  if (context === 'cold-evening' && forecast) {
    const tempStr = formatTemperature(forecast.eveningMinC, temperatureUnit);
    if (language === 'tr') {
      body = body.replace('buz gibi olacak', `${tempStr}'ye düşecek`);
    } else if (language === 'en') {
      body = body.replace('dropping cold tonight', `dropping to ${tempStr} tonight`);
    } else if (!body.includes('°')) {
      body = `${body} (${tempStr})`;
    }
  }

  return {
    context,
    title: picked.title,
    body,
  };
}

/**
 * Computes the next Date when the "didn't open app today" troll notification should fire:
 * - If the user HAS NOT checked in today AND trigger time is still in the future today -> fires TODAY.
 * - Otherwise (already checked in today OR trigger hour already passed) -> fires TOMORROW at triggerHour:triggerMinute.
 */
export function computeNextInactiveTriggerDate(
  sessions: CheckSession[],
  triggerHour: number,
  triggerMinute: number,
  now: Date = new Date()
): Date {
  const checkedToday = hasCheckedInToday(sessions, now);
  const candidate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    triggerHour,
    triggerMinute,
    0,
    0
  );

  if (!checkedToday && candidate.getTime() > now.getTime() + 60 * 1000) {
    return candidate;
  }

  // Schedule for tomorrow
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    triggerHour,
    triggerMinute,
    0,
    0
  );
}
