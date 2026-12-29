import { withDevicePacks } from '../domain/rewardPacks';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { createStateWriter } from '../domain/stateWriter';
import { pruneRollbackPhotos } from '../domain/backupLogic';
import { createInitialState, DEFAULT_SCENARIOS } from '../domain/defaults';
import { MEDICATION_ITEM_ID } from '../domain/itemReminderLogic';
import { PROMOTED_CRITICAL_V5_IDS } from '../domain/optionalCatalog';
import { PARKING_ITEM_ID } from '../domain/parkingLocationLogic';
import type { PendingGeofenceEvent } from '../domain/logic';
import type { AppPersistedState, HomeLocationConfig, Language, TemperatureUnit } from '../types/models';
import {
  detectDefaultTemperatureUnit,
  detectSupportedLanguage,
  isSupportedLanguage,
} from '../i18n/languages';
import * as photos from './photoStorage';

export const STORAGE_KEY = '@emin_misin/app_state_v1';
const ROLLBACK_KEY = '@emin_misin/before_restore';
const CORRUPT_BACKUP_KEY = '@emin_misin/app_state_corrupt';
const GEOFENCE_EVENTS_KEY = '@emin_misin/geofence_events_v1';

export function detectDeviceLanguage(): Language {
  try {
    const locales = Localization.getLocales();
    return detectSupportedLanguage(locales[0]?.languageCode);
  } catch {
    return 'tr';
  }
}

export function detectDeviceTemperatureUnit(): TemperatureUnit {
  try {
    const locales = Localization.getLocales();
    return detectDefaultTemperatureUnit(locales[0]?.regionCode);
  } catch {
    return 'C';
  }
}

export interface LoadResult {
  revision?: string | null;
  state: AppPersistedState;
  /** recovered: damaged record was backed up; unreadable: must not be overwritten. */
  status: 'ok' | 'new' | 'recovered' | 'unreadable';
  /** Unreferenced photos may be removed only when the whole history is known. */
  canSweepPhotos: boolean;
}

/** Recovery placeholders cannot safely replace a phone's existing alarm plan. */
export function hasDeviceState(result: LoadResult): boolean {
  return result.status === 'ok' || result.status === 'new';
}

