import type {
  NotificationSoundId,
  NotificationTone,
} from '../types/models';
import type { Translations } from './translations';

export type TrollContextKey = 'rain' | 'cold-evening' | 'wind' | 'sun' | 'inactive';

export interface LocalizedItemEntry {
  title: string;
  subtitle: string;
  pastLabel: string;
  jokes: readonly string[];
}

export interface LocalizedSoundEntry {
  label: string;
  shortLabel: string;
  desc: string;
}

export interface DynamicCopyTriplet {
  title: string;
  subtitle: string;
  pastLabel: string;
}

export interface LocaleDynamicCopy {
  rainUmbrella: (pct: number) => DynamicCopyTriplet;
  rainLaundry: (pct: number) => DynamicCopyTriplet;
  stormPlugs: () => DynamicCopyTriplet;
  freezeAlert: (tempStr: string, isSnow: boolean) => DynamicCopyTriplet;
  tempSwing: (
    deltaStr: string,
    maxStr: string,
    minStr: string
  ) => DynamicCopyTriplet;
  coldJacket: (minStr: string) => DynamicCopyTriplet;
  strongWind: (windStr: string) => DynamicCopyTriplet;
  strongSun: (maxStr: string) => DynamicCopyTriplet;
  heatCar: (maxStr: string, uv: number) => DynamicCopyTriplet;
  pollenAlert: (aqi?: number) => DynamicCopyTriplet;
  batteryLow: (pct: number) => DynamicCopyTriplet;
  sunsetApproaching: (hhmm: string) => DynamicCopyTriplet;
  sundayEvening: () => DynamicCopyTriplet;
  monthEndBills: () => DynamicCopyTriplet;
  lateNight: () => DynamicCopyTriplet;
  staleParking: (ageLabel: string) => DynamicCopyTriplet;
  tomorrowWeather: (
    pct: number,
    rainFocus: boolean,
    minStr: string
  ) => DynamicCopyTriplet;
  weatherCodes: {
    storm: string;
    snow: string;
    rain: string;
    clear: string;
    partlyCloudy: string;
    foggy: string;
    mild: string;
  };
  compactHints: {
    calm: (tempStr: string) => string;
    rain: (pct: number) => string;
    cold: (tempStr: string) => string;
    wind: (windStr: string) => string;
    sun: (tempStr: string) => string;
    storm: string;
    freeze: (tempStr: string) => string;
    tempSwing: (deltaStr: string) => string;
    pollen: string;
  };
  quickMessages: (
    greet: string
  ) => Array<{ id: string; label: string; text: string }>;
  medReminderBadge: {
    hourly: (hours: number) => string;
    off: string;
  };
  medReminderCopy: (note: string) => Array<{ title: string; body: string }>;
  geofenceCopy: (
    tone: NotificationTone,
    checked: boolean,
    time: string | null,
    checkedCount: number,
    totalCount: number
  ) => { title: string; body: string };
  worryReport: {
    ranks: { rookie: string; cautious: string; master: string; zen: string };
    subtitleZero: string;
    subtitleActive: (count: number) => string;
    highlightPhoto: (title: string, count: number) => string;
    highlightParking: (count: number) => string;
    highlightStreak: (days: number) => string;
    highlightDefault: string;
  };
  parkingAge: {
    earlier: string;
    yesterday: (hhmm: string) => string;
    hoursAgo: (h: number, hhmm: string) => string;
  };
  misc: {
    allDoneLabel: string;
    rushBanner: (count: number) => string;
    showAll: string;
    countdownDone: string;
    countdownLeft: string;
    setTimer: string;
    setHourlyReminder: string;
    sendQuickText: string;
    openMap: string;
    savingParkingGps: string;
    locationDeniedRetry: string;
    locationErrorRetry: string;
    customDefaultSubtitle: string;
    customOptionalSubtitle: string;
    radarActive: (radius: number) => string;
    radarOff: string;
    homeRadarEyebrow: string;
    photoProofEyebrow: string;
    photosSaved: (count: number) => string;
    temperatureUnitLabel: string;
    worryReportTitle: string;
    worryReportChecked: string;
    worryReportPhotos: string;
    worryReportParking: string;
  };
}

export interface LocalePack {
  ui: Translations;
  scenarios: Record<string, string>;
  items: Record<string, LocalizedItemEntry>;
  /** Culturally irrelevant/mismatched item IDs automatically omitted for this language. */
  hiddenItemIds: readonly string[];
  weatherJokes: Record<'rain' | 'cold-evening' | 'wind' | 'sun', string[]>;
  customFallbacks: string[];
  routineJokes: string[];
  peaceQuips: (time: string, count: number) => string[];
  trollPools: Record<TrollContextKey, Array<{ title: string; body: string }>>;
  sounds: Record<NotificationSoundId, LocalizedSoundEntry>;
  dynamic: LocaleDynamicCopy;
}
