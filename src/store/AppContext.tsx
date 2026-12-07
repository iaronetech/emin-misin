import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState, Platform, useColorScheme } from 'react-native';
import {
  applyGeofenceEvents,
  buildGeofenceNotificationCopy,
  buildMissedChecks,
  computePeaceStats,
  evaluateGeofenceExit,
  pruneExpiredPhotoProofs,
  resetActiveDeparture,
  shouldAutoResetForNewDay,
} from '../domain/logic';
import { createInitialState, formatLocalDateKey } from '../domain/defaults';
import {
  formatReminderBadge,
  pickMedicationReminderCopy,
} from '../domain/itemReminderLogic';
import {
  buildSimulatedWeatherForecast,
  deriveWeatherSuggestions,
  isForecastForDay,
  isWeatherCacheFresh,
} from '../domain/weatherLogic';
import { deriveSmartContextAlerts } from '../domain/smartContextLogic';
import {
  parseAppBackup,
  serializeAppBackup,
  type BackupParseResult,
} from '../domain/backupLogic';
import { buildWidgetSnapshot } from '../domain/widgetLogic';
import {
  applyItemCriticalToScenarios,
  toggleCatalogItemInScenario,
} from '../domain/optionalCatalog';
import {
  pickTrollNotification,
  resolveTrollWeatherContext,
  type TrollContextKind,
} from '../domain/trollNotifications';
import {
  resolveSmartSoundForItem,
  resolveSmartSoundForWeatherContext,
} from '../domain/soundCatalog';
import { playNotificationSound } from '../services/soundPlayer';
import { getExtraLocaleCopy } from '../i18n/extraLocaleCopy';
import { getLocalePack, TRANSLATIONS } from '../i18n/localeRegistry';
import type { Translations } from '../i18n/translations';
import {
  captureCurrentHomeCoordinates,
  isHomeGeofencingActive,
  startHomeGeofencing,
  stopHomeGeofencing,
} from '../services/geofencing';
import {
  triggerCheckHaptic,
  triggerSelectionHaptic,
  triggerSuccessHaptic,
} from '../services/haptics';
import {
  configureNotificationHandler,
  ensureNotificationPermissions,
  sendImmediateLocalNotification,
  syncRoutineNotifications,
} from '../services/notifications';
import {
  deleteProofPhotos,
  persistProofPhoto,
  sweepOrphanProofPhotos,
} from '../services/photoStorage';
import {
  captureParkingLocation,
  formatLocationSummary,
  isLocationCaptureItem,
} from '../services/parkingLocation';
import {
  loadAppState,
  onGeofenceEvent,
  saveAppState,
  takeGeofenceEvents,
} from '../services/storage';
import { fetchOpenMeteoForecast, resolveWeatherLocation } from '../services/weather';
import {
  subscribeBatteryStatus,
  type DeviceBatteryStatus,
} from '../services/battery';
import { pushWidgetSnapshot } from '../services/widgets';
import { DARK_PALETTE, LIGHT_PALETTE, type ThemePalette } from '../theme/tokens';
import type {
  AppPersistedState,
  CheckEvent,
  ChecklistItem,
  CheckSession,
  ItemCountdownTimer,
  ItemIconName,
  ItemReminderConfig,
  Language,
  NotificationSoundId,
  NotificationTone,
  OptionalCatalogItem,
  PeaceStats,
  PhotoRetentionDays,
  QuickContactConfig,
  RoutineReminder,
  Scenario,
  SmartAlertKind,
  TemperatureUnit,
  ThemeMode,
  WeatherSuggestionKind,
  WidgetSnapshotPayload,
} from '../types/models';

export interface InAppBanner {
  id: string;
  title: string;
  body: string;
  kind: 'reassure' | 'remind' | 'info' | 'troll';
}

interface AppContextValue {
  hydrated: boolean;
  state: AppPersistedState;
  palette: ThemePalette;
  t: Translations;
  activeScenario: Scenario;
  completedSession: CheckSession | null;
  stats: PeaceStats;
  inAppBanner: InAppBanner | null;
  dismissBanner: () => void;

  // Rotating witty humor engine
  humorSeed: number;
  itemHumorBumps: Record<string, number>;
  shuffleJokes: () => void;

  // Smart Weather
  weatherItems: ChecklistItem[];
  weatherLoading: boolean;
  refreshWeather: (force?: boolean) => Promise<void>;
  setWeatherEnabled: (enabled: boolean) => void;
  dismissWeatherSuggestion: (itemId: string) => void;
  restoreDismissedWeather: () => void;
  simulateWeatherScenario: (kind: WeatherSuggestionKind) => void;

  // Smart Live Context Alerts (battery, sunset, Sunday night, month-end, stale parking, tomorrow rain)
  smartAlertItems: ChecklistItem[];
  batteryStatus: DeviceBatteryStatus;
  simulatedSmartAlert: SmartAlertKind | null;
  setSmartAlertsEnabled: (enabled: boolean) => void;
  dismissSmartAlert: (itemId: string) => void;
  restoreDismissedSmartAlerts: () => void;
  simulateSmartAlert: (kind: SmartAlertKind | null) => void;

  // Home & Lock Screen Widget
  widgetSnapshot: WidgetSnapshotPayload;
  setWidgetShowWeatherHint: (show: boolean) => void;
  syncWidgetNow: () => void;

  // Optional Daily Checks Catalog
  toggleOptionalCatalogItem: (item: OptionalCatalogItem, enabled: boolean) => void;
  addCustomOptionalItem: (title: string) => void;
  deleteCustomOptionalItem: (itemId: string) => void;

  // Onboarding
  completeOnboarding: (userName: string, enabledDailyItemIds: string[]) => void;
  replayOnboarding: () => void;

  // Scenarios & items
  selectScenario: (scenarioId: string) => void;
  addScenario: (name: string, icon: ItemIconName) => void;
  deleteScenario: (scenarioId: string) => void;
  toggleItemCheck: (itemId: string) => void;
  captureLocationForItem: (itemId: string) => Promise<void>;
  playDoorLocked: () => void;
  checkAllActiveItems: (itemIds: string[]) => void;
  attachPhotoProof: (itemId: string, sourceUri: string) => Promise<void>;
  removePhotoProof: (itemId: string) => Promise<void>;
  addItem: (
    scenarioId: string,
    item: Omit<ChecklistItem, 'id' | 'enabled'>
  ) => void;
  updateItem: (scenarioId: string, item: ChecklistItem) => void;
  toggleScenarioItemEnabled: (scenarioId: string, itemId: string, enabled: boolean) => void;
  toggleItemCritical: (itemId: string, nextCritical: boolean) => void;
  deleteItem: (scenarioId: string, itemId: string) => void;
  moveItem: (scenarioId: string, itemId: string, direction: 'up' | 'down') => void;

  // Departure flow
  completeDeparture: () => CheckSession | null;
  startNewDeparture: () => void;

  // Routines
  addRoutine: (
    routine: Omit<RoutineReminder, 'id' | 'enabled'>
  ) => Promise<boolean>;
  toggleRoutine: (routineId: string) => Promise<boolean>;
  deleteRoutine: (routineId: string) => void;

  // Per-item hourly / daily reminders (e.g. medication)
  saveItemReminder: (config: ItemReminderConfig) => Promise<boolean>;
  triggerItemReminderPreview: (config: ItemReminderConfig) => Promise<void>;

  // Appliance / cooking countdown timers & quick check-in message
  startItemCountdown: (
    itemId: string,
    durationMinutes: number,
    label: string
  ) => Promise<boolean>;
  cancelItemCountdown: (itemId: string) => void;
  saveQuickContact: (contact: QuickContactConfig) => void;
  markItemChecked: (itemId: string) => void;

  // Mom-Proverb & Troll Weather Reminders
  setTrollRemindersEnabled: (enabled: boolean) => Promise<boolean>;
  setTrollReminderTime: (hour: number, minute: number) => void;
  triggerTrollNotificationNow: (contextOverride?: TrollContextKind) => Promise<void>;

  // Home Radar / Geofencing
  setHomeLocationCurrent: () => Promise<{ ok: boolean; denied?: boolean }>;
  toggleHomeRadar: (
    enabled: boolean
  ) => Promise<{ ok: boolean; denied?: boolean; notificationsDenied?: boolean }>;
  setHomeRadius: (radiusMeters: number) => void;
  simulateGeofenceExit: () => Promise<void>;
  simulateGeofenceEnter: () => void;

