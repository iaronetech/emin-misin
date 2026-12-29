import type {
  ActiveDepartureState,
  CheckSession,
  ChecklistItem,
  Language,
  Scenario,
  TemperatureUnit,
  WeatherForecastSnapshot,
  WidgetSnapshotPayload,
} from '../types/models';
import { getLocalePack } from '../i18n/localeRegistry.ts';
import { formatTimeHHMM, getChecklistItems, getLocalizedScenarioName } from './logic.ts';
import { getWeatherCompactHint } from './weatherLogic.ts';

export interface BuildWidgetSnapshotParams {
  activeScenario: Scenario;
  active: ActiveDepartureState;
  completedSession: CheckSession | null;
  weatherItems: ChecklistItem[];
  weatherForecast: WeatherForecastSnapshot | null;
  showWeatherHint: boolean;
  language: Language;
  temperatureUnit?: TemperatureUnit;
  darkTheme: boolean;
  now?: Date;
}

/**
 * Produces the exact lightweight payload pushed to iOS Lock Screen / Home Screen
 * WidgetKit and Android Home Screen Glance widgets.
 */
export function buildWidgetSnapshot({
  activeScenario,
  active,
  completedSession,
  weatherItems,
  weatherForecast,
  showWeatherHint,
  language,
  temperatureUnit = 'C',
  darkTheme,
  now = new Date(),
}: BuildWidgetSnapshotParams): WidgetSnapshotPayload {
  const pack = getLocalePack(language);
  const appName = pack.ui.appName;
  const scenarioName = getLocalizedScenarioName(activeScenario, language);
  const weatherHint = showWeatherHint
    ? getWeatherCompactHint(weatherForecast, language, temperatureUnit)
    : null;

  const allActiveItems = getChecklistItems(activeScenario, language, weatherItems);

  if (completedSession) {
    const completedTime = formatTimeHHMM(completedSession.completedAt);
    const done = completedSession.events.length;
    const missedCount = completedSession.missed?.length;
    const total =
      missedCount === undefined
        ? Math.max(done, allActiveItems.length)
        : done + missedCount;

    // Legacy records do not tell us whether there were missed checks.
    if (missedCount === undefined) {
      const summary = `${completedTime} • ${pack.ui.history.checksCount(done)}`;
      return {
        status: 'in_progress',
        appName, scenarioName, checkedCount: done, totalCount: total,
        completedTime, headline: pack.ui.tabs.history, subline: summary,
        lockScreenCompact: summary, lockScreenDetail: summary, weatherHint,
        updatedAt: now.toISOString(), language, darkTheme,
      };
    }

    if (missedCount) {
      const left =
        language === 'tr'
          ? `${missedCount} kaygı işaretlenmedi`
          : language === 'en'
            ? `${missedCount} not checked`
            : pack.ui.home.readyHint(missedCount);
      return {
        status: 'in_progress',
        appName,
        scenarioName,
        checkedCount: done,
        totalCount: total,
        completedTime,
        headline:
          language === 'tr'
            ? 'Eksik kontrol var'
            : language === 'en'
              ? 'Some checks missing'
              : pack.ui.home.partialTitle,
        subline: `${completedTime} • ${done}/${total} • ${left}`,
        lockScreenCompact: `${completedTime} • ${done}/${total}`,
        lockScreenDetail: `${done}/${total} • ${left}`,
        weatherHint,
        updatedAt: now.toISOString(),
        language,
        darkTheme,
      };
    }

    if (language === 'tr') {
      return {
        status: 'checked',
        appName,
        scenarioName,
        checkedCount: done,
        totalCount: total,
        completedTime,
        headline: 'İçin rahat olsun ✓',
        subline: `✓ ${completedTime}'de ${done}/${total} kontrol edildi`,
        lockScreenCompact: `✓ ${completedTime} • ${done}/${total}`,
        lockScreenDetail: `✓ ${completedTime}'de ${done}/${total} kontrol edildi`,
        weatherHint,
        updatedAt: now.toISOString(),
        language,
        darkTheme,
      };
    }

    if (language === 'en') {
      return {
        status: 'checked',
        appName,
        scenarioName,
        checkedCount: done,
        totalCount: total,
        completedTime,
        headline: 'Peace of mind ✓',
        subline: `✓ ${done}/${total} checked at ${completedTime}`,
        lockScreenCompact: `✓ ${completedTime} • ${done}/${total}`,
        lockScreenDetail: `✓ ${done}/${total} checked at ${completedTime}`,
        weatherHint,
        updatedAt: now.toISOString(),
        language,
        darkTheme,
      };
    }

    return {
      status: 'checked',
      appName,
      scenarioName,
      checkedCount: done,
      totalCount: total,
      completedTime,
      headline: `${pack.ui.home.peaceTitle} ✓`,
      subline: `✓ ${done}/${total} • ${completedTime}`,
      lockScreenCompact: `✓ ${completedTime} • ${done}/${total}`,
      lockScreenDetail: `✓ ${done}/${total} • ${completedTime}`,
      weatherHint,
      updatedAt: now.toISOString(),
      language,
      darkTheme,
    };
  }

  const totalCount = allActiveItems.length;
  const checkedCount = allActiveItems.filter((it) =>
    Boolean(active.entries[it.id])
  ).length;
  const remaining = Math.max(0, totalCount - checkedCount);

  if (checkedCount > 0) {
    if (language === 'tr') {
      return {
        status: 'in_progress',
        appName,
        scenarioName,
        checkedCount,
        totalCount,
        completedTime: null,
        headline: `${checkedCount}/${totalCount} kontrol edildi`,
        subline:
          remaining === 0
            ? 'Kaydetmek için "Evet, hazırım!" de'
            : `Çıkmadan ${remaining} kontrol kaldı`,
        lockScreenCompact: `${checkedCount}/${totalCount} • Devam ediyor`,
        lockScreenDetail: `${checkedCount}/${totalCount} tamam (${remaining} kaldı)`,
        weatherHint,
        updatedAt: now.toISOString(),
        language,
        darkTheme,
      };
    }

    if (language === 'en') {
      return {
        status: 'in_progress',
        appName,
        scenarioName,
        checkedCount,
        totalCount,
        completedTime: null,
        headline: `${checkedCount}/${totalCount} checked`,
        subline:
          remaining === 0
            ? 'Tap "Yes, I\'m ready!" to save'
            : `${remaining} left before heading out`,
        lockScreenCompact: `${checkedCount}/${totalCount} • ${scenarioName}`,
        lockScreenDetail: `${checkedCount}/${totalCount} checked (${remaining} left)`,
        weatherHint,
        updatedAt: now.toISOString(),
        language,
        darkTheme,
      };
    }

    return {
      status: 'in_progress',
      appName,
      scenarioName,
      checkedCount,
      totalCount,
      completedTime: null,
      headline: `${checkedCount}/${totalCount} • ${scenarioName}`,
      subline:
        remaining === 0
          ? pack.ui.home.readyButton
          : pack.ui.home.readyHint(remaining),
      lockScreenCompact: `${checkedCount}/${totalCount} • ${scenarioName}`,
      lockScreenDetail: `${checkedCount}/${totalCount} (${pack.ui.home.readyHint(remaining)})`,
      weatherHint,
      updatedAt: now.toISOString(),
      language,
      darkTheme,
    };
  }

  if (language === 'tr') {
    return {
      status: 'pending',
      appName,
      scenarioName,
      checkedCount: 0,
      totalCount,
      completedTime: null,
      headline: 'Çıkmadan emin ol',
      subline: `${totalCount} kontrol seni bekliyor`,
      lockScreenCompact: `0/${totalCount} • Emin misin?`,
      lockScreenDetail: `Çıkmadan önce ${totalCount} hızlı kontrol`,
      weatherHint,
      updatedAt: now.toISOString(),
      language,
      darkTheme,
    };
  }

  if (language === 'en') {
    return {
      status: 'pending',
      appName,
      scenarioName,
      checkedCount: 0,
      totalCount,
      completedTime: null,
      headline: 'Ready to check?',
      subline: `${totalCount} departure checks waiting`,
      lockScreenCompact: `0/${totalCount} • Ready?`,
      lockScreenDetail: `Before leaving: ${totalCount} quick checks`,
      weatherHint,
      updatedAt: now.toISOString(),
      language,
      darkTheme,
    };
  }

  return {
    status: 'pending',
    appName,
    scenarioName,
    checkedCount: 0,
    totalCount,
    completedTime: null,
    headline: appName,
    subline: pack.ui.home.readyHint(totalCount),
    lockScreenCompact: `0/${totalCount} • ${appName}`,
    lockScreenDetail: `${scenarioName} • ${pack.ui.home.readyHint(totalCount)}`,
    weatherHint,
    updatedAt: now.toISOString(),
    language,
    darkTheme,
  };
}