export async function loadAppState(): Promise<LoadResult> {
  const detectedLang = detectDeviceLanguage();
  const detectedTempUnit = detectDeviceTemperatureUnit();
  const fallback = createInitialState(detectedLang, detectedTempUnit);

  let raw: string | null = null;
  try {
    raw = await AsyncStorage.getItem(STORAGE_KEY);
  } catch {
    return { state: fallback, status: 'unreadable', canSweepPhotos: false };
  }
  if (raw === null) return { state: fallback, status: 'new', canSweepPhotos: false };

  let merged: AppPersistedState;
  try {
    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    const prevVersion = parsed.version ?? 1;
    let scenarios =
      Array.isArray(parsed.scenarios) && parsed.scenarios.length > 0
        ? parsed.scenarios
        : fallback.scenarios;

    // One-time v2 migration: add the auto-GPS parking check to daily-departure
    if (prevVersion < 2) {
      const defaultParkingItem = DEFAULT_SCENARIOS[0]?.items.find(
        (it) => it.id === PARKING_ITEM_ID
      );
      if (defaultParkingItem) {
        scenarios = scenarios.map((sc) =>
          sc.id === 'daily-departure' &&
          !sc.items.some((it) => it.id === PARKING_ITEM_ID)
            ? { ...sc, items: [...sc.items, defaultParkingItem] }
            : sc
        );
      }
    }

    // One-time v3 migration: add the hourly-reminder medication check to daily-departure
    if (prevVersion < 3) {
      const defaultMedItem = DEFAULT_SCENARIOS[0]?.items.find(
        (it) => it.id === MEDICATION_ITEM_ID
      );
      if (defaultMedItem) {
        scenarios = scenarios.map((sc) => {
          if (sc.id !== 'daily-departure') return sc;
          const existing = sc.items.find((it) => it.id === MEDICATION_ITEM_ID);
          if (existing) {
            return {
              ...sc,
              items: sc.items.map((it) =>
                it.id === MEDICATION_ITEM_ID
                  ? {
                      ...it,
                      title: defaultMedItem.title,
                      titleEn: defaultMedItem.titleEn,
                      supportsReminder: true,
                    }
                  : it
              ),
            };
          }
          return { ...sc, items: [...sc.items, defaultMedItem] };
        });
      }
    }

    // One-time v4 migration: append new cross-cultural built-in scenarios & enable stove countdown
    if (prevVersion < 4) {
      const existingIds = new Set(scenarios.map((s) => s.id));
      const newBuiltIns = DEFAULT_SCENARIOS.filter(
        (sc) => sc.isBuiltIn && !existingIds.has(sc.id)
      );
      scenarios = [
        ...scenarios.map((sc) => ({
          ...sc,
          items: sc.items.map((it) =>
            it.id === 'stove-off' || it.id === 'bed-stove'
              ? { ...it, supportsCountdown: true }
              : it
          ),
        })),
        ...newBuiltIns,
      ];
    }

    // One-time v5 migration: promote key everyday & safety checks to critical
    if (prevVersion < 5) {
      const promotedSet = new Set(PROMOTED_CRITICAL_V5_IDS);
      scenarios = scenarios.map((sc) => ({
        ...sc,
        items: sc.items.map((it) =>
          promotedSet.has(it.id) ? { ...it, isCritical: true } : it
        ),
      }));
    }

    // One-time v6 migration: rename default "Günlük Çıkış" scenario to "Günlük"
    if (prevVersion < 6) {
      scenarios = scenarios.map((sc) =>
        sc.id === 'daily-departure'
          ? {
              ...sc,
              name: sc.name === 'Günlük Çıkış' ? 'Günlük' : sc.name,
              nameEn:
                !sc.nameEn || sc.nameEn === 'Daily Departure'
                  ? 'Daily'
                  : sc.nameEn,
            }
          : sc
      );
    }

    // One-time v7 migration: append 5 new life & special-day built-in scenarios
    if (prevVersion < 7) {
      const existingIds = new Set(scenarios.map((s) => s.id));
      const newBuiltIns = DEFAULT_SCENARIOS.filter(
        (sc) => sc.isBuiltIn && !existingIds.has(sc.id)
      );
      if (newBuiltIns.length > 0) {
        scenarios = [...scenarios, ...newBuiltIns];
      }
    }

    merged = {
      version: 7,
      preferences: {
        ...fallback.preferences,
        ...(parsed.preferences ?? {}),
        language:
          parsed.preferences?.languageManuallySet &&
          parsed.preferences?.language &&
          isSupportedLanguage(parsed.preferences.language)
            ? parsed.preferences.language
            : detectedLang,
        temperatureUnit:
          parsed.preferences?.temperatureUnit === 'F' ||
          parsed.preferences?.temperatureUnit === 'C'
            ? parsed.preferences.temperatureUnit
            : detectedTempUnit,
      },
      scenarios,
      active: {
        ...fallback.active,
        ...(parsed.active ?? {}),
        entries: parsed.active?.entries ?? {},
      },
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      // Older versions retained routines after their scenario was deleted.
      routines: (Array.isArray(parsed.routines) ? parsed.routines : fallback.routines)
        .filter((routine) => scenarios.some((s) => s.id === routine.scenarioId)),
      homeLocation: {
        ...fallback.homeLocation,
        ...(parsed.homeLocation ?? {}),
      },
      weather: {
        ...fallback.weather,
        ...(parsed.weather ?? {}),
        dismissedItemIds: Array.isArray(parsed.weather?.dismissedItemIds)
          ? parsed.weather.dismissedItemIds
          : [],
      },
      smartAlerts: {
        enabled: parsed.smartAlerts?.enabled ?? true,
        dismissedDateKey: parsed.smartAlerts?.dismissedDateKey ?? null,
        dismissedItemIds: Array.isArray(parsed.smartAlerts?.dismissedItemIds)
          ? parsed.smartAlerts.dismissedItemIds
          : [],
      },
      widget: {
        ...fallback.widget,
        ...(parsed.widget ?? {}),
      },
      trollReminders: {
        ...fallback.trollReminders,
        ...(parsed.trollReminders ?? {}),
      },
      customOptionalItems: Array.isArray(parsed.customOptionalItems)
        ? parsed.customOptionalItems
        : [],
      lastParkedLocation: parsed.lastParkedLocation ?? null,
      itemReminders:
        parsed.itemReminders && typeof parsed.itemReminders === 'object'
          ? parsed.itemReminders
          : {},
      itemCountdowns:
        parsed.itemCountdowns && typeof parsed.itemCountdowns === 'object'
          ? parsed.itemCountdowns
          : {},
      quickContact:
        parsed.quickContact && typeof parsed.quickContact === 'object'
          ? {
              name: parsed.quickContact.name ?? '',
              phone: parsed.quickContact.phone ?? '',
            }
          : { name: '', phone: '' },
      criticalOverrides:
        parsed.criticalOverrides && typeof parsed.criticalOverrides === 'object'
          ? parsed.criticalOverrides
          : {},
    };

    merged.preferences = withDevicePacks(
      merged.preferences, parsed.preferences?.unlockedPacks, parsed.preferences?.rewardProgress
    );

    // Ensure active scenario still exists
    if (!merged.scenarios.some((s) => s.id === merged.active.scenarioId)) {
      merged.active.scenarioId = merged.scenarios[0].id;
    }

    if (merged.sessions.some((session) => !Array.isArray(session.events))) {
      throw new Error('Invalid saved session');
    }
  } catch {
    try {
      // Keep the first damaged copy; never replace it with a later one.
      const existing = await AsyncStorage.getItem(CORRUPT_BACKUP_KEY);
      const key =
        existing === null || existing === raw
          ? CORRUPT_BACKUP_KEY
          : `${CORRUPT_BACKUP_KEY}_${Date.now()}`;
      await AsyncStorage.setItem(key, raw);
      return { state: fallback, revision: raw, status: 'recovered', canSweepPhotos: false };
    } catch {
      return { state: fallback, status: 'unreadable', canSweepPhotos: false };
    }
  }

  // Photo access and recovery metadata are independent of primary record
  // validity. If either is unavailable, retain the record and defer cleanup.
  let canSweepPhotos = false;
  try {
    await resolvePhotos(merged);
    canSweepPhotos = (await AsyncStorage.getItem(CORRUPT_BACKUP_KEY)) === null;
  } catch {
    // All original proof references remain usable on a subsequent load.
  }
  return { state: merged, revision: raw, status: 'ok', canSweepPhotos };
}

