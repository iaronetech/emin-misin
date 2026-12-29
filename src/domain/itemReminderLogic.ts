import type {
  ItemReminderConfig,
  Language,
  NotificationTone,
} from '../types/models';
import { getLocalePack } from '../i18n/localeRegistry.ts';
import { intervalSlots } from './notificationPlan.ts';

export const MEDICATION_ITEM_ID = 'opt-medications';

export const INTERVAL_HOUR_PRESETS = [1, 2, 3, 4, 6, 8, 12] as const;

export const DAILY_TIME_PRESETS = [
  '08:00',
  '09:00',
  '12:00',
  '14:00',
  '18:00',
  '21:00',
  '22:30',
] as const;

export function isReminderSupportedItem(item: {
  id: string;
  supportsReminder?: boolean;
}): boolean {
  return Boolean(item.supportsReminder || item.id === MEDICATION_ITEM_ID);
}

export function createDefaultItemReminder(
  itemId: string = MEDICATION_ITEM_ID
): ItemReminderConfig {
  return {
    itemId,
    enabled: false,
    mode: 'interval',
    intervalHours: 8,
    dailyTimes: ['09:00', '21:00'],
    note: '',
  };
}

/**
 * Validates and normalizes an "HH:MM" 24-hour string (returns null if invalid).
 */
export function normalizeTimeHHMM(raw: string): string | null {
  const match = raw.trim().match(/^(\d{1,2})[:.](\d{2})$/);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (
    !Number.isInteger(hour) ||
    !Number.isInteger(minute) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return null;
  }
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function parseTimeHHMM(time: string): { hour: number; minute: number } | null {
  const norm = normalizeTimeHHMM(time);
  if (!norm) return null;
  const [h, m] = norm.split(':').map(Number);
  return { hour: h, minute: m };
}

/**
 * Formats an active item reminder into a compact badge label for Home cards.
 */
export function formatReminderBadge(
  config: ItemReminderConfig | undefined,
  lang: Language
): string | null {
  if (!config || !config.enabled) return null;

  const noteSuffix = config.note?.trim() ? ` · ${config.note.trim()}` : '';

  if (config.mode === 'interval') {
    const hrs = Math.max(1, Math.round(config.intervalHours));
    return `${getLocalePack(lang).dynamic.medReminderBadge.hourly(hrs)}${noteSuffix}`;
  }

  const sorted = [...config.dailyTimes].sort();
  if (sorted.length === 0) return null;
  const shown = sorted.slice(0, 2).join(' · ');
  const extra = sorted.length > 2 ? ` +${sorted.length - 2}` : '';
  return `${shown}${extra}${noteSuffix}`;
}

/**
 * Computes the next trigger Date for previewing upcoming medication reminders.
 */
export function computeNextReminderDate(
  config: ItemReminderConfig,
  now: Date = new Date()
): Date | null {
  const slots = config.mode === 'interval' ? intervalSlots(config) : config.dailyTimes;
  if (config.mode === 'interval' && !slots.length) {
    const hrs = Math.max(1, Math.round(config.intervalHours));
    return new Date(now.getTime() + hrs * 60 * 60 * 1000);
  }

  const parsed = slots
    .map(parseTimeHHMM)
    .filter((v): v is { hour: number; minute: number } => v !== null)
    .sort((a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute));

  if (parsed.length === 0) return null;

  for (const slot of parsed) {
    const candidate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      slot.hour,
      slot.minute,
      0,
      0
    );
    if (candidate.getTime() > now.getTime()) {
      return candidate;
    }
  }

  // All today's times passed -> earliest slot tomorrow
  const first = parsed[0];
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    first.hour,
    first.minute,
    0,
    0
  );
}

const MED_JOKES_TR = [
  'Kutu kendi kendine boşalmıyor — bir bardak su al, iç ve tikle!',
  'İlaç saati çaldı şampiyon! Şimdi iç ki 2 saat sonra “içtim mi?” krizi gelmesin.',
  'Tek yudum su, tek yeşil tik, sıfır şüphe. İlacını aksatma!',
  'Gelecekteki sen rica ediyor: şunu şimdi içip saat damgasını bas.',
];

const MED_JOKES_EN = [
  'Pills do not work by sitting nicely in the bottle — grab water and tap!',
  'Dose time, champ! Take it now so you do not wonder two hours later.',
  'One sip of water, one green checkmark, zero guesswork.',
  'Future-you says please take your meds now and log the timestamp.',
];

export function pickMedicationReminderCopy(
  lang: Language,
  tone: NotificationTone,
  note?: string,
  seed: number = Date.now()
): { title: string; body: string } {
  const cleanNote = note?.trim();

  if (lang !== 'tr' && lang !== 'en') {
    const label = cleanNote || getLocalePack(lang).items[MEDICATION_ITEM_ID]?.title || '💊';
    const pool = getLocalePack(lang).dynamic.medReminderCopy(label);
    return pool[Math.abs(seed) % pool.length];
  }

  if (lang === 'en') {
    const title = cleanNote ? `💊 Time for ${cleanNote}!` : '💊 Did you take your medicine?';
    if (tone === 'calm') {
      return {
        title,
        body: 'A gentle reminder for your scheduled dose. Tap once taken.',
      };
    }
    return {
      title,
      body: MED_JOKES_EN[Math.abs(seed) % MED_JOKES_EN.length],
    };
  }

  const title = cleanNote ? `💊 ${cleanNote} zamanı!` : '💊 İlacını içtin mi?';
  if (tone === 'calm') {
    return {
      title,
      body: 'Planladığın ilaç saati geldi. İçtikten sonra işaretleyip kaydını tutabilirsin.',
    };
  }
  return {
    title,
    body: MED_JOKES_TR[Math.abs(seed) % MED_JOKES_TR.length],
  };
}
