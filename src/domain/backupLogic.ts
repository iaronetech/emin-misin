import { REWARD_PACKS, withDevicePacks } from './rewardPacks.ts';
import { z } from 'zod';
import { isSupportedLanguage } from '../i18n/languages.ts';
import { NOTIFICATION_SOUND_PRESETS } from './soundCatalog.ts';
import { pruneExpiredPhotoProofs } from './logic.ts';
import type { AppPersistedState, ItemIconName, Language, PhotoRetentionDays } from '../types/models';

export const BACKUP_FORMAT_ID = 'emin-misin-backup-v1';

export interface AppBackupEnvelope {
  format: typeof BACKUP_FORMAT_ID;
  exportedAt: string;
  appVersion: string;
  state: AppPersistedState;
}

export interface BackupParseResult {
  ok: boolean;
  state?: AppPersistedState;
  expiredPhotoUris?: string[];
  summary?: {
    scenariosCount: number;
    sessionsCount: number;
    customItemsCount: number;
  };
  errorCode?: 'empty' | 'invalid-json' | 'invalid-schema' | 'restore-failed';
}

// A local undo can contain the same proof in history and in the active list.
// Neither restoring nor changing settings may extend a previous expiry date.
export function pruneRollbackPhotos(
  source: AppPersistedState,
  currentDays: PhotoRetentionDays = 0,
  now = new Date()
) {
  const ownDays = source.preferences.photoRetentionDays;
  const days = currentDays && (!ownDays || currentDays < ownDays) ? currentDays : ownDays;
  const { updatedSessions, expiredUris } = pruneExpiredPhotoProofs(source.sessions, days, now);
  if (!days) return { state: source, expiredUris };
  const cutoff = now.getTime() - days * 86_400_000;
  const entries = { ...source.active.entries };
  for (const [key, entry] of Object.entries(entries)) {
    if (entry.photoUri && Date.parse(entry.checkedAt) < cutoff) {
      expiredUris.push(entry.photoUri);
      const { photoUri: _removed, ...rest } = entry;
      entries[key] = rest;
    }
  }
  const state = expiredUris.length
    ? { ...source, sessions: updatedSessions, active: { ...source.active, entries } }
    : source;
  return { state, expiredUris };
}

// Keep references to local files out of portable backups, even for opted-in exports.
// Imports from earlier versions also pass through this filter.
function portableState(state: AppPersistedState, includePrivate: boolean): AppPersistedState {
  return {
    ...state,
    preferences: { ...state.preferences, unlockedPacks: undefined, rewardProgress: undefined },
    active: {
      ...state.active,
      entries: Object.fromEntries(Object.entries(state.active.entries).map(([id, entry]) => [
        id, {
          itemId: entry.itemId,
          checkedAt: entry.checkedAt,
          location: includePrivate ? entry.location : undefined,
          locationStatus: includePrivate && entry.location ? 'saved' : undefined,
        },
      ])),
    },
    sessions: state.sessions.map((session) => ({
      ...session,
      events: session.events.map((event) => ({
        ...event,
        photoUri: undefined,
        location: includePrivate ? event.location : undefined,
      })),
    })),
    quickContact: includePrivate ? state.quickContact : undefined,
    lastParkedLocation: includePrivate ? state.lastParkedLocation : null,
    homeLocation: {
      ...state.homeLocation,
      radarGeneration: undefined,
      lastEvent: state.homeLocation.lastEvent && { ...state.homeLocation.lastEvent, regionId: undefined },
      enabled: false,
      ...(!includePrivate && {
        latitude: null, longitude: null, label: '', lastEvent: undefined, lastEnteredAt: undefined,
      }),
    },
    // A portable file must not grant location-sharing consent or carry another
    // device's last successful sync time into the destination.
    weather: { ...state.weather, enabled: false, snapshot: null },
    widget: { ...state.widget, lastSyncedAt: null },
    trollReminders: { ...state.trollReminders, lastScheduledFor: null },
    itemReminders: includePrivate ? state.itemReminders : Object.fromEntries(
      Object.entries(state.itemReminders ?? {}).map(([id, value]) => [id, { ...value, note: undefined }])
    ),
  };
}

export function serializeAppBackup(
  state: AppPersistedState,
  now: Date = new Date(),
  includePrivate = false
): string {
  const envelope: AppBackupEnvelope = {
    format: BACKUP_FORMAT_ID,
    exportedAt: now.toISOString(),
    appVersion: '1.0.0',
    state: portableState(state, includePrivate),
  };
  return JSON.stringify(envelope, null, 2);
}

