import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { createInitialState } from '../domain/defaults';
import type { AppPersistedState, Language } from '../types/models';

export const STORAGE_KEY = '@emin_misin/app_state_v1';

export function detectDeviceLanguage(): Language {
  try {
    const locales = Localization.getLocales();
    const code = locales[0]?.languageCode?.toLowerCase();
    if (code === 'en') return 'en';
    if (code === 'tr') return 'tr';
    return 'tr';
  } catch {
    return 'tr';
  }
}

export async function loadAppState(): Promise<AppPersistedState> {
  const detectedLang = detectDeviceLanguage();
  const fallback = createInitialState(detectedLang);

  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;

    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    const merged: AppPersistedState = {
      version: 1,
      preferences: {
        ...fallback.preferences,
        ...(parsed.preferences ?? {}),
        language:
          parsed.preferences?.languageManuallySet && parsed.preferences?.language
            ? parsed.preferences.language
            : detectedLang,
      },
      scenarios:
        Array.isArray(parsed.scenarios) && parsed.scenarios.length > 0
          ? parsed.scenarios
          : fallback.scenarios,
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
    };

    // Ensure active scenario still exists
    if (!merged.scenarios.some((s) => s.id === merged.active.scenarioId)) {
      merged.active.scenarioId = merged.scenarios[0].id;
    }

    return merged;
  } catch {
    return fallback;
  }
}

export async function saveAppState(state: AppPersistedState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or unavailable in restricted browser context; fail gracefully
  }
}