  // Preferences & maintenance
  setThemeMode: (mode: ThemeMode) => void;
  setLanguage: (language: Language) => void;
  setTemperatureUnit: (unit: TemperatureUnit) => void;
  setNotificationTone: (tone: NotificationTone) => void;
  setNotificationSound: (sound: NotificationSoundId) => void;
  previewNotificationSound: (sound: NotificationSoundId) => Promise<void>;
  setItemCheckSoundsEnabled: (enabled: boolean) => void;
  setPhotoRetentionDays: (days: PhotoRetentionDays) => Promise<void>;
  setUserName: (name: string) => void;
  clearHistory: () => Promise<void>;
  exportBackupJson: () => string;
  importBackupJson: (rawJson: string) => BackupParseResult;
}

export interface BannerContextValue {
  inAppBanner: InAppBanner | null;
  dismissBanner: () => void;
}

export interface LiveSignalsContextValue {
  weatherItems: ChecklistItem[];
  weatherLoading: boolean;
  refreshWeather: (force?: boolean) => Promise<void>;
  setWeatherEnabled: (enabled: boolean) => void;
  dismissWeatherSuggestion: (itemId: string) => void;
  restoreDismissedWeather: () => void;
  simulateWeatherScenario: (kind: WeatherSuggestionKind) => void;
  smartAlertItems: ChecklistItem[];
  batteryStatus: DeviceBatteryStatus;
  simulatedSmartAlert: SmartAlertKind | null;
  setSmartAlertsEnabled: (enabled: boolean) => void;
  dismissSmartAlert: (itemId: string) => void;
  restoreDismissedSmartAlerts: () => void;
  simulateSmartAlert: (kind: SmartAlertKind | null) => void;
}

export type AppCoreContextValue = Omit<
  AppContextValue,
  keyof BannerContextValue | keyof LiveSignalsContextValue
>;

const BannerContext = createContext<BannerContextValue | null>(null);
const LiveSignalsContext = createContext<LiveSignalsContextValue | null>(null);
const AppCoreContext = createContext<AppCoreContextValue | null>(null);