const id = z.string().regex(/^[\w-]+$/).refine((key) => !(key in Object.prototype));
const iso = z.iso.datetime({ offset: true });
const hour = z.int().min(0).max(23);
const minute = z.int().min(0).max(59);
const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-180).max(180);
const icon = z.custom<ItemIconName>((v) => typeof v === 'string' && /^[a-z0-9-]+-outline$/.test(v));
const location = z.object({
  latitude, longitude, label: z.string().optional(), capturedAt: iso,
  accuracyMeters: z.number().optional(),
});
const fields = {
  title: z.string(), titleEn: z.string().optional(), isCritical: z.boolean(),
  isUserEdited: z.boolean().optional(),
};
const past = { icon, pastLabel: z.string(), pastLabelEn: z.string().optional() };
const item = z.object({
  id, ...fields, ...past, subtitle: z.string(), subtitleEn: z.string().optional(),
  capturesLocation: z.boolean().optional(), supportsReminder: z.boolean().optional(),
  supportsCountdown: z.boolean().optional(), supportsQuickMessage: z.boolean().optional(),
});
const proof = { itemId: id, checkedAt: iso, location: location.optional(), photoUri: z.string().optional() };
const uniqueIds = (items: { id: string }[]) => new Set(items.map((i) => i.id)).size === items.length;
const scenario = z.object({
  id, icon, name: z.string().min(1), nameEn: z.string().optional(), isBuiltIn: z.boolean().optional(),
  items: z.array(item.extend({ enabled: z.boolean() })).refine(uniqueIds),
});
const session = z.object({
  id, scenarioId: id, scenarioName: z.string(), scenarioNameEn: z.string().optional(),
  completedAt: iso,
  events: z.array(z.object({ id, ...fields, ...past, ...proof })).min(1).refine(uniqueIds),
  missed: z.array(z.object({ itemId: id, ...fields })).optional(),
}).refine((s) => {
  const ids = [...s.events, ...(s.missed ?? [])].map((e) => e.itemId);
  return new Set(ids).size === ids.length;
});
const activeEntry = z.object({
  ...proof, locationStatus: z.enum(['capturing', 'saved', 'denied', 'error']).optional(),
});
const alertConfig = z.object({
  enabled: z.boolean(), dismissedDateKey: z.iso.date().nullable(), dismissedItemIds: z.array(id),
});
const reminder = z.object({
  itemId: id, enabled: z.boolean(), mode: z.enum(['interval', 'daily']),
  intervalHours: z.int().positive().max(24), intervalStartedAt: iso.optional(),
  dailyTimes: z.array(z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/)),
  note: z.string().optional(),
}).refine((m) => !m.enabled || m.mode !== 'daily' || m.dailyTimes.length > 0);

