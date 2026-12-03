import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState, useColorScheme } from 'react-native';
import {
  buildGeofenceNotificationCopy,
  computePeaceStats,
  evaluateGeofenceExit,
  pruneExpiredPhotoProofs,
  resetActiveDeparture,
  shouldAutoResetForNewDay,
} from '../domain/logic';
import { createInitialState, formatLocalDateKey } from '../domain/defaults';
import {
  buildSimulatedWeatherForecast,
  deriveWeatherSuggestions,
  isWeatherCacheFresh,
} from '../domain/weatherLogic';
import { buildWidgetSnapshot } from '../domain/widgetLogic';
import { toggleCatalogItemInScenario } from '../domain/optionalCatalog';
import {
  pickTrollNotification,
  resolveTrollWeatherContext,
  type TrollContextKind,
} from '../domain/trollNotifications';
import { resolveSmartSoundForItem } from '../domain/soundCatalog';
import { playNotificationSound } from '../services/soundPlayer';
import { TRANSLATIONS, type Translations } from '../i18n/translations';
import {
  captureCurrentHomeCoordinates,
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
import { deleteProofPhotos, persistProofPhoto } from '../services/photoStorage';
import { loadAppState, saveAppState } from '../services/storage';
import { fetchOpenMeteoForecast } from '../services/weather';
import { pushWidgetSnapshot } from '../services/widgets';
import { DARK_PALETTE, LIGHT_PALETTE, type ThemePalette } from '../theme/tokens';
import type {
  AppPersistedState,
  CheckEvent,
  ChecklistItem,
  CheckSession,
  ItemIconName,
  Language,
  NotificationSoundId,
  NotificationTone,
  OptionalCatalogItem,
  PeaceStats,
  PhotoRetentionDays,
  RoutineReminder,
  Scenario,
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

  // Smart Weather
  weatherItems: ChecklistItem[];
  weatherLoading: boolean;
  refreshWeather: (force?: boolean) => Promise<void>;
  setWeatherEnabled: (enabled: boolean) => void;
  dismissWeatherSuggestion: (itemId: string) => void;
  restoreDismissedWeather: () => void;
  simulateWeatherScenario: (kind: WeatherSuggestionKind) => void;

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
  checkAllActiveItems: (itemIds: string[]) => void;
  attachPhotoProof: (itemId: string, sourceUri: string) => Promise<void>;
  removePhotoProof: (itemId: string) => Promise<void>;
  addItem: (
    scenarioId: string,
    item: Omit<ChecklistItem, 'id' | 'enabled'>
  ) => void;
  updateItem: (scenarioId: string, item: ChecklistItem) => void;
  toggleScenarioItemEnabled: (scenarioId: string, itemId: string, enabled: boolean) => void;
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

  // Mom-Proverb & Troll Weather Reminders
  setTrollRemindersEnabled: (enabled: boolean) => Promise<boolean>;
  setTrollReminderTime: (hour: number, minute: number) => void;
  triggerTrollNotificationNow: (contextOverride?: TrollContextKind) => Promise<void>;

  // Home Radar / Geofencing
  setHomeLocationCurrent: () => Promise<{ ok: boolean; denied?: boolean }>;
  toggleHomeRadar: (enabled: boolean) => Promise<{ ok: boolean; denied?: boolean }>;
  setHomeRadius: (radiusMeters: number) => void;
  simulateGeofenceExit: () => Promise<void>;
  simulateGeofenceEnter: () => void;

  // Preferences & maintenance
  setThemeMode: (mode: ThemeMode) => void;
  setLanguage: (language: Language) => void;
  setNotificationTone: (tone: NotificationTone) => void;
  setNotificationSound: (sound: NotificationSoundId) => void;
  previewNotificationSound: (sound: NotificationSoundId) => Promise<void>;
  setItemCheckSoundsEnabled: (enabled: boolean) => void;
  setPhotoRetentionDays: (days: PhotoRetentionDays) => Promise<void>;
  setUserName: (name: string) => void;
  clearHistory: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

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
  const isPersistingRef = useRef(false);
  const lastWidgetHashRef = useRef<string>('');
  const trollCycleRef = useRef<Record<string, number>>({});
  const randomTrollContextIdxRef = useRef(0);

  // Initial load + notification setup + retention cleanup + new-day check
  useEffect(() => {
    configureNotificationHandler();

    let mounted = true;
    (async () => {
      let loaded = await loadAppState();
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

      if (mounted) {
        setState(loaded);
        setHydrated(true);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Re-check midnight reset when app returns to foreground
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState !== 'active') return;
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
            weather: {
              ...next.weather,
              dismissedDateKey: todayKey,
              dismissedItemIds: [],
            },
          };
        }
        return next;
      });
    });
    return () => sub.remove();
  }, []);

  // Persist every state change after hydration
  useEffect(() => {
    if (!hydrated) return;
    isPersistingRef.current = true;
    void saveAppState(state).finally(() => {
      isPersistingRef.current = false;
    });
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
      state.weather.enabled ? state.weather.snapshot : null,
      state.preferences.notificationSound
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
    state.preferences.language,
    state.preferences.notificationTone,
    state.preferences.notificationSound,
    state.trollReminders.enabled,
    state.trollReminders.triggerHour,
    state.trollReminders.triggerMinute,
    state.sessions.length,
    state.weather.enabled,
    state.weather.snapshot?.fetchedAt,
    state.weather.snapshot?.simulationKind,
  ]);

  const palette = useMemo<ThemePalette>(() => {
    const mode = state.preferences.themeMode;
    if (mode === 'dark') return DARK_PALETTE;
    if (mode === 'light') return LIGHT_PALETTE;
    return systemScheme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
  }, [state.preferences.themeMode, systemScheme]);

  const t = useMemo<Translations>(
    () => TRANSLATIONS[state.preferences.language],
    [state.preferences.language]
  );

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

  // Smart weather suggestions for current scenario
  const weatherItems = useMemo<ChecklistItem[]>(() => {
    if (!state.weather.enabled || !state.weather.snapshot) return [];
    const todayKey = formatLocalDateKey();
    const dismissed =
      state.weather.dismissedDateKey === todayKey
        ? state.weather.dismissedItemIds
        : [];
    const derived = deriveWeatherSuggestions(state.weather.snapshot, dismissed);

    // For "before-bed", only wind/window safety card is relevant indoors
    if (activeScenario.id === 'before-bed') {
      return derived.filter((item) => item.weatherKind === 'wind');
    }
    return derived;
  }, [
    state.weather.enabled,
    state.weather.snapshot,
    state.weather.dismissedDateKey,
    state.weather.dismissedItemIds,
    activeScenario.id,
  ]);

  // Live snapshot payload for iOS Lock/Home Screen & Android Home Screen widgets
  const widgetSnapshot = useMemo<WidgetSnapshotPayload>(
    () =>
      buildWidgetSnapshot({
        activeScenario,
        active: state.active,
        completedSession,
        weatherItems,
        weatherForecast: state.weather.enabled ? state.weather.snapshot : null,
        showWeatherHint: state.widget.showWeatherHint,
        language: state.preferences.language,
        darkTheme: palette.mode === 'dark',
      }),
    [
      activeScenario,
      state.active,
      completedSession,
      weatherItems,
      state.weather.enabled,
      state.weather.snapshot,
      state.widget.showWeatherHint,
      state.preferences.language,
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

      const lat = state.homeLocation.latitude ?? FALLBACK_COORDS.latitude;
      const lng = state.homeLocation.longitude ?? FALLBACK_COORDS.longitude;
      const hasHomeCoords =
        state.homeLocation.latitude != null && state.homeLocation.longitude != null;
      const locationLabel = hasHomeCoords
        ? state.homeLocation.label ||
          (state.preferences.language === 'en' ? 'My Home' : 'Evim')
        : state.preferences.language === 'en'
          ? FALLBACK_COORDS.labelEn
          : FALLBACK_COORDS.labelTr;

      setWeatherLoading(true);
      try {
        const forecast = await fetchOpenMeteoForecast(lat, lng, locationLabel);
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
      state.homeLocation.label,
      state.preferences.language,
    ]
  );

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
      const locLabel =
        state.homeLocation.latitude != null
          ? state.homeLocation.label ||
            (state.preferences.language === 'en' ? 'My Home' : 'Evim')
          : state.preferences.language === 'en'
            ? 'Istanbul (Test)'
            : 'İstanbul (Test)';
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
              ? toggleCatalogItemInScenario(sc, item, enabled)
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
    const isEn = state.preferences.language === 'en';
    const newOptional: OptionalCatalogItem = {
      id: makeId('opt_custom'),
      category: 'custom',
      title: clean,
      subtitle: isEn
        ? 'Your personal optional check.'
        : 'Kişisel opsiyonel kontrolün.',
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

  const selectScenario = useCallback((scenarioId: string) => {
    triggerSelectionHaptic();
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

  const toggleItemCheck = useCallback(
    (itemId: string) => {
      const wasChecked = Boolean(state.active.entries[itemId]);
      if (
        !wasChecked &&
        state.preferences.itemCheckSoundsEnabled &&
        state.preferences.notificationSound !== 'silent'
      ) {
        const matched =
          weatherItems.find((i) => i.id === itemId) ??
          activeScenario.items.find((i) => i.id === itemId);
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
    },
    [
      state.active.entries,
      state.preferences.itemCheckSoundsEnabled,
      state.preferences.notificationSound,
      weatherItems,
      activeScenario.items,
    ]
  );

  const checkAllActiveItems = useCallback((itemIds: string[]) => {
    if (itemIds.length === 0) return;
    triggerSuccessHaptic();
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const nextEntries = { ...prev.active.entries };
      for (const id of itemIds) {
        if (!nextEntries[id]) {
          nextEntries[id] = { itemId: id, checkedAt: nowIso };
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
  }, []);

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

  const removePhotoProof = useCallback(async (itemId: string) => {
    let uriToDelete: string | undefined;
    setState((prev) => {
      const existing = prev.active.entries[itemId];
      if (!existing?.photoUri) return prev;
      uriToDelete = existing.photoUri;
      const { photoUri: _removed, ...rest } = existing;
      return {
        ...prev,
        active: {
          ...prev.active,
          entries: {
            ...prev.active.entries,
            [itemId]: rest,
          },
        },
      };
    });
    if (uriToDelete) {
      await deleteProofPhotos([uriToDelete]);
    }
  }, []);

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
    let created: CheckSession | null = null;
    const now = new Date();
    const nowIso = now.toISOString();

    setState((prev) => {
      const scenario =
        prev.scenarios.find((s) => s.id === prev.active.scenarioId) ??
        prev.scenarios[0];
      const enabledItems = scenario.items.filter((it) => it.enabled);
      const combinedItems = [...weatherItems, ...enabledItems];

      const events: CheckEvent[] = combinedItems
        .filter((it) => Boolean(prev.active.entries[it.id]))
        .map((it) => {
          const entry = prev.active.entries[it.id];
          return {
            id: makeId('ev'),
            itemId: it.id,
            title: it.title,
            titleEn: it.titleEn,
            pastLabel: it.pastLabel,
            pastLabelEn: it.pastLabelEn,
            icon: it.icon,
            isCritical: it.isCritical,
            checkedAt: entry.checkedAt,
            photoUri: entry.photoUri,
          };
        });

      if (events.length === 0) return prev;

      const session: CheckSession = {
        id: makeId('session'),
        scenarioId: scenario.id,
        scenarioName: scenario.name,
        scenarioNameEn: scenario.nameEn,
        completedAt: nowIso,
        events,
      };
      created = session;

      return {
        ...prev,
        sessions: [session, ...prev.sessions],
        active: {
          ...prev.active,
          completedSessionId: session.id,
          completedAt: nowIso,
          lastActiveDate: formatLocalDateKey(now),
        },
      };
    });

    if (created) {
      triggerSuccessHaptic();
    }
    return created;
  }, [weatherItems]);

  const startNewDeparture = useCallback(() => {
    triggerSelectionHaptic();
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
        prevCount
      );

      await sendImmediateLocalNotification(
        msg.title,
        msg.body,
        state.preferences.notificationSound
      );
      void playNotificationSound(state.preferences.notificationSound);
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
      (state.preferences.language === 'en' ? 'My Home' : 'Evim');

    setState((prev) => ({
      ...prev,
      homeLocation: {
        ...prev.homeLocation,
        latitude: lat,
        longitude: lng,
        enabled: true,
      },
    }));

    void startHomeGeofencing(lat, lng, state.homeLocation.radiusMeters);
    triggerSuccessHaptic();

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

    return { ok: true };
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

        await ensureNotificationPermissions();
        void startHomeGeofencing(lat, lng, state.homeLocation.radiusMeters);

        setState((prev) => ({
          ...prev,
          homeLocation: {
            ...prev.homeLocation,
            latitude: lat,
            longitude: lng,
            enabled: true,
          },
        }));
        return { ok: true };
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

  const setHomeRadius = useCallback((radiusMeters: number) => {
    triggerSelectionHaptic();
    setState((prev) => {
      if (
        prev.homeLocation.enabled &&
        prev.homeLocation.latitude != null &&
        prev.homeLocation.longitude != null
      ) {
        void startHomeGeofencing(
          prev.homeLocation.latitude,
          prev.homeLocation.longitude,
          radiusMeters
        );
      }
      return {
        ...prev,
        homeLocation: { ...prev.homeLocation, radiusMeters },
      };
    });
  }, []);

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
    void playNotificationSound(state.preferences.notificationSound);
    triggerCheckHaptic(true);

    setInAppBanner({
      id: makeId('banner'),
      title: copy.title,
      body: copy.body,
      kind: decision.kind,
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
    state.preferences.notificationTone,
    state.preferences.notificationSound,
  ]);

  const simulateGeofenceEnter = useCallback(() => {
    const now = new Date();
    triggerSelectionHaptic();
    if (state.preferences.notificationSound !== 'silent') {
      void playNotificationSound('door-knock');
    }
    const isEn = state.preferences.language === 'en';
    setInAppBanner({
      id: makeId('banner'),
      title: isEn ? 'Welcome back home 🏠' : 'Eve hoş geldin 🏠',
      body: isEn
        ? 'Your checklist has been freshly reset for your next departure. History is safely kept.'
        : 'Kontrol listen bir sonraki çıkışın için sıfırlandı. Tüm kayıtların Geçmiş sekmesinde saklanıyor.',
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

  const setPhotoRetentionDays = useCallback(async (days: PhotoRetentionDays) => {
    triggerSelectionHaptic();
    let expired: string[] = [];
    setState((prev) => {
      const { updatedSessions, expiredUris } = pruneExpiredPhotoProofs(
        prev.sessions,
        days
      );
      expired = expiredUris;
      return {
        ...prev,
        preferences: { ...prev.preferences, photoRetentionDays: days },
        sessions: updatedSessions,
      };
    });
    if (expired.length > 0) {
      await deleteProofPhotos(expired);
    }
  }, []);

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

  const value = useMemo<AppContextValue>(
    () => ({
      hydrated,
      state,
      palette,
      t,
      activeScenario,
      completedSession,
      stats,
      inAppBanner,
      dismissBanner,
      weatherItems,
      weatherLoading,
      refreshWeather,
      setWeatherEnabled,
      dismissWeatherSuggestion,
      restoreDismissedWeather,
      simulateWeatherScenario,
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
      checkAllActiveItems,
      attachPhotoProof,
      removePhotoProof,
      addItem,
      updateItem,
      toggleScenarioItemEnabled,
      deleteItem,
      moveItem,
      completeDeparture,
      startNewDeparture,
      addRoutine,
      toggleRoutine,
      deleteRoutine,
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
      setNotificationTone,
      setNotificationSound,
      previewNotificationSound,
      setItemCheckSoundsEnabled,
      setPhotoRetentionDays,
      setUserName,
      clearHistory,
    }),
    [
      hydrated,
      state,
      palette,
      t,
      activeScenario,
      completedSession,
      stats,
      inAppBanner,
      dismissBanner,
      weatherItems,
      weatherLoading,
      refreshWeather,
      setWeatherEnabled,
      dismissWeatherSuggestion,
      restoreDismissedWeather,
      simulateWeatherScenario,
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
      checkAllActiveItems,
      attachPhotoProof,
      removePhotoProof,
      addItem,
      updateItem,
      toggleScenarioItemEnabled,
      deleteItem,
      moveItem,
      completeDeparture,
      startNewDeparture,
      addRoutine,
      toggleRoutine,
      deleteRoutine,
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
      setNotificationTone,
      setNotificationSound,
      previewNotificationSound,
      setItemCheckSoundsEnabled,
      setPhotoRetentionDays,
      setUserName,
      clearHistory,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