const FALLBACK_COORDS = {
  latitude: 41.0082,
  longitude: 28.9784,
  labelTr: 'İstanbul',
  labelEn: 'Istanbul',
};

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<AppPersistedState>(() => createInitialState('tr'));
  const [inAppBanner, setInAppBanner] = useState<InAppBanner | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [batteryStatus, setBatteryStatus] = useState<DeviceBatteryStatus>({
    levelPercent: null,
    isCharging: false,
  });
  const [smartClockTick, setSmartClockTick] = useState(() => Date.now());
  const [simulatedSmartAlert, setSimulatedSmartAlert] =
    useState<SmartAlertKind | null>(null);
  const [humorSeed, setHumorSeed] = useState<number>(() =>
    Math.floor(Math.random() * 1000)
  );
  const [itemHumorBumps, setItemHumorBumps] = useState<Record<string, number>>({});
  const canPersistRef = useRef(false);
  const refreshWeatherRef = useRef<(() => Promise<void>) | null>(null);
  const radarEnabledRef = useRef(false);
  radarEnabledRef.current = state.homeLocation.enabled;
  const lastWidgetHashRef = useRef<string>('');
  const trollCycleRef = useRef<Record<string, number>>({});
  const randomTrollContextIdxRef = useRef(0);

  const t = useMemo<Translations>(
    () => TRANSLATIONS[state.preferences.language],
    [state.preferences.language]
  );

  // Initial load + notification setup + retention cleanup + new-day check
  useEffect(() => {
    configureNotificationHandler();

    let mounted = true;
    (async () => {
      const result = await loadAppState();
      let loaded = result.state;
      if (result.status !== 'unreadable') {
        loaded = applyGeofenceEvents(loaded, await takeGeofenceEvents());
      }
      const now = new Date();
      const todayKey = formatLocalDateKey(now);

      if (shouldAutoResetForNewDay(loaded.active, now)) {
        loaded = {
          ...loaded,
          active: resetActiveDeparture(loaded.active, loaded.active.scenarioId, now),
        };
      }

      // Reset daily dismissed weather items on new day
      if (loaded.weather.dismissedDateKey && loaded.weather.dismissedDateKey !== todayKey) {
        loaded = {
          ...loaded,
          weather: {
            ...loaded.weather,
            dismissedDateKey: todayKey,
            dismissedItemIds: [],
          },
        };
      }

      const { updatedSessions, expiredUris } = pruneExpiredPhotoProofs(
        loaded.sessions,
        loaded.preferences.photoRetentionDays,
        now
      );
      if (expiredUris.length > 0) {
        loaded = { ...loaded, sessions: updatedSessions };
        void deleteProofPhotos(expiredUris);
      }

      if (loaded.weather.snapshot && !isForecastForDay(loaded.weather.snapshot, now)) {
        loaded = { ...loaded, weather: { ...loaded.weather, snapshot: null } };
      }

      if (result.canSweepPhotos) {
        // Photos dropped by unchecking, switching scenario or a new day.
        await sweepOrphanProofPhotos([
          ...loaded.sessions.flatMap((ss) => ss.events.map((e) => e.photoUri ?? '')),
          ...Object.values(loaded.active.entries).map((e) => e.photoUri ?? ''),
        ]);
      }

      canPersistRef.current = result.status !== 'unreadable';
      if (mounted && (result.status === 'unreadable' || result.status === 'recovered')) {
        const tr = TRANSLATIONS[loaded.preferences.language].home;
        setInAppBanner({
          id: makeId('banner'),
          title: tr.storageErrorTitle,
          body: result.status === 'recovered' ? tr.storageRecovered : tr.storageUnreadable,
          kind: 'remind',
        });
      }

      if (mounted) {
        setState(loaded);
        setHydrated(true);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const disableHomeRadar = useCallback(() => {
    setState((prev) => ({
      ...prev,
      homeLocation: { ...prev.homeLocation, enabled: false },
    }));
    setInAppBanner({
      id: makeId('banner'),
      title: t.staySafe.radarOffTitle,
      body: t.staySafe.radarOffBody,
      kind: 'remind',
    });
  }, [t]);

  // Roll over to a new day, drop yesterday's forecast and merge background events:
  // on foreground and every minute while open.
  useEffect(() => {
    if (!hydrated) return;
    const mergeEvents = () => {
      void takeGeofenceEvents().then((events) => {
        if (events.length > 0) setState((prev) => applyGeofenceEvents(prev, events));
      });
    };
    const tick = () => {
      const now = new Date();
      const todayKey = formatLocalDateKey(now);
      setState((prev) => {
        let next = prev;
        if (shouldAutoResetForNewDay(prev.active, now)) {
          next = {
            ...next,
            active: resetActiveDeparture(prev.active, prev.active.scenarioId, now),
          };
        }
        if (prev.weather.dismissedDateKey && prev.weather.dismissedDateKey !== todayKey) {
          next = {
            ...next,
            weather: { ...next.weather, dismissedDateKey: todayKey, dismissedItemIds: [] },
          };
        }
        if (prev.weather.snapshot && !isForecastForDay(prev.weather.snapshot, now)) {
          next = { ...next, weather: { ...next.weather, snapshot: null } };
        }
        return next;
      });
      mergeEvents();
    };
    const onForeground = () => {
      tick();
      void refreshWeatherRef.current?.();
      if (radarEnabledRef.current) {
        void isHomeGeofencingActive().then((active) => {
          if (!active && radarEnabledRef.current) disableHomeRadar();
        });
      }
    };
    onForeground();
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') onForeground();
    });
    const timer = setInterval(tick, 60 * 1000);
    const weatherTimer = setInterval(
      () => void refreshWeatherRef.current?.(),
      5 * 60 * 1000
    );
    const unsubscribe = onGeofenceEvent(mergeEvents);
    return () => {
      sub.remove();
      clearInterval(timer);
      clearInterval(weatherTimer);
      unsubscribe();
    };
  }, [hydrated, disableHomeRadar]);

  // Persist every state change after hydration
  useEffect(() => {
    if (!hydrated || !canPersistRef.current) return;
    void saveAppState(state);
  }, [state, hydrated]);

  // Sync scheduled routine & smart troll notifications whenever inputs change
  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    void syncRoutineNotifications(
      state.routines,
      state.preferences.language,
      state.preferences.notificationTone,
      state.trollReminders,
      state.sessions,
      // The Istanbul default says nothing about the user's weather.
      state.weather.enabled && !state.weather.snapshot?.isFallbackLocation
        ? state.weather.snapshot
        : null,
      state.preferences.notificationSound,
      state.itemReminders ?? {},
      state.itemCountdowns ?? {},
      state.preferences.temperatureUnit ?? 'C'
    ).then((nextIso) => {
      if (cancelled) return;
      setState((prev) =>
        prev.trollReminders.lastScheduledFor === nextIso
          ? prev
          : {
              ...prev,
              trollReminders: {
                ...prev.trollReminders,
                lastScheduledFor: nextIso,
              },
            }
      );
    });
    return () => {
      cancelled = true;
    };
  }, [
    hydrated,
    state.routines,
    state.itemReminders,
    state.itemCountdowns,
    state.preferences.language,
    state.preferences.temperatureUnit,
    state.preferences.notificationTone,
    state.preferences.notificationSound,
    state.trollReminders.enabled,
    state.trollReminders.triggerHour,
    state.trollReminders.triggerMinute,
    state.sessions.length,
    state.weather.enabled,
    state.weather.snapshot?.fetchedAt,
    state.weather.snapshot?.simulationKind,
    state.weather.snapshot?.isFallbackLocation,
  ]);

  // Foreground watcher for active countdown timers (shows instant in-app banner when time expires)
  useEffect(() => {
    const activeTimers = Object.values(state.itemCountdowns ?? {});
    if (!hydrated || activeTimers.length === 0) return;

    const checkExpiry = () => {
      const now = Date.now();
      const expired = activeTimers.filter(
        (t) => new Date(t.endsAt).getTime() <= now
      );
      if (expired.length === 0) return;

      const lang = state.preferences.language;
      const banners = getExtraLocaleCopy(lang).banners;
      const first = expired[0];
      if (state.preferences.notificationSound !== 'silent') {
        void playNotificationSound('timer-ding');
      }
      triggerSuccessHaptic();
      setInAppBanner({
        id: makeId('timer_done'),
        title: banners.timerFinishedTitle(first.label),
        body: banners.timerFinishedBody(first.durationMinutes),
        kind: 'remind',
      });

      setState((prev) => {
        const nextCountdowns = { ...(prev.itemCountdowns ?? {}) };
        for (const item of expired) {
          delete nextCountdowns[item.itemId];
        }
        return { ...prev, itemCountdowns: nextCountdowns };
      });
    };

    const intervalId = setInterval(checkExpiry, 1500);
    return () => clearInterval(intervalId);
  }, [
    hydrated,
    state.itemCountdowns,
    state.preferences.language,
    state.preferences.notificationSound,
  ]);

  const palette = useMemo<ThemePalette>(() => {
    const mode = state.preferences.themeMode;
    if (mode === 'dark') return DARK_PALETTE;
    if (mode === 'light') return LIGHT_PALETTE;
    return systemScheme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
  }, [state.preferences.themeMode, systemScheme]);

  const activeScenario = useMemo<Scenario>(() => {
    return (
      state.scenarios.find((s) => s.id === state.active.scenarioId) ??
      state.scenarios[0]
    );
  }, [state.scenarios, state.active.scenarioId]);

  const completedSession = useMemo<CheckSession | null>(() => {
    if (!state.active.completedSessionId) return null;
    return (
      state.sessions.find((s) => s.id === state.active.completedSessionId) ?? null
    );
  }, [state.active.completedSessionId, state.sessions]);

  const stats = useMemo<PeaceStats>(
    () => computePeaceStats(state.sessions),
    [state.sessions]
  );

  // Live device battery listener + 1-minute smart clock tick
  useEffect(() => {
    const unsubBattery = subscribeBatteryStatus(setBatteryStatus);
    const clockTimer = setInterval(() => {
      setSmartClockTick(Date.now());
    }, 60_000);
    return () => {
      unsubBattery();
      clearInterval(clockTimer);
    };
  }, []);

  // Smart weather suggestions for current scenario
  const weatherItems = useMemo<ChecklistItem[]>(() => {
    if (!state.weather.enabled || !state.weather.snapshot) return [];
    const todayKey = formatLocalDateKey();
    const dismissed =
      state.weather.dismissedDateKey === todayKey
        ? state.weather.dismissedItemIds
        : [];
    const derived = deriveWeatherSuggestions(
      state.weather.snapshot,
      dismissed,
      state.preferences.language,
      state.preferences.temperatureUnit ?? 'C'
    );

    // For "before-bed", only indoor/home safety weather cards are relevant
    if (activeScenario.id === 'before-bed') {
      return derived.filter(
        (item) =>
          item.weatherKind === 'wind' ||
          item.weatherKind === 'storm' ||
          item.weatherKind === 'freeze'
      );
    }
    return derived;
  }, [
    state.weather.enabled,
    state.weather.snapshot,
    state.weather.dismissedDateKey,
    state.weather.dismissedItemIds,
    state.preferences.language,
    state.preferences.temperatureUnit,
    activeScenario.id,
  ]);

  // Smart live-context alerts (battery, sunset, Sunday evening, month-end bills, late night, stale parking, tomorrow rain)
  const smartAlertItems = useMemo<ChecklistItem[]>(() => {
    const cfg = state.smartAlerts;
    if (cfg && cfg.enabled === false) return [];
    const todayKey = formatLocalDateKey();
    const dismissed =
      cfg?.dismissedDateKey === todayKey ? cfg.dismissedItemIds : [];
    return deriveSmartContextAlerts({
      now: new Date(smartClockTick),
      batteryPercent: batteryStatus.levelPercent,
      isCharging: batteryStatus.isCharging,
      forecast: state.weather.enabled ? state.weather.snapshot : null,
      activeScenarioId: activeScenario.id,
      lastParkedLocation: state.lastParkedLocation ?? null,
      dismissedIds: dismissed,
      simulatedKind: simulatedSmartAlert,
      language: state.preferences.language,
      tempUnit: state.preferences.temperatureUnit ?? 'C',
    });
  }, [
    state.smartAlerts,
    smartClockTick,
    batteryStatus.levelPercent,
    batteryStatus.isCharging,
    state.weather.enabled,
    state.weather.snapshot,
    activeScenario.id,
    state.lastParkedLocation,
    simulatedSmartAlert,
    state.preferences.language,
    state.preferences.temperatureUnit,
  ]);

  // Live snapshot payload for iOS Lock/Home Screen & Android Home Screen widgets
  const widgetSnapshot = useMemo<WidgetSnapshotPayload>(
    () =>
      buildWidgetSnapshot({
        activeScenario,
        active: state.active,
        completedSession,
        weatherItems: [...weatherItems, ...smartAlertItems],
        weatherForecast: state.weather.enabled ? state.weather.snapshot : null,
        showWeatherHint: state.widget.showWeatherHint,
        language: state.preferences.language,
        temperatureUnit: state.preferences.temperatureUnit ?? 'C',
        darkTheme: palette.mode === 'dark',
      }),
    [
      activeScenario,
      state.active,
      completedSession,
      weatherItems,
      smartAlertItems,
      state.weather.enabled,
      state.weather.snapshot,
      state.widget.showWeatherHint,
      state.preferences.language,
      state.preferences.temperatureUnit,
      palette.mode,
    ]
  );

  // Push live snapshot to native widgets whenever relevant content changes
  useEffect(() => {
    if (!hydrated || !state.widget.enabled) return;
    const contentKey = JSON.stringify({
      status: widgetSnapshot.status,
      scenarioName: widgetSnapshot.scenarioName,
      checkedCount: widgetSnapshot.checkedCount,
      totalCount: widgetSnapshot.totalCount,
      completedTime: widgetSnapshot.completedTime,
      weatherHint: widgetSnapshot.weatherHint,
      language: widgetSnapshot.language,
      darkTheme: widgetSnapshot.darkTheme,
    });
    if (lastWidgetHashRef.current === contentKey) return;
    lastWidgetHashRef.current = contentKey;

    const result = pushWidgetSnapshot(widgetSnapshot);
    setState((prev) => ({
      ...prev,
      widget: {
        ...prev.widget,
        lastSyncedAt: result.syncedAt,
      },
    }));
  }, [hydrated, state.widget.enabled, widgetSnapshot]);

  const refreshWeather = useCallback(
    async (force = false) => {
      if (!force && isWeatherCacheFresh(state.weather.snapshot)) {
        return;
      }
      if (!force && state.weather.snapshot?.isSimulated) {
        return;
      }

      setWeatherLoading(true);
      try {
        const place = await resolveWeatherLocation(state.preferences.language, {
          latitude: state.homeLocation.latitude,
          longitude: state.homeLocation.longitude,
        });
        const forecast = await fetchOpenMeteoForecast(
          place.latitude,
          place.longitude,
          place.label,
          place.isFallback
        );
        if (forecast) {
          setState((prev) => ({
            ...prev,
            weather: {
              ...prev.weather,
              snapshot: forecast,
            },
          }));
        }
      } finally {
        setWeatherLoading(false);
      }
    },
    [
      state.weather.snapshot,
      state.homeLocation.latitude,
      state.homeLocation.longitude,
      state.preferences.language,
    ]
  );

  refreshWeatherRef.current = async () => {
    if (state.weather.enabled) await refreshWeather(false);
  };

  // Auto-fetch live Open-Meteo weather once hydrated
  useEffect(() => {
    if (!hydrated || !state.weather.enabled) return;
    if (!state.weather.snapshot) {
      void refreshWeather(false);
    }
  }, [hydrated, state.weather.enabled, state.weather.snapshot, refreshWeather]);

  const setWeatherEnabled = useCallback((enabled: boolean) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      weather: { ...prev.weather, enabled },
    }));
  }, []);

  const dismissWeatherSuggestion = useCallback((itemId: string) => {
    triggerSelectionHaptic();
    const todayKey = formatLocalDateKey();
    setState((prev) => {
      const currentDismissed =
        prev.weather.dismissedDateKey === todayKey
          ? prev.weather.dismissedItemIds
          : [];
      const nextEntries = { ...prev.active.entries };
      delete nextEntries[itemId];
      return {
        ...prev,
        active: {
          ...prev.active,
          entries: nextEntries,
        },
        weather: {
          ...prev.weather,
          dismissedDateKey: todayKey,
          dismissedItemIds: currentDismissed.includes(itemId)
            ? currentDismissed
            : [...currentDismissed, itemId],
        },
      };
    });
  }, []);

  const restoreDismissedWeather = useCallback(() => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      weather: {
        ...prev.weather,
        dismissedDateKey: formatLocalDateKey(),
        dismissedItemIds: [],
      },
    }));
  }, []);

  const simulateWeatherScenario = useCallback(
    (kind: WeatherSuggestionKind) => {
      triggerSelectionHaptic();
      const lat = state.homeLocation.latitude ?? FALLBACK_COORDS.latitude;
      const lng = state.homeLocation.longitude ?? FALLBACK_COORDS.longitude;
      const extra = getExtraLocaleCopy(state.preferences.language);
      const locLabel =
        state.homeLocation.latitude != null
          ? state.homeLocation.label || extra.myHomeLabel
          : extra.testCityLabel;
      const sim = buildSimulatedWeatherForecast(kind, lat, lng, locLabel);
      setState((prev) => ({
        ...prev,
        weather: {
          ...prev.weather,
          enabled: true,
          snapshot: sim,
          dismissedDateKey: formatLocalDateKey(),
          dismissedItemIds: [],
        },
      }));
    },
    [
      state.homeLocation.latitude,
      state.homeLocation.longitude,
      state.homeLocation.label,
      state.preferences.language,
    ]
  );

  const setSmartAlertsEnabled = useCallback((enabled: boolean) => {
    triggerSelectionHaptic();
    if (!enabled) setSimulatedSmartAlert(null);
    setState((prev) => ({
      ...prev,
      smartAlerts: {
        enabled,
        dismissedDateKey: prev.smartAlerts?.dismissedDateKey ?? null,
        dismissedItemIds: prev.smartAlerts?.dismissedItemIds ?? [],
      },
    }));
  }, []);

  const dismissSmartAlert = useCallback((itemId: string) => {
    triggerSelectionHaptic();
    const todayKey = formatLocalDateKey();
    setSimulatedSmartAlert((prevSim) =>
      prevSim && itemId === `smart-${prevSim}` ? null : prevSim
    );
    setState((prev) => {
      const prevCfg = prev.smartAlerts;
      const currentDismissed =
        prevCfg?.dismissedDateKey === todayKey ? prevCfg.dismissedItemIds : [];
      const nextEntries = { ...prev.active.entries };
      delete nextEntries[itemId];
      return {
        ...prev,
        active: {
          ...prev.active,
          entries: nextEntries,
        },
        smartAlerts: {
          enabled: prevCfg?.enabled ?? true,
          dismissedDateKey: todayKey,
          dismissedItemIds: currentDismissed.includes(itemId)
            ? currentDismissed
            : [...currentDismissed, itemId],
        },
      };
    });
  }, []);

  const restoreDismissedSmartAlerts = useCallback(() => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      smartAlerts: {
        enabled: prev.smartAlerts?.enabled ?? true,
        dismissedDateKey: formatLocalDateKey(),
        dismissedItemIds: [],
      },
    }));
  }, []);

  const simulateSmartAlert = useCallback((kind: SmartAlertKind | null) => {
    triggerSelectionHaptic();
    setSimulatedSmartAlert(kind);
    if (kind) {
      setState((prev) => ({
        ...prev,
        smartAlerts: {
          enabled: true,
          dismissedDateKey: formatLocalDateKey(),
          dismissedItemIds: [],
        },
      }));
    }
  }, []);

  const setWidgetShowWeatherHint = useCallback((showWeatherHint: boolean) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      widget: { ...prev.widget, showWeatherHint },
    }));
  }, []);

  const syncWidgetNow = useCallback(() => {
    triggerSuccessHaptic();
    const res = pushWidgetSnapshot(widgetSnapshot);
    setState((prev) => ({
      ...prev,
      widget: {
        ...prev.widget,
        lastSyncedAt: res.syncedAt,
      },
    }));
    setInAppBanner({
      id: makeId('banner'),
      title: t.widget.syncedBannerTitle,
      body: t.widget.syncedBannerBody,
      kind: 'reassure',
    });
  }, [widgetSnapshot, t.widget.syncedBannerTitle, t.widget.syncedBannerBody]);

  const dismissBanner = useCallback(() => setInAppBanner(null), []);

  const toggleOptionalCatalogItem = useCallback(
    (item: OptionalCatalogItem, enabled: boolean) => {
      triggerSelectionHaptic();
      setState((prev) => {
        const nextEntries = { ...prev.active.entries };
        if (!enabled) {
          delete nextEntries[item.id];
        }
        return {
          ...prev,
          scenarios: prev.scenarios.map((sc) =>
            sc.id === prev.active.scenarioId
              ? toggleCatalogItemInScenario(
                  sc,
                  item,
                  enabled,
                  prev.criticalOverrides?.[item.id]
                )
              : sc
          ),
          active: {
            ...prev.active,
            entries: nextEntries,
          },
        };
      });
    },
    []
  );

  const addCustomOptionalItem = useCallback((rawTitle: string) => {
    const clean = rawTitle.trim();
    if (!clean) return;
    triggerSelectionHaptic();
    const misc = getLocalePack(state.preferences.language).dynamic.misc;
    const newOptional: OptionalCatalogItem = {
      id: makeId('opt_custom'),
      category: 'custom',
      title: clean,
      subtitle: misc.customOptionalSubtitle,
      pastLabel: clean.replace(/\?+$/, ''),
      icon: 'checkmark-circle-outline',
      isCritical: false,
      isCustom: true,
    };

    setState((prev) => ({
      ...prev,
      customOptionalItems: [newOptional, ...prev.customOptionalItems],
      scenarios: prev.scenarios.map((sc) =>
        sc.id === prev.active.scenarioId
          ? toggleCatalogItemInScenario(sc, newOptional, true)
          : sc
      ),
    }));
  }, [state.preferences.language]);

  const deleteCustomOptionalItem = useCallback((itemId: string) => {
    triggerSelectionHaptic();
    setState((prev) => {
      const nextEntries = { ...prev.active.entries };
      delete nextEntries[itemId];
      return {
        ...prev,
        customOptionalItems: prev.customOptionalItems.filter(
          (item) => item.id !== itemId
        ),
        scenarios: prev.scenarios.map((sc) => ({
          ...sc,
          items: sc.items.filter((it) => it.id !== itemId),
        })),
        active: {
          ...prev.active,
          entries: nextEntries,
        },
      };
    });
  }, []);

  const completeOnboarding = useCallback(
    (userName: string, enabledDailyItemIds: string[]) => {
      triggerSuccessHaptic();
      setState((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          userName: userName.trim(),
          onboardingCompleted: true,
        },
        scenarios: prev.scenarios.map((sc) =>
          sc.id === 'daily-departure'
            ? {
                ...sc,
                items: sc.items.map((item) => ({
                  ...item,
                  enabled:
                    enabledDailyItemIds.length === 0
                      ? true
                      : enabledDailyItemIds.includes(item.id),
                })),
              }
            : sc
        ),
      }));
    },
    []
  );

  const replayOnboarding = useCallback(() => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, onboardingCompleted: false },
    }));
  }, []);

  const shuffleJokes = useCallback(() => {
    triggerSelectionHaptic();
    setHumorSeed((prev) => prev + 1);
  }, []);

  const selectScenario = useCallback((scenarioId: string) => {
    triggerSelectionHaptic();
    setHumorSeed((prev) => prev + 1);
    setState((prev) => {
      if (prev.active.scenarioId === scenarioId) return prev;
      return {
        ...prev,
        active: {
          scenarioId,
          entries: {},
          completedSessionId: null,
          completedAt: null,
          lastActiveDate: formatLocalDateKey(),
        },
      };
    });
  }, []);

  const addScenario = useCallback((name: string, icon: ItemIconName) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    triggerSelectionHaptic();
    const newScenario: Scenario = {
      id: makeId('scenario'),
      name: trimmed,
      icon,
      isBuiltIn: false,
      items: [
        {
          id: makeId('item'),
          title: 'Kapıyı kilitledin mi?',
          titleEn: 'Did you lock the door?',
          subtitle: 'Evin güvenliği seninle başlar.',
          subtitleEn: 'Home safety starts with you.',
          pastLabel: 'Kapı kilitlendi',
          pastLabelEn: 'Door locked',
          icon: 'lock-closed-outline',
          isCritical: true,
          enabled: true,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      scenarios: [...prev.scenarios, newScenario],
      active: resetActiveDeparture(prev.active, newScenario.id),
    }));
  }, []);

  const deleteScenario = useCallback((scenarioId: string) => {
    setState((prev) => {
      if (prev.scenarios.length <= 1) return prev;
      const target = prev.scenarios.find((s) => s.id === scenarioId);
      if (target?.isBuiltIn) return prev;

      const remaining = prev.scenarios.filter((s) => s.id !== scenarioId);
      const nextActiveId =
        prev.active.scenarioId === scenarioId
          ? remaining[0].id
          : prev.active.scenarioId;

      return {
        ...prev,
        scenarios: remaining,
        active:
          prev.active.scenarioId === scenarioId
            ? resetActiveDeparture(prev.active, nextActiveId)
            : prev.active,
      };
    });
  }, []);

  const captureLocationForItem = useCallback(
    async (itemId: string) => {
      setState((prev) => {
        const existing = prev.active.entries[itemId];
        if (!existing) return prev;
        return {
          ...prev,
          active: {
            ...prev.active,
            entries: {
              ...prev.active.entries,
              [itemId]: {
                ...existing,
                locationStatus: 'capturing',
              },
            },
          },
        };
      });

      const res = await captureParkingLocation();
      const lang = state.preferences.language;

      if (res.ok && res.location) {
        const savedLoc = res.location;
        setState((prev) => {
          const existing = prev.active.entries[itemId];
          if (!existing) {
            return { ...prev, lastParkedLocation: savedLoc };
          }
          return {
            ...prev,
            lastParkedLocation: savedLoc,
            active: {
              ...prev.active,
              entries: {
                ...prev.active.entries,
                [itemId]: {
                  ...existing,
                  location: savedLoc,
                  locationStatus: 'saved',
                },
              },
            },
          };
        });

        const summary = formatLocationSummary(savedLoc);
        const banners = getExtraLocaleCopy(lang).banners;
        setInAppBanner({
          id: makeId('banner'),
          title: banners.parkingSavedTitle,
          body: banners.parkingSavedBody(summary),
          kind: 'reassure',
        });
        return;
      }

      setState((prev) => {
        const existing = prev.active.entries[itemId];
        if (!existing) return prev;
        return {
          ...prev,
          active: {
            ...prev.active,
            entries: {
              ...prev.active.entries,
              [itemId]: {
                ...existing,
                locationStatus: res.denied ? 'denied' : 'error',
              },
            },
          },
        };
      });

      if (res.denied) {
        const banners = getExtraLocaleCopy(lang).banners;
        setInAppBanner({
          id: makeId('banner'),
          title: banners.parkingDeniedTitle,
          body: banners.parkingDeniedBody,
          kind: 'info',
        });
      }
    },
    [state.preferences.language]
  );

  const toggleItemCheck = useCallback(
    (itemId: string) => {
      const wasChecked = Boolean(state.active.entries[itemId]);
      const matched =
        weatherItems.find((i) => i.id === itemId) ??
        smartAlertItems.find((i) => i.id === itemId) ??
        activeScenario.items.find((i) => i.id === itemId);
      const shouldCaptureLocation = Boolean(
        !wasChecked && matched && isLocationCaptureItem(matched)
      );

      if (wasChecked) {
        setItemHumorBumps((prev) => ({
          ...prev,
          [itemId]: (prev[itemId] ?? 0) + 1,
        }));
      }
      if (
        !wasChecked &&
        state.preferences.itemCheckSoundsEnabled &&
        state.preferences.notificationSound !== 'silent'
      ) {
        if (matched) {
          void playNotificationSound(resolveSmartSoundForItem(matched));
        }
      }

      setState((prev) => {
        const existing = prev.active.entries[itemId];
        const nextEntries = { ...prev.active.entries };
        if (existing) {
          triggerCheckHaptic(false);
          delete nextEntries[itemId];
        } else {
          triggerCheckHaptic(true);
          nextEntries[itemId] = {
            itemId,
            checkedAt: new Date().toISOString(),
            locationStatus: shouldCaptureLocation ? 'capturing' : undefined,
          };
        }
        return {
          ...prev,
          active: {
            ...prev.active,
            entries: nextEntries,
            completedSessionId: null,
            completedAt: null,
            lastActiveDate: formatLocalDateKey(),
          },
        };
      });

      if (shouldCaptureLocation) {
        void captureLocationForItem(itemId);
      }
    },
    [
      state.active.entries,
      state.preferences.itemCheckSoundsEnabled,
      state.preferences.notificationSound,
      weatherItems,
      smartAlertItems,
      activeScenario.items,
      captureLocationForItem,
    ]
  );

  const playDoorLocked = useCallback(() => {
    triggerSuccessHaptic();
    if (
      state.preferences.itemCheckSoundsEnabled &&
      state.preferences.notificationSound !== 'silent'
    ) {
      void playNotificationSound('door-lock');
    }
  }, [state.preferences.itemCheckSoundsEnabled, state.preferences.notificationSound]);

  const checkAllActiveItems = useCallback(
    (itemIds: string[]) => {
      if (itemIds.length === 0) return;
      triggerSuccessHaptic();
      const nowIso = new Date().toISOString();
      const locationIdsToCapture: string[] = [];

      setState((prev) => {
        const nextEntries = { ...prev.active.entries };
        for (const id of itemIds) {
          if (!nextEntries[id]) {
            const matched = activeScenario.items.find((it) => it.id === id);
            const wantsLoc = Boolean(matched && isLocationCaptureItem(matched));
            if (wantsLoc) locationIdsToCapture.push(id);
            nextEntries[id] = {
              itemId: id,
              checkedAt: nowIso,
              locationStatus: wantsLoc ? 'capturing' : undefined,
            };
          }
        }
        return {
          ...prev,
          active: {
            ...prev.active,
            entries: nextEntries,
            completedSessionId: null,
            completedAt: null,
            lastActiveDate: formatLocalDateKey(),
          },
        };
      });

      for (const id of locationIdsToCapture) {
        void captureLocationForItem(id);
      }
    },
    [activeScenario.items, captureLocationForItem]
  );

  const attachPhotoProof = useCallback(async (itemId: string, sourceUri: string) => {
    const savedUri = await persistProofPhoto(sourceUri, itemId);
    triggerCheckHaptic(true);
    setState((prev) => {
      const existing = prev.active.entries[itemId];
      return {
        ...prev,
        active: {
          ...prev.active,
          entries: {
            ...prev.active.entries,
            [itemId]: {
              ...existing,
              itemId,
              checkedAt: existing?.checkedAt ?? new Date().toISOString(),
              photoUri: savedUri,
            },
          },
          lastActiveDate: formatLocalDateKey(),
        },
      };
    });
  }, []);

  const removePhotoProof = useCallback(
    async (itemId: string) => {
      const uri = state.active.entries[itemId]?.photoUri;
      if (!uri) return;
      setState((prev) => {
        const existing = prev.active.entries[itemId];
        if (!existing) return prev;
        const { photoUri: _removed, ...rest } = existing;
        return {
          ...prev,
          active: { ...prev.active, entries: { ...prev.active.entries, [itemId]: rest } },
        };
      });
      await deleteProofPhotos([uri]);
    },
    [state.active.entries]
  );

  const addItem = useCallback(
    (scenarioId: string, item: Omit<ChecklistItem, 'id' | 'enabled'>) => {
      const newItem: ChecklistItem = {
        ...item,
        id: makeId('item'),
        enabled: true,
      };
      setState((prev) => ({
        ...prev,
        scenarios: prev.scenarios.map((s) =>
          s.id === scenarioId ? { ...s, items: [...s.items, newItem] } : s
        ),
      }));
    },
    []
  );

  const updateItem = useCallback((scenarioId: string, updated: ChecklistItem) => {
    setState((prev) => ({
      ...prev,
      criticalOverrides: {
        ...(prev.criticalOverrides ?? {}),
        [updated.id]: updated.isCritical,
      },
      customOptionalItems: prev.customOptionalItems.map((it) =>
        it.id === updated.id ? { ...it, isCritical: updated.isCritical } : it
      ),
      scenarios: prev.scenarios.map((s) =>
        s.id === scenarioId
          ? {
              ...s,
              items: s.items.map((it) => (it.id === updated.id ? updated : it)),
            }
          : s
      ),
    }));
  }, []);

  const toggleItemCritical = useCallback((itemId: string, nextCritical: boolean) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      criticalOverrides: {
        ...(prev.criticalOverrides ?? {}),
        [itemId]: nextCritical,
      },
      customOptionalItems: prev.customOptionalItems.map((it) =>
        it.id === itemId ? { ...it, isCritical: nextCritical } : it
      ),
      scenarios: applyItemCriticalToScenarios(prev.scenarios, itemId, nextCritical),
    }));
  }, []);

  const toggleScenarioItemEnabled = useCallback(
    (scenarioId: string, itemId: string, enabled: boolean) => {
      triggerSelectionHaptic();
      setState((prev) => {
        const nextEntries = { ...prev.active.entries };
        if (!enabled) {
          delete nextEntries[itemId];
        }
        return {
          ...prev,
          scenarios: prev.scenarios.map((s) =>
            s.id === scenarioId
              ? {
                  ...s,
                  items: s.items.map((it) =>
                    it.id === itemId ? { ...it, enabled } : it
                  ),
                }
              : s
          ),
          active: { ...prev.active, entries: nextEntries },
        };
      });
    },
    []
  );

  const deleteItem = useCallback((scenarioId: string, itemId: string) => {
    triggerSelectionHaptic();
    setState((prev) => {
      const nextEntries = { ...prev.active.entries };
      delete nextEntries[itemId];
      return {
        ...prev,
        scenarios: prev.scenarios.map((s) =>
          s.id === scenarioId
            ? { ...s, items: s.items.filter((it) => it.id !== itemId) }
            : s
        ),
        active: { ...prev.active, entries: nextEntries },
      };
    });
  }, []);

  const moveItem = useCallback(
    (scenarioId: string, itemId: string, direction: 'up' | 'down') => {
      triggerSelectionHaptic();
      setState((prev) => ({
        ...prev,
        scenarios: prev.scenarios.map((s) => {
          if (s.id !== scenarioId) return s;
          const idx = s.items.findIndex((it) => it.id === itemId);
          if (idx === -1) return s;
          const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= s.items.length) return s;
          const copy = [...s.items];
          const [moved] = copy.splice(idx, 1);
          copy.splice(targetIdx, 0, moved);
          return { ...s, items: copy };
        }),
      }));
    },
    []
  );

  const completeDeparture = useCallback((): CheckSession | null => {
    const nowIso = new Date().toISOString();
    const items = [
      ...weatherItems,
      ...smartAlertItems,
      ...activeScenario.items.filter((it) => it.enabled),
    ];
    const entries = state.active.entries;

    const events: CheckEvent[] = items
      .filter((it) => Boolean(entries[it.id]))
      .map((it) => ({
        id: makeId('ev'),
        itemId: it.id,
        title: it.title,
        titleEn: it.titleEn,
        pastLabel: it.pastLabel,
        pastLabelEn: it.pastLabelEn,
        icon: it.icon,
        isCritical: it.isCritical,
        checkedAt: entries[it.id].checkedAt,
        photoUri: entries[it.id].photoUri,
        location: entries[it.id].location,
      }));
    if (events.length === 0) return null;

    const session: CheckSession = {
      id: makeId('session'),
      scenarioId: activeScenario.id,
      scenarioName: activeScenario.name,
      scenarioNameEn: activeScenario.nameEn,
      completedAt: nowIso,
      events,
      missed: buildMissedChecks(items, entries),
    };

    setState((prev) => ({
      ...prev,
      sessions: [session, ...prev.sessions],
      active: {
        ...prev.active,
        completedSessionId: session.id,
        completedAt: nowIso,
        lastActiveDate: formatLocalDateKey(),
      },
    }));
    triggerSuccessHaptic();
    return session;
  }, [weatherItems, smartAlertItems, activeScenario, state.active.entries]);

  const startNewDeparture = useCallback(() => {
    triggerSelectionHaptic();
    setHumorSeed((prev) => prev + 1);
    setState((prev) => ({
      ...prev,
      active: resetActiveDeparture(prev.active, prev.active.scenarioId),
    }));
  }, []);

  const addRoutine = useCallback(
    async (routine: Omit<RoutineReminder, 'id' | 'enabled'>): Promise<boolean> => {
      const granted = await ensureNotificationPermissions();
      if (!granted) return false;

      const created: RoutineReminder = {
        ...routine,
        id: makeId('routine'),
        enabled: true,
      };
      setState((prev) => ({
        ...prev,
        routines: [created, ...prev.routines],
      }));
      return true;
    },
    []
  );

  const toggleRoutine = useCallback(
    async (routineId: string): Promise<boolean> => {
      const target = state.routines.find((r) => r.id === routineId);
      if (!target) return false;
      const nextEnabled = !target.enabled;
      if (nextEnabled) {
        const granted = await ensureNotificationPermissions();
        if (!granted) return false;
      }
      triggerSelectionHaptic();
      setState((prev) => ({
        ...prev,
        routines: prev.routines.map((r) =>
          r.id === routineId ? { ...r, enabled: nextEnabled } : r
        ),
      }));
      return true;
    },
    [state.routines]
  );

  const deleteRoutine = useCallback((routineId: string) => {
    setState((prev) => ({
      ...prev,
      routines: prev.routines.filter((r) => r.id !== routineId),
    }));
  }, []);

  const saveItemReminder = useCallback(
    async (config: ItemReminderConfig): Promise<boolean> => {
      if (config.enabled) {
        const granted = await ensureNotificationPermissions(
          state.preferences.notificationSound
        );
        if (!granted) return false;
      }
      triggerSuccessHaptic();
      setState((prev) => ({
        ...prev,
        itemReminders: {
          ...(prev.itemReminders ?? {}),
          [config.itemId]: config,
        },
      }));

      const lang = state.preferences.language;
      const badge = formatReminderBadge(config, lang);
      if (config.enabled && badge) {
        const banners = getExtraLocaleCopy(lang).banners;
        setInAppBanner({
          id: makeId('med_saved'),
          title: banners.medSavedTitle,
          body: banners.medSavedBody(badge),
          kind: 'reassure',
        });
      }
      return true;
    },
    [state.preferences.language, state.preferences.notificationSound]
  );

  const triggerItemReminderPreview = useCallback(
    async (config: ItemReminderConfig): Promise<void> => {
      const msg = pickMedicationReminderCopy(
        state.preferences.language,
        state.preferences.notificationTone,
        config.note,
        Date.now()
      );
      const medSound: NotificationSoundId =
        state.preferences.notificationSound === 'silent'
          ? 'silent'
          : 'pill-shake';
      await sendImmediateLocalNotification(msg.title, msg.body, medSound);
      if (Platform.OS === 'web') {
        void playNotificationSound(medSound);
      }
      triggerCheckHaptic(true);
      setInAppBanner({
        id: makeId('med_preview'),
        title: msg.title,
        body: msg.body,
        kind: 'remind',
      });
    },
    [
      state.preferences.language,
      state.preferences.notificationTone,
      state.preferences.notificationSound,
    ]
  );

  const startItemCountdown = useCallback(
    async (
      itemId: string,
      durationMinutes: number,
      label: string
    ): Promise<boolean> => {
      const mins = Math.max(1, Math.min(720, Math.round(durationMinutes)));
      await ensureNotificationPermissions(state.preferences.notificationSound);
      triggerSuccessHaptic();

      const endsAt = new Date(Date.now() + mins * 60 * 1000).toISOString();
      const timer: ItemCountdownTimer = {
        itemId,
        label,
        durationMinutes: mins,
        endsAt,
      };
      setState((prev) => ({
        ...prev,
        itemCountdowns: {
          ...(prev.itemCountdowns ?? {}),
          [itemId]: timer,
        },
      }));

      const lang = state.preferences.language;
      const banners = getExtraLocaleCopy(lang).banners;
      setInAppBanner({
        id: makeId('timer_start'),
        title: banners.timerStartedTitle(mins),
        body: banners.timerStartedBody(label),
        kind: 'reassure',
      });
      return true;
    },
    [state.preferences.language, state.preferences.notificationSound]
  );

  const cancelItemCountdown = useCallback((itemId: string) => {
    triggerSelectionHaptic();
    setState((prev) => {
      const next = { ...(prev.itemCountdowns ?? {}) };
      delete next[itemId];
      return { ...prev, itemCountdowns: next };
    });
  }, []);

  const saveQuickContact = useCallback((contact: QuickContactConfig) => {
    setState((prev) => ({
      ...prev,
      quickContact: contact,
    }));
  }, []);

  const markItemChecked = useCallback((itemId: string) => {
    triggerCheckHaptic(true);
    setState((prev) => {
      if (prev.active.entries[itemId]) return prev;
      return {
        ...prev,
        active: {
          ...prev.active,
          entries: {
            ...prev.active.entries,
            [itemId]: {
              itemId,
              checkedAt: new Date().toISOString(),
            },
          },
          completedSessionId: null,
          completedAt: null,
          lastActiveDate: formatLocalDateKey(),
        },
      };
    });
  }, []);

  const setTrollRemindersEnabled = useCallback(
    async (enabled: boolean): Promise<boolean> => {
      if (enabled) {
        const granted = await ensureNotificationPermissions();
        if (!granted) return false;
      }
      triggerSelectionHaptic();
      setState((prev) => ({
        ...prev,
        trollReminders: {
          ...prev.trollReminders,
          enabled,
        },
      }));
      return true;
    },
    []
  );

  const setTrollReminderTime = useCallback((hour: number, minute: number) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      trollReminders: {
        ...prev.trollReminders,
        triggerHour: hour,
        triggerMinute: minute,
      },
    }));
  }, []);

  const triggerTrollNotificationNow = useCallback(
    async (contextOverride?: TrollContextKind) => {
      const activeForecast = state.weather.enabled ? state.weather.snapshot : null;
      const rotationOrder: TrollContextKind[] = [
        'rain',
        'cold-evening',
        'inactive',
        'wind',
        'sun',
      ];
      let targetContext: TrollContextKind;
      if (contextOverride) {
        targetContext = contextOverride;
      } else {
        // Favor live active weather context on the first click if non-calm, otherwise rotate all 5 contexts
        const liveCtx = resolveTrollWeatherContext(activeForecast);
        const step = randomTrollContextIdxRef.current++;
        targetContext =
          step === 0 && liveCtx !== 'inactive'
            ? liveCtx
            : rotationOrder[step % rotationOrder.length];
      }

      const prevCount = trollCycleRef.current[targetContext] ?? 0;
      trollCycleRef.current[targetContext] = prevCount + 1;

      const msg = pickTrollNotification(
        targetContext,
        state.preferences.language,
        activeForecast,
        prevCount,
        state.preferences.temperatureUnit ?? 'C'
      );

      const contextSound = resolveSmartSoundForWeatherContext(
        targetContext,
        state.preferences.notificationSound
      );
      await sendImmediateLocalNotification(msg.title, msg.body, contextSound);
      // On native the notification itself plays the sound.
      if (Platform.OS === 'web') {
        void playNotificationSound(contextSound);
      }
      triggerCheckHaptic(true);

      setInAppBanner({
        id: makeId('troll'),
        title: msg.title,
        body: msg.body,
        kind: 'troll',
      });
    },
    [
      state.weather.enabled,
      state.weather.snapshot,
      state.preferences.language,
      state.preferences.temperatureUnit,
      state.preferences.notificationSound,
    ]
  );

  const setHomeLocationCurrent = useCallback(async () => {
    const result = await captureCurrentHomeCoordinates();
    if (!result.ok || result.latitude == null || result.longitude == null) {
      return { ok: false, denied: result.denied };
    }

    const lat = result.latitude;
    const lng = result.longitude;
    const homeLabel =
      state.homeLocation.label ||
      getExtraLocaleCopy(state.preferences.language).myHomeLabel;

    const { started, backgroundGranted } = await startHomeGeofencing(
      lat,
      lng,
      state.homeLocation.radiusMeters
    );
    setState((prev) => ({
      ...prev,
      homeLocation: {
        ...prev.homeLocation,
        latitude: lat,
        longitude: lng,
        enabled: started,
      },
    }));
    if (started) triggerSuccessHaptic();

    // Immediately fetch fresh Open-Meteo weather for the newly saved home location
    void fetchOpenMeteoForecast(lat, lng, homeLabel).then((forecast) => {
      if (!forecast) return;
      setState((prev) => ({
        ...prev,
        weather: {
          ...prev.weather,
          snapshot: forecast,
        },
      }));
    });

    return { ok: started, denied: !started && !backgroundGranted };
  }, [
    state.homeLocation.radiusMeters,
    state.homeLocation.label,
    state.preferences.language,
  ]);

  const toggleHomeRadar = useCallback(
    async (enabled: boolean) => {
      if (enabled) {
        let lat = state.homeLocation.latitude;
        let lng = state.homeLocation.longitude;

        if (lat == null || lng == null) {
          const captured = await captureCurrentHomeCoordinates();
          if (!captured.ok || captured.latitude == null || captured.longitude == null) {
            return { ok: false, denied: captured.denied };
          }
          lat = captured.latitude;
          lng = captured.longitude;
        }

        const notificationsGranted = await ensureNotificationPermissions();
        const { started, backgroundGranted } = notificationsGranted
          ? await startHomeGeofencing(lat, lng, state.homeLocation.radiusMeters)
          : { started: false, backgroundGranted: true };

        setState((prev) => ({
          ...prev,
          homeLocation: {
            ...prev.homeLocation,
            latitude: lat,
            longitude: lng,
            enabled: started,
          },
        }));
        return {
          ok: started,
          denied: !started && !backgroundGranted,
          notificationsDenied: !notificationsGranted,
        };
      }

      await stopHomeGeofencing();
      setState((prev) => ({
        ...prev,
        homeLocation: { ...prev.homeLocation, enabled: false },
      }));
      return { ok: true };
    },
    [state.homeLocation.latitude, state.homeLocation.longitude, state.homeLocation.radiusMeters]
  );

  const setHomeRadius = useCallback(
    (radiusMeters: number) => {
      triggerSelectionHaptic();
      setState((prev) => ({
        ...prev,
        homeLocation: { ...prev.homeLocation, radiusMeters },
      }));
      const { enabled, latitude, longitude } = state.homeLocation;
      if (!enabled || latitude == null || longitude == null) return;
      void startHomeGeofencing(latitude, longitude, radiusMeters).then(({ started }) => {
        if (!started) disableHomeRadar();
      });
    },
    [state.homeLocation, disableHomeRadar]
  );

  const simulateGeofenceExit = useCallback(async () => {
    const now = new Date();
    const decision = evaluateGeofenceExit(state.sessions, now);
    const copy = buildGeofenceNotificationCopy(
      decision,
      state.preferences.language,
      state.preferences.notificationTone
    );

    await sendImmediateLocalNotification(
      copy.title,
      copy.body,
      state.preferences.notificationSound
    );
    if (Platform.OS === 'web') {
      void playNotificationSound(state.preferences.notificationSound);
    }
    triggerCheckHaptic(true);

    setInAppBanner({
      id: makeId('banner'),
      title: copy.title,
      body: copy.body,
      kind: decision.kind === 'reassure' ? 'reassure' : 'remind',
    });

    setState((prev) => ({
      ...prev,
      homeLocation: {
        ...prev.homeLocation,
        lastEvent: {
          type: 'exit',
          at: now.toISOString(),
          outcome: decision.kind === 'reassure' ? 'reassured' : 'reminded',
        },
      },
    }));
  }, [
    state.sessions,
    state.preferences.language,
    state.preferences.temperatureUnit,
    state.preferences.notificationTone,
    state.preferences.notificationSound,
  ]);

  const simulateGeofenceEnter = useCallback(() => {
    const now = new Date();
    triggerSelectionHaptic();
    if (state.preferences.notificationSound !== 'silent') {
      void playNotificationSound('door-knock');
    }
    const banners = getExtraLocaleCopy(state.preferences.language).banners;
    setInAppBanner({
      id: makeId('banner'),
      title: banners.welcomeHomeTitle,
      body: banners.welcomeHomeBody,
      kind: 'info',
    });

    setState((prev) => ({
      ...prev,
      active: resetActiveDeparture(prev.active, prev.active.scenarioId, now),
      homeLocation: {
        ...prev.homeLocation,
        lastEvent: {
          type: 'enter',
          at: now.toISOString(),
          outcome: 'reset',
        },
      },
    }));
  }, [state.preferences.language, state.preferences.notificationSound]);

  const setThemeMode = useCallback((themeMode: ThemeMode) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, themeMode },
    }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        language,
        languageManuallySet: true,
      },
    }));
  }, []);

  const setTemperatureUnit = useCallback((temperatureUnit: TemperatureUnit) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        temperatureUnit,
      },
    }));
  }, []);

  const setNotificationTone = useCallback((notificationTone: NotificationTone) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, notificationTone },
    }));
  }, []);

  const setNotificationSound = useCallback((notificationSound: NotificationSoundId) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, notificationSound },
    }));
    void playNotificationSound(notificationSound);
  }, []);

  const previewNotificationSound = useCallback(async (sound: NotificationSoundId) => {
    triggerSelectionHaptic();
    await playNotificationSound(sound);
  }, []);

  const setItemCheckSoundsEnabled = useCallback((itemCheckSoundsEnabled: boolean) => {
    triggerSelectionHaptic();
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, itemCheckSoundsEnabled },
    }));
  }, []);

  const setPhotoRetentionDays = useCallback(
    async (days: PhotoRetentionDays) => {
      triggerSelectionHaptic();
      const { expiredUris } = pruneExpiredPhotoProofs(state.sessions, days);
      setState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, photoRetentionDays: days },
        sessions: pruneExpiredPhotoProofs(prev.sessions, days).updatedSessions,
      }));
      await deleteProofPhotos(expiredUris);
    },
    [state.sessions]
  );

  const setUserName = useCallback((userName: string) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, userName: userName.trim() },
    }));
  }, []);

  const clearHistory = useCallback(async () => {
    const allUris: string[] = [];
    for (const s of state.sessions) {
      for (const e of s.events) {
        if (e.photoUri) allUris.push(e.photoUri);
      }
    }
    for (const entry of Object.values(state.active.entries)) {
      if (entry.photoUri) allUris.push(entry.photoUri);
    }
    await deleteProofPhotos(allUris);

    setState((prev) => ({
      ...prev,
      sessions: [],
      active: resetActiveDeparture(prev.active, prev.active.scenarioId),
    }));
  }, [state.sessions, state.active.entries]);

  const exportBackupJson = useCallback(() => serializeAppBackup(state), [state]);

  const importBackupJson = useCallback(
    (rawJson: string): BackupParseResult => {
      const fallback = createInitialState(state.preferences.language);
      const parsed = parseAppBackup(rawJson, fallback);
      if (parsed.ok && parsed.state) {
        triggerSuccessHaptic();
        setState(parsed.state);
      }
      return parsed;
    },
    [state.preferences.language]
  );

  const bannerValue = useMemo<BannerContextValue>(
    () => ({ inAppBanner, dismissBanner }),
    [inAppBanner, dismissBanner]
  );

  const liveSignalsValue = useMemo<LiveSignalsContextValue>(
    () => ({
      weatherItems,
      weatherLoading,
      refreshWeather,
      setWeatherEnabled,
      dismissWeatherSuggestion,
      restoreDismissedWeather,
      simulateWeatherScenario,
      smartAlertItems,
      batteryStatus,
      simulatedSmartAlert,
      setSmartAlertsEnabled,
      dismissSmartAlert,
      restoreDismissedSmartAlerts,
      simulateSmartAlert,
    }),
    [
      weatherItems,
      weatherLoading,
      refreshWeather,
      setWeatherEnabled,
      dismissWeatherSuggestion,
      restoreDismissedWeather,
      simulateWeatherScenario,
      smartAlertItems,
      batteryStatus,
      simulatedSmartAlert,
      setSmartAlertsEnabled,
      dismissSmartAlert,
      restoreDismissedSmartAlerts,
      simulateSmartAlert,
    ]
  );

  const coreValue = useMemo<AppCoreContextValue>(
    () => ({
      hydrated,
      state,
      palette,
      t,
      activeScenario,
      completedSession,
      stats,
      humorSeed,
      itemHumorBumps,
      shuffleJokes,
      widgetSnapshot,
      setWidgetShowWeatherHint,
      syncWidgetNow,
      toggleOptionalCatalogItem,
      addCustomOptionalItem,
      deleteCustomOptionalItem,
      completeOnboarding,
      replayOnboarding,
      selectScenario,
      addScenario,
      deleteScenario,
      toggleItemCheck,
      captureLocationForItem,
      checkAllActiveItems,
      playDoorLocked,
      attachPhotoProof,
      removePhotoProof,
      addItem,
      updateItem,
      toggleScenarioItemEnabled,
      toggleItemCritical,
      deleteItem,
      moveItem,
      completeDeparture,
      startNewDeparture,
      addRoutine,
      toggleRoutine,
      deleteRoutine,
      saveItemReminder,
      triggerItemReminderPreview,
      startItemCountdown,
      cancelItemCountdown,
      saveQuickContact,
      markItemChecked,
      setTrollRemindersEnabled,
      setTrollReminderTime,
      triggerTrollNotificationNow,
      setHomeLocationCurrent,
      toggleHomeRadar,
      setHomeRadius,
      simulateGeofenceExit,
      simulateGeofenceEnter,
      setThemeMode,
      setLanguage,
      setTemperatureUnit,
      setNotificationTone,
      setNotificationSound,
      previewNotificationSound,
      setItemCheckSoundsEnabled,
      setPhotoRetentionDays,
      setUserName,
      clearHistory,
      exportBackupJson,
      importBackupJson,
    }),
    [
      hydrated,
      state,
      palette,
      t,
      activeScenario,
      completedSession,
      stats,
      humorSeed,
      itemHumorBumps,
      shuffleJokes,
      widgetSnapshot,
      setWidgetShowWeatherHint,
      syncWidgetNow,
      toggleOptionalCatalogItem,
      addCustomOptionalItem,
      deleteCustomOptionalItem,
      completeOnboarding,
      replayOnboarding,
      selectScenario,
      addScenario,
      deleteScenario,
      toggleItemCheck,
      captureLocationForItem,
      checkAllActiveItems,
      playDoorLocked,
      attachPhotoProof,
      removePhotoProof,
      addItem,
      updateItem,
      toggleScenarioItemEnabled,
      toggleItemCritical,
      deleteItem,
      moveItem,
      completeDeparture,
      startNewDeparture,
      addRoutine,
      toggleRoutine,
      deleteRoutine,
      saveItemReminder,
      triggerItemReminderPreview,
      startItemCountdown,
      cancelItemCountdown,
      saveQuickContact,
      markItemChecked,
      setTrollRemindersEnabled,
      setTrollReminderTime,
      triggerTrollNotificationNow,
      setHomeLocationCurrent,
      toggleHomeRadar,
      setHomeRadius,
      simulateGeofenceExit,
      simulateGeofenceEnter,
      setThemeMode,
      setLanguage,
      setTemperatureUnit,
      setNotificationTone,
      setNotificationSound,
      previewNotificationSound,
      setItemCheckSoundsEnabled,
      setPhotoRetentionDays,
      setUserName,
      clearHistory,
      exportBackupJson,
      importBackupJson,
    ]
  );

  return (
    <AppCoreContext.Provider value={coreValue}>
      <LiveSignalsContext.Provider value={liveSignalsValue}>
        <BannerContext.Provider value={bannerValue}>
          {children}
        </BannerContext.Provider>
      </LiveSignalsContext.Provider>
    </AppCoreContext.Provider>
  );
}

export function useBanner(): BannerContextValue {
  const ctx = useContext(BannerContext);
  if (!ctx) {
    throw new Error('useBanner must be used inside AppProvider');
  }
  return ctx;
}

export function useLiveSignals(): LiveSignalsContextValue {
  const ctx = useContext(LiveSignalsContext);
  if (!ctx) {
    throw new Error('useLiveSignals must be used inside AppProvider');
  }
  return ctx;
}

export function useAppCore(): AppCoreContextValue {
  const ctx = useContext(AppCoreContext);
  if (!ctx) {
    throw new Error('useAppCore must be used inside AppProvider');
  }
  return ctx;
}

export function useApp(): AppContextValue {
  const core = useAppCore();
  const live = useLiveSignals();
  const banner = useBanner();
  return useMemo(
    () => ({ ...core, ...live, ...banner }),
    [core, live, banner]
  );
}