const stateSchema = z.object({
  version: z.int().positive(),
  preferences: z.object({
    language: z.custom<Language>(isSupportedLanguage), languageManuallySet: z.boolean(),
    temperatureUnit: z.enum(['C', 'F']).optional(), themeMode: z.enum(['light', 'dark', 'system']),
    themePack: z.enum(REWARD_PACKS).optional(),
    notificationTone: z.enum(['calm', 'friendly', 'troll']),
    notificationSound: z.enum(NOTIFICATION_SOUND_PRESETS.map((s) => s.id)),
    itemCheckSoundsEnabled: z.boolean(), photoRetentionDays: z.literal([0, 7, 30]),
    userName: z.string(), onboardingCompleted: z.boolean(),
  }),
  scenarios: z.array(scenario).min(1).refine(uniqueIds),
  active: z.object({
    scenarioId: id, entries: z.record(id, activeEntry), completedSessionId: id.nullable(),
    completedAt: iso.nullable(), lastActiveDate: z.iso.date(),
  }),
  sessions: z.array(session).refine(uniqueIds),
  routines: z.array(z.object({
    id, label: z.string(), hour, minute, weekdays: z.array(z.int().min(1).max(7)).min(1),
    scenarioId: id, enabled: z.boolean(),
  })).refine(uniqueIds),
  homeLocation: z.object({
    enabled: z.boolean(), latitude: latitude.nullable(), longitude: longitude.nullable(),
    radiusMeters: z.number().positive(), label: z.string(), lastEnteredAt: iso.optional(),
    lastEvent: z.object({
      type: z.enum(['enter', 'exit']), at: iso, outcome: z.enum(['reminded', 'reassured', 'reset']),
    }).optional(),
  }).refine((h) => (h.latitude === null) === (h.longitude === null)),
  weather: alertConfig,
  smartAlerts: alertConfig.optional(),
  widget: z.object({ enabled: z.boolean(), showWeatherHint: z.boolean(), lastSyncedAt: iso.nullable() }),
  trollReminders: z.object({
    enabled: z.boolean(), triggerHour: hour, triggerMinute: minute, lastScheduledFor: iso.nullable(),
  }),
  customOptionalItems: z.array(item.extend({
    isCustom: z.boolean().optional(), category: z.enum([
      'home-safety', 'home-care', 'bag-prep', 'self-care', 'personal-prep', 'transport',
      'special-events', 'social-etiquette', 'travel-outdoors', 'pets-plants', 'night', 'sport-family', 'custom',
    ]),
  })).refine(uniqueIds),
  lastParkedLocation: location.nullable().optional(),
  itemReminders: z.record(id, reminder).optional(),
  itemCountdowns: z.record(id, z.object({
    itemId: id, label: z.string(), durationMinutes: z.number().positive(), endsAt: iso,
  })).optional(),
  quickContact: z.object({ name: z.string(), phone: z.string() }).optional(),
  criticalOverrides: z.record(id, z.boolean()).optional(),
}).refine((s) => {
  const current = s.scenarios.find((scenario) => scenario.id === s.active.scenarioId);
  if (!current || s.routines.some((r) => !s.scenarios.some((sc) => sc.id === r.scenarioId))) return false;
  const activeIds = new Set(current.items.map((it) => it.id));
  if (Object.keys(s.active.entries).some((key) => !activeIds.has(key) && !/^(smart|weather)-/.test(key))) return false;
  for (const map of [s.active.entries, s.itemReminders, s.itemCountdowns]) {
    if (Object.entries(map ?? {}).some(([key, value]) => key !== value.itemId)) return false;
  }
  // Historical sessions outlive edited/deleted items and scenarios.
  if (!s.active.completedSessionId) return !s.active.completedAt;
  return s.sessions.some((session) =>
    session.id === s.active.completedSessionId && session.scenarioId === current.id &&
    session.completedAt === s.active.completedAt
  );
});

const envelope = z.object({
  format: z.literal(BACKUP_FORMAT_ID), exportedAt: iso,
  appVersion: z.string().min(1), state: z.record(z.string(), z.unknown()),
});

export function parseAppBackup(
  rawJson: string,
  fallback: AppPersistedState,
  source: 'external' | 'local-rollback' = 'external',
  devicePacks = fallback.preferences.unlockedPacks,
  deviceProgress = fallback.preferences.rewardProgress,
  currentRetention?: PhotoRetentionDays
): BackupParseResult {
  if (!rawJson.trim()) return { ok: false, errorCode: 'empty' };
  let data: unknown;
  try {
    data = JSON.parse(rawJson);
  } catch {
    return { ok: false, errorCode: 'invalid-json' };
  }
  const invalid: BackupParseResult = { ok: false, errorCode: 'invalid-schema' };
  if (!data || typeof data !== 'object') return invalid;
  if ('format' in data) {
    const parsed = envelope.safeParse(data);
    if (!parsed.success) return invalid;
    data = parsed.data.state;
  }
  const parsed = stateSchema.safeParse(data);
  if (!parsed.success || parsed.data.version > fallback.version) return invalid;
  const state: AppPersistedState = {
    ...fallback,
    ...parsed.data,
    homeLocation: { ...parsed.data.homeLocation, enabled: false },
    weather: { ...parsed.data.weather, snapshot: null },
  };
  const rollback = source === 'local-rollback' ? pruneRollbackPhotos(state, currentRetention) : null;
  const restored = rollback?.state ?? portableState(state, true);
  restored.preferences = withDevicePacks(restored.preferences, devicePacks, deviceProgress);
  return {
    ok: true,
    state: restored,
    expiredPhotoUris: rollback?.expiredUris,
    summary: {
      scenariosCount: state.scenarios.length,
      sessionsCount: state.sessions.length,
      customItemsCount: state.customOptionalItems.length,
    },
  };
}
