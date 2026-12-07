import type {
  ChecklistItem,
  Language,
  SavedLocationProof,
  SmartAlertKind,
  TemperatureUnit,
  WeatherForecastSnapshot,
} from '../types/models';
import { formatTemperature } from '../i18n/languages.ts';
import { getLocalePack } from '../i18n/localeRegistry.ts';

export interface SmartContextInput {
  now: Date;
  batteryPercent: number | null;
  isCharging: boolean;
  forecast: WeatherForecastSnapshot | null;
  activeScenarioId: string;
  lastParkedLocation: SavedLocationProof | null;
  dismissedIds?: string[];
  simulatedKind?: SmartAlertKind | null;
  language?: Language;
  tempUnit?: TemperatureUnit;
}

/** Extracts "HH:MM" from an ISO timestamp like "2026-12-08T17:38" or Date ISO. */
export function formatSunsetHHMM(sunsetIso?: string | null): string | null {
  if (!sunsetIso || sunsetIso.length < 16) return null;
  const part = sunsetIso.slice(11, 16);
  return /^\d{2}:\d{2}$/.test(part) ? part : null;
}

function parseSunsetLocalDate(sunsetIso: string, fallbackDay: Date): Date | null {
  const hhmm = formatSunsetHHMM(sunsetIso);
  if (!hhmm) return null;
  const [h, m] = hhmm.split(':').map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  return new Date(
    fallbackDay.getFullYear(),
    fallbackDay.getMonth(),
    fallbackDay.getDate(),
    h,
    m,
    0
  );
}

function getDaysRemainingInMonth(now: Date): number {
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  return lastDay - now.getDate();
}

function formatParkingAgeLabel(
  parkedAtIso: string,
  now: Date,
  lang: Language
): string {
  const ageCopy = getLocalePack(lang).dynamic.parkingAge;
  const parkedMs = new Date(parkedAtIso).getTime();
  if (!Number.isFinite(parkedMs)) {
    return ageCopy.earlier;
  }
  const diffHours = Math.max(1, Math.round((now.getTime() - parkedMs) / 3_600_000));
  const parkedDate = new Date(parkedMs);
  const hh = String(parkedDate.getHours()).padStart(2, '0');
  const mm = String(parkedDate.getMinutes()).padStart(2, '0');
  if (parkedDate.toDateString() !== now.toDateString()) {
    return ageCopy.yesterday(`${hh}:${mm}`);
  }
  return ageCopy.hoursAgo(diffHours, `${hh}:${mm}`);
}

/**
 * Pure domain engine: inspects live non-weather context signals (device battery,
 * sunset window, Sunday evening, month-end bill window, late night, stale parked car,
 * and tomorrow-morning rain) to surface timely, 1-tap dismissible smart checks.
 */
