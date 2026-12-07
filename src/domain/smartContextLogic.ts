import type {
  ChecklistItem,
  Language,
  SavedLocationProof,
  SmartAlertKind,
  WeatherForecastSnapshot,
} from '../types/models';

export interface SmartContextInput {
  now: Date;
  batteryPercent: number | null;
  isCharging: boolean;
  forecast: WeatherForecastSnapshot | null;
  activeScenarioId: string;
  lastParkedLocation: SavedLocationProof | null;
  dismissedIds?: string[];
  simulatedKind?: SmartAlertKind | null;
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
  const parkedMs = new Date(parkedAtIso).getTime();
  if (!Number.isFinite(parkedMs)) {
    return lang === 'en' ? 'earlier' : 'daha önce';
  }
  const diffHours = Math.max(1, Math.round((now.getTime() - parkedMs) / 3_600_000));
  const parkedDate = new Date(parkedMs);
  const hh = String(parkedDate.getHours()).padStart(2, '0');
  const mm = String(parkedDate.getMinutes()).padStart(2, '0');
  if (parkedDate.toDateString() !== now.toDateString()) {
    return lang === 'en' ? `yesterday ${hh}:${mm}` : `dün ${hh}:${mm}`;
  }
  return lang === 'en' ? `${diffHours}h ago (${hh}:${mm})` : `${diffHours} sa önce (${hh}:${mm})`;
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
  } = input;

  const alerts: ChecklistItem[] = [];

  // 1. Live low battery (<= 45% and not plugged in)
  const isSimBattery = simulatedKind === 'battery-low';
  if (
    isSimBattery ||
    (batteryPercent !== null && batteryPercent <= 45 && !isCharging)
  ) {
    const pct = isSimBattery ? 28 : Math.round(batteryPercent ?? 28);
    alerts.push({
      id: 'smart-battery-low',
      title: `Telefonun %${pct} şarjda — powerbank veya kablo aldın mı?`,
      titleEn: `Phone at ${pct}% battery — grabbed a powerbank or cable?`,
      subtitle: `Canlı pil %${pct}`,
      subtitleEn: `Live battery ${pct}%`,
      pastLabel: 'Powerbank / şarj kablosu alındı',
      pastLabelEn: 'Powerbank / cable packed',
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
    alerts.push({
      id: 'smart-sunset-approaching',
      title: `Hava ${sunsetLabel}’te kararıyor — anahtarın, ışığın ve dönüş planın tamam mı?`,
      titleEn: `Sunset at ${sunsetLabel} — keys, lights & return plan ready?`,
      subtitle: `Gün batımı ${sunsetLabel}`,
      subtitleEn: `Sunset ${sunsetLabel}`,
      pastLabel: 'Akşam / gün batımı hazırlığı tamam',
      pastLabelEn: 'Sunset prep checked',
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
    alerts.push({
      id: 'smart-sunday-evening',
      title: 'Yarın Pazartesi — sabah alarmın, kıyafetin ve çantan hazır mı?',
      titleEn: 'Monday tomorrow — alarm, outfit & bag all ready?',
      subtitle: 'Pazar akşamı kalkanı',
      subtitleEn: 'Sunday evening shield',
      pastLabel: 'Pazartesi hazırlığı tamam',
      pastLabelEn: 'Monday prep ready',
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
    alerts.push({
      id: 'smart-month-end-bills',
      title: 'Ay sonu geldi — son günü yaklaşan fatura / kira var mı?',
      titleEn: 'Month-end check — any bill or rent due soon?',
      subtitle: 'Ay sonu ödeme radarı',
      subtitleEn: 'Month-end bill radar',
      pastLabel: 'Ay sonu ödemeleri kontrol edildi',
      pastLabelEn: 'Month-end bills checked',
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
    alerts.push({
      id: 'smart-late-night',
      title: 'Saat geç oldu — kapı, ocak ve alarm tamam mı?',
      titleEn: 'Getting late — door, stove & alarm all set?',
      subtitle: 'Gece güvenlik özeti',
      subtitleEn: 'Late-night safety sweep',
      pastLabel: 'Gece güvenlik kontrolü tamam',
      pastLabelEn: 'Late-night sweep done',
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
    const ageTr = lastParkedLocation
      ? formatParkingAgeLabel(lastParkedLocation.capturedAt, now, 'tr')
      : 'dün 19:40';
    const ageEn = lastParkedLocation
      ? formatParkingAgeLabel(lastParkedLocation.capturedAt, now, 'en')
      : 'yesterday 19:40';
    alerts.push({
      id: 'smart-stale-parking',
      title: `Arabayı ${ageTr} park etmiştin — hâlâ orada mı?`,
      titleEn: `You parked ${ageEn} — car still at that spot?`,
      subtitle: 'Kayıtlı park konumu',
      subtitleEn: 'Saved parking memory',
      pastLabel: 'Park konumu doğrulandı',
      pastLabelEn: 'Parking spot confirmed',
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
    alerts.push({
      id: 'smart-tomorrow-rain',
      title: rainFocus
        ? `Yarın sabah %${pct} yağış var — şemsiye ve botu şimdiden kapı önüne koy!`
        : `Yarın sabah ${tomorrowMin}°C — kalın mont ve eldiveni şimdiden hazırla!`,
      titleEn: rainFocus
        ? `${pct}% rain tomorrow morning — set umbrella & boots by the door!`
        : `${tomorrowMin}°C tomorrow morning — lay out warm coat & gloves tonight!`,
      subtitle: rainFocus ? `Yarın %${pct} yağış` : `Yarın sabah ${tomorrowMin}°C`,
      subtitleEn: rainFocus ? `${pct}% rain tomorrow` : `${tomorrowMin}°C tomorrow`,
      pastLabel: 'Yarınki hava hazırlığı tamam',
      pastLabelEn: 'Tomorrow’s weather gear ready',
      icon: rainFocus ? 'rainy-outline' : 'snow-outline',
      isCritical: false,
      enabled: true,
      isSmartAlert: true,
      smartAlertKind: 'tomorrow-rain',
    });
  }

  return alerts.filter((item) => !dismissedIds.includes(item.id));
}