export async function resolvePhotos(merged: AppPersistedState): Promise<void> {
  const resolveUri = await photos.createProofUriResolver();
  merged.sessions = merged.sessions.map((s) => ({
    ...s,
    events: s.events.map((e) =>
      e.photoUri ? { ...e, photoUri: resolveUri(e.photoUri) } : e
    ),
  }));
  merged.active.entries = Object.fromEntries(
    Object.entries(merged.active.entries).map(([id, e]) => [
      id,
      e.photoUri ? { ...e, photoUri: resolveUri(e.photoUri) } : e,
    ])
  );
}

// Object URLs are page-specific. Persist only the stable IndexedDB reference so
// reloading the same photo in another tab does not create a spurious revision.
export function encodeLocalState(state: AppPersistedState): string {
  return JSON.stringify(state, (key, value) => {
    if (key === 'photoUri' && typeof value === 'string' && value.includes('#proof=')) {
      return value.slice(value.indexOf('#proof='));
    }
    return value;
  });
}

// Serialize cleanup and writes even on devices without the Web Locks API.
let accessQueue = Promise.resolve();
function withStateLock<T>(fn: () => Promise<T>): Promise<T> {
  if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.locks) {
    return navigator.locks.request(STORAGE_KEY, fn);
  }
  const attempt = accessQueue.then(fn);
  accessQueue = attempt.then(() => undefined, () => undefined);
  return attempt;
}

export function openStateWriter(revision: string | null) {
  return createStateWriter({
    read: () => AsyncStorage.getItem(STORAGE_KEY),
    write: (value) => AsyncStorage.setItem(STORAGE_KEY, value),
    exclusive: withStateLock,
  }, revision);
}

export const getRestorePoint = () => AsyncStorage.getItem(ROLLBACK_KEY);
// Used while holding the writer lock. Keep the previous recovery option in
// case the subsequent primary write fails (for example, when the quota is full).
export async function stageRestorePoint(state: AppPersistedState | null) {
  const previous = await getRestorePoint();
  if (state) await AsyncStorage.setItem(ROLLBACK_KEY, encodeLocalState(state));
  else await AsyncStorage.removeItem(ROLLBACK_KEY);
  return () => previous == null
    ? AsyncStorage.removeItem(ROLLBACK_KEY)
    : AsyncStorage.setItem(ROLLBACK_KEY, previous);
}