export function deriveSmartContextAlerts(input: SmartContextInput): ChecklistItem[] {
  const {
    now,
    batteryPercent,
    isCharging,
    forecast,
    activeScenarioId,
    lastParkedLocation,
    dismissedIds = [],
    simulatedKind = null,
    language = 'tr',
    tempUnit = 'C',
  } = input;

  const dyn = getLocalePack(language).dynamic;
  const enDyn = getLocalePack('en').dynamic;
  const alerts: ChecklistItem[] = [];

  // 1. Live low battery (<= 45% and not plugged in)
  const isSimBattery = simulatedKind === 'battery-low';
  if (
    isSimBattery ||
    (batteryPercent !== null && batteryPercent <= 45 && !isCharging)
  ) {
    const pct = isSimBattery ? 28 : Math.round(batteryPercent ?? 28);
    const c = dyn.batteryLow(pct);
    const ce = enDyn.batteryLow(pct);
    alerts.push({
      id: 'smart-battery-low',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'battery-charging-outline',
      isCritical: pct <= 25,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'battery-low',
    });
  }

  // 2. Sunset approaching (90 min before sunset up to 2 hours after sunset)
  const isSimSunset = simulatedKind === 'sunset-approaching';
  let sunsetTriggered = isSimSunset;
  let sunsetLabel = '18:14';
  if (!isSimSunset && forecast?.sunsetIso) {
    const parsed = parseSunsetLocalDate(forecast.sunsetIso, now);
    const hhmm = formatSunsetHHMM(forecast.sunsetIso);
    if (parsed && hhmm) {
      const diffMin = (parsed.getTime() - now.getTime()) / 60_000;
      if (diffMin <= 90 && diffMin >= -120) {
        sunsetTriggered = true;
        sunsetLabel = hhmm;
      }
    }
  }
  if (sunsetTriggered) {
    const c = dyn.sunsetApproaching(sunsetLabel);
    const ce = enDyn.sunsetApproaching(sunsetLabel);
    alerts.push({
      id: 'smart-sunset-approaching',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'partly-sunny-outline',
      isCritical: false,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'sunset-approaching',
      supportsQuickMessage: true,
    });
  }

  // 3. Sunday evening ("Pazar Akşamı Kalkanı" — Sunday >= 18:00)
  const isSimSunday = simulatedKind === 'sunday-evening';
  if (isSimSunday || (now.getDay() === 0 && now.getHours() >= 18)) {
    const c = dyn.sundayEvening();
    const ce = enDyn.sundayEvening();
    alerts.push({
      id: 'smart-sunday-evening',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'alarm-outline',
      isCritical: false,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'sunday-evening',
    });
  }

  // 4. Month-end / 1st of month bills & rent radar
  const isSimMonthEnd = simulatedKind === 'month-end-bills';
  const daysLeft = getDaysRemainingInMonth(now);
  if (isSimMonthEnd || now.getDate() === 1 || daysLeft <= 2) {
    const c = dyn.monthEndBills();
    const ce = enDyn.monthEndBills();
    alerts.push({
      id: 'smart-month-end-bills',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'cash-outline',
      isCritical: true,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'month-end-bills',
    });
  }

  // 5. Late night safety check (22:30 - 03:59 when not already on Night scenario)
  const isSimLateNight = simulatedKind === 'late-night';
  const hour = now.getHours();
  const minute = now.getMinutes();
  const isLateHour = (hour === 22 && minute >= 30) || hour >= 23 || hour < 4;
  if (isSimLateNight || (isLateHour && activeScenarioId !== 'before-bed')) {
    const c = dyn.lateNight();
    const ce = enDyn.lateNight();
    alerts.push({
      id: 'smart-late-night',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'moon-outline',
      isCritical: true,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'late-night',
    });
  }

  // 6. Stale saved parking spot (older than 8 hours)
  const isSimParking = simulatedKind === 'stale-parking';
  let staleParkingTriggered = isSimParking;
  if (!isSimParking && lastParkedLocation?.capturedAt) {
    const parkedMs = new Date(lastParkedLocation.capturedAt).getTime();
    if (Number.isFinite(parkedMs) && now.getTime() - parkedMs >= 8 * 3_600_000) {
      staleParkingTriggered = true;
    }
  }
  if (staleParkingTriggered) {
    const ageLoc = lastParkedLocation
      ? formatParkingAgeLabel(lastParkedLocation.capturedAt, now, language)
      : dyn.parkingAge.yesterday('19:40');
    const ageEn = lastParkedLocation
      ? formatParkingAgeLabel(lastParkedLocation.capturedAt, now, 'en')
      : enDyn.parkingAge.yesterday('19:40');
    const c = dyn.staleParking(ageLoc);
    const ce = enDyn.staleParking(ageEn);
    alerts.push({
      id: 'smart-stale-parking',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'car-outline',
      isCritical: false,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'stale-parking',
    });
  }

  // 7. Tomorrow morning harsh rain / freeze prep (after 18:00)
  const isSimTomorrowRain = simulatedKind === 'tomorrow-rain';
  const tomorrowPrecip = forecast?.tomorrowPrecipProbabilityMax ?? 0;
  const tomorrowMin = forecast?.tomorrowMinC;
  const harshTomorrow =
    now.getHours() >= 18 &&
    (tomorrowPrecip >= 55 || (typeof tomorrowMin === 'number' && tomorrowMin <= 3));
  if (isSimTomorrowRain || harshTomorrow) {
    const pct = isSimTomorrowRain ? 80 : Math.round(tomorrowPrecip);
    const rainFocus = isSimTomorrowRain || tomorrowPrecip >= 55;
    const minStr = formatTemperature(tomorrowMin ?? 2, tempUnit);
    const c = dyn.tomorrowWeather(pct, rainFocus, minStr);
    const ce = enDyn.tomorrowWeather(pct, rainFocus, minStr);
    alerts.push({
      id: 'smart-tomorrow-rain',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: rainFocus ? 'rainy-outline' : 'snow-outline',
      isCritical: false,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'tomorrow-rain',
    });
  }

  return alerts.filter((item) => !dismissedIds.includes(item.id));
}

/**
 * Prioritizes dynamic live alerts (critical first, preserving weather/smart order)
 * and splits them into the top `maxVisible` shown directly on Home plus overflow items
 * tucked behind a 1-tap "+N canlı uyarı daha" chip so core items stay immediately reachable.
 */
export function partitionDynamicAlerts(
  weatherItems: ChecklistItem[],
  smartAlertItems: ChecklistItem[],
  maxVisible = 2
): { visible: ChecklistItem[]; overflow: ChecklistItem[] } {
  const combined = [...weatherItems, ...smartAlertItems];
  if (combined.length <= maxVisible) {
    return { visible: combined, overflow: [] };
  }
  const criticalFirst = [
    ...combined.filter((it) => it.isCritical),
    ...combined.filter((it) => !it.isCritical),
  ];
  return {
    visible: criticalFirst.slice(0, maxVisible),
    overflow: criticalFirst.slice(maxVisible),
  };
}
