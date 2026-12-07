import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { createInitialState, DEFAULT_SCENARIOS } from '../domain/defaults';
import { MEDICATION_ITEM_ID } from '../domain/itemReminderLogic';
import { PROMOTED_CRITICAL_V5_IDS } from '../domain/optionalCatalog';
import { PARKING_ITEM_ID } from '../domain/parkingLocationLogic';
import type { PendingGeofenceEvent } from '../domain/logic';
import type { AppPersistedState, Language, TemperatureUnit } from '../types/models';
import {
  detectDefaultTemperatureUnit,
  detectSupportedLanguage,
  isSupportedLanguage,
} from '../i18n/languages';
import { createProofUriResolver } from './photoStorage';

export const STORAGE_KEY = '@emin_misin/app_state_v1';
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
  state: AppPersistedState;
  /** recovered: damaged record was backed up; unreadable: must not be overwritten. */
  status: 'ok' | 'new' | 'recovered' | 'unreadable';
  /** Unreferenced photos may be removed only when the whole history is known. */
  canSweepPhotos: boolean;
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
  if (!raw) return { state: fallback, status: 'new', canSweepPhotos: false };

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

    const merged: AppPersistedState = {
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
      routines: Array.isArray(parsed.routines) ? parsed.routines : fallback.routines,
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

    // Ensure active scenario still exists
    if (!merged.scenarios.some((s) => s.id === merged.active.scenarioId)) {
      merged.active.scenarioId = merged.scenarios[0].id;
    }

    const resolveUri = await createProofUriResolver();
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

    const backup = await AsyncStorage.getItem(CORRUPT_BACKUP_KEY);
    return { state: merged, status: 'ok', canSweepPhotos: backup === null };
  } catch {
    try {
      // Keep the first damaged copy; never replace it with a later one.
      const existing = await AsyncStorage.getItem(CORRUPT_BACKUP_KEY);
      const key =
        existing === null || existing === raw
          ? CORRUPT_BACKUP_KEY
          : `${CORRUPT_BACKUP_KEY}_${Date.now()}`;
      await AsyncStorage.setItem(key, raw);
      return { state: fallback, status: 'recovered', canSweepPhotos: false };
    } catch {
      return { state: fallback, status: 'unreadable', canSweepPhotos: false };
    }
  }
}

let saveQueue: Promise<void> = Promise.resolve();

/** Writes run in call order so that an older state can never land last. */
export function saveAppState(state: AppPersistedState): Promise<void> {
  saveQueue = saveQueue.then(async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or unavailable in restricted browser context; fail gracefully
    }
  });
  return saveQueue;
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

export function takeGeofenceEvents(): Promise<PendingGeofenceEvent[]> {
  return enqueue(async () => {
    const events = await readEvents();
    if (events.length > 0) {
      try {
        await AsyncStorage.removeItem(GEOFENCE_EVENTS_KEY);
      } catch {
        // Merging the same event twice is harmless
      }
    }
    return events;
  });
}

export function onGeofenceEvent(listener: () => void): () => void {
  eventListeners.add(listener);
  return () => {
    eventListeners.delete(listener);
  };
}