function proofUris(state: AppPersistedState) {
  return [
    ...state.sessions.flatMap((session) => session.events),
    ...Object.values(state.active.entries),
  ].flatMap((entry) => entry.photoUri ? [entry.photoUri] : []);
}

// iOS containers and web object URLs can change between loads.
function proofName(uri: string) {
  return uri.split('#proof=')[1] ?? uri.slice(uri.lastIndexOf('/') + 1);
}

// Only delete files after both durable records have dropped their references.
// The lock also protects a newer restore point created in a different tab.
export async function cleanupSavedPhotos(
  state: AppPersistedState,
  pending: string[],
  sweep: boolean
): Promise<void> {
  try {
    await withStateLock(async () => {
      if (await AsyncStorage.getItem(STORAGE_KEY) !== encodeLocalState(state)) return;
      const keep = proofUris(state);
      const candidates = [...pending];
      const previous = await getRestorePoint();
      if (previous !== null) {
        const saved = JSON.parse(previous) as AppPersistedState;
        const rollback = pruneRollbackPhotos(saved, state.preferences.photoRetentionDays);
        keep.push(...proofUris(rollback.state));
        if (rollback.expiredUris.length) {
          await AsyncStorage.setItem(ROLLBACK_KEY, encodeLocalState(rollback.state));
          candidates.push(...rollback.expiredUris);
        }
      }
      const referenced = new Set(keep.map(proofName));
      const removed = [...new Set(candidates)].filter((uri) => !referenced.has(proofName(uri)));
      if (removed.length) await photos.deleteProofPhotos(removed);
      if (sweep && (await AsyncStorage.getItem(CORRUPT_BACKUP_KEY)) === null) {
        await photos.sweepOrphanProofPhotos(keep);
      }
    });
  } catch {
    // A missing or unreadable auxiliary store defers cleanup to the next load.
  }
}

// The background task never writes the app state itself: it queues events here and
// the running app merges them, so neither side can overwrite the other.
let eventQueue: Promise<unknown> = Promise.resolve();
const eventListeners = new Set<() => void>();

function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const run = eventQueue.then(job);
  eventQueue = run.catch(() => undefined);
  return run;
}

async function readEvents(): Promise<PendingGeofenceEvent[]> {
  try {
    const list: unknown = JSON.parse(
      (await AsyncStorage.getItem(GEOFENCE_EVENTS_KEY)) ?? '[]'
    );
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export async function recordGeofenceEvent(event: PendingGeofenceEvent): Promise<void> {
  await enqueue(async () => {
    const events = [...(await readEvents()), event].slice(-20);
    await AsyncStorage.setItem(GEOFENCE_EVENTS_KEY, JSON.stringify(events));
  });
  eventListeners.forEach((fn) => fn());
}

export function peekGeofenceEvents(): Promise<PendingGeofenceEvent[]> {
  return enqueue(readEvents);
}

/** Only consume the exact batch represented by the successful state write.
 * Another return can arrive while the storage write is in flight. */
export function acknowledgeGeofenceEvents(
  batch: PendingGeofenceEvent[],
  saved: HomeLocationConfig
): Promise<void> {
  return enqueue(async () => {
    const queue = await readEvents();
    const remaining = queue.filter((event) => {
      const seen = batch.some((e) =>
        e.radarGeneration === event.radarGeneration && e.at === event.at &&
        e.type === event.type && e.outcome === event.outcome
      );
      if (!seen) return true;
      if (event.radarGeneration !== saved.radarGeneration) return false;
      const recordedAt = event.type === 'enter' ? saved.lastEnteredAt : saved.lastEvent?.at;
      return !recordedAt || Date.parse(event.at) > Date.parse(recordedAt);
    });
    if (remaining.length === queue.length) return;
    try {
      if (remaining.length) await AsyncStorage.setItem(GEOFENCE_EVENTS_KEY, JSON.stringify(remaining));
      else await AsyncStorage.removeItem(GEOFENCE_EVENTS_KEY);
    } catch {
      // Replay is idempotent. Leave the batch for the next successful save.
    }
  });
}

export function onGeofenceEvent(listener: () => void): () => void {
  eventListeners.add(listener);
  return () => {
    eventListeners.delete(listener);
  };
}
