import type { RewardPack } from '../domain/rewardPacks';

export type Language = 'tr' | 'en' | 'de' | 'ja' | 'es' | 'fr' | 'ko' | 'pt' | 'it';
export type TemperatureUnit = 'C' | 'F';
export type ThemeMode = 'light' | 'dark' | 'system';
export type NotificationTone = 'calm' | 'friendly' | 'troll';
export type NotificationSoundId =
  | 'door-lock'
  | 'stove-fire'
  | 'cold-wind'
  | 'car-beep'
  | 'pill-shake'
  | 'power-switch'
  | 'timer-ding'
  | 'cat-meow'
  | 'dog-bark'
  | 'keys-jingle'
  | 'door-knock'
  | 'rain-drop'
  | 'card-beep'
  | 'zipper-zip'
  | 'perfume-spritz'
  | 'message-pop'
  | 'cabin-chime'
  | 'earbud-connect'
  | 'paper-stamp'
  | 'bike-bell'
  | 'coffee-pour'
  | 'sparkle-shing'
  | 'soft-chime'
  | RewardPack
  | 'silent';
export type PhotoRetentionDays = 7 | 30 | 0; // 0 = never auto-delete

export type ItemIconName =
  | 'lock-closed-outline'
  | 'snow-outline'
  | 'flame-outline'
  | 'key-outline'
  | 'wallet-outline'
  | 'phone-portrait-outline'
  | 'flash-outline'
  | 'water-outline'
  | 'home-outline'
  | 'briefcase-outline'
  | 'airplane-outline'
  | 'moon-outline'
  | 'laptop-outline'
  | 'headset-outline'
  | 'card-outline'
  | 'medkit-outline'
  | 'umbrella-outline'
  | 'paw-outline'
  | 'shield-checkmark-outline'
  | 'checkmark-circle-outline'
  | 'rainy-outline'
  | 'partly-sunny-outline'
  | 'sunny-outline'
  | 'thermometer-outline'
  | 'cloudy-outline'
  | 'glasses-outline'
  | 'flower-outline'
  | 'cafe-outline'
  | 'battery-charging-outline'
  | 'bag-handle-outline'
  | 'trash-outline'
  | 'sparkles-outline'
  | 'heart-outline'
  | 'bulb-outline'
  | 'car-outline'
  | 'bus-outline'
  | 'cube-outline'
  | 'restaurant-outline'
  | 'watch-outline'
  | 'eye-outline'
  | 'alarm-outline'
  | 'fitness-outline'
  | 'happy-outline'
  | 'videocam-outline'
  | 'shirt-outline'
  | 'location-outline'
  | 'bicycle-outline'
  | 'cash-outline'
  | 'chatbubble-ellipses-outline'
  | 'mail-outline'
  | 'leaf-outline'
  | 'timer-outline'
  | 'compass-outline';

export interface ItemCountdownTimer {
  itemId: string;
  label: string;
  durationMinutes: number;
  endsAt: string; // ISO timestamp
}

export interface QuickContactConfig {
  name: string;
  phone: string;
}

export interface SavedLocationProof {
  latitude: number;
  longitude: number;
  label?: string;
  capturedAt: string; // ISO timestamp
  accuracyMeters?: number;
}

export type ItemReminderMode = 'interval' | 'daily';

export interface ItemReminderConfig {
  itemId: string;
  enabled: boolean;
  mode: ItemReminderMode;
  /** Repeating hourly interval (e.g. 1, 2, 3, 4, 6, 8, 12 hours). */
  intervalHours: number;
  /** Start of the current interval, retained across unrelated schedule changes. */
  intervalStartedAt?: string;
  /** Daily scheduled times in "HH:MM" 24h format (e.g. ["09:00", "21:00"]). */
  dailyTimes: string[];
  /** Optional custom medication/vitamin label (e.g. "Vitamin D"). */
  note?: string;
}

export type OptionalCategory =
  | 'home-safety'
  | 'home-care'
  | 'bag-prep'
  | 'self-care'
  | 'personal-prep'
  | 'transport'
  | 'special-events'
  | 'social-etiquette'
  | 'travel-outdoors'
  | 'pets-plants'
  | 'night'
  | 'sport-family'
  | 'custom';

export interface OptionalCatalogItem {
  id: string;
  category: OptionalCategory;
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  pastLabel: string;
  pastLabelEn?: string;
  icon: ItemIconName;
  isCritical: boolean;
  isCustom?: boolean;
  capturesLocation?: boolean;
  supportsReminder?: boolean;
  supportsCountdown?: boolean;
  supportsQuickMessage?: boolean;
  /** True after the user manually edits the item's title/subtitle/pastLabel. */
  isUserEdited?: boolean;
}

export type WeatherSuggestionKind =
  | 'rain'
  | 'cold-evening'
  | 'wind'
  | 'sun'
  | 'temp-swing'
  | 'freeze'
  | 'storm'
  | 'pollen';

export type SmartAlertKind =
  | 'battery-low'
  | 'sunset-approaching'
  | 'sunday-evening'
  | 'month-end-bills'
  | 'late-night'
  | 'stale-parking'
  | 'tomorrow-rain';

export interface ChecklistItem {
  id: string;
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  pastLabel: string;
  pastLabelEn?: string;
  icon: ItemIconName;
  isCritical: boolean;
  enabled: boolean;
  isWeatherSuggestion?: boolean;
  weatherKind?: WeatherSuggestionKind;
  isSmartAlert?: boolean;
  smartAlertKind?: SmartAlertKind;
  capturesLocation?: boolean;
  supportsReminder?: boolean;
  supportsCountdown?: boolean;
  supportsQuickMessage?: boolean;
  /** True after the user manually edits the item's title/subtitle/pastLabel. */
  isUserEdited?: boolean;
}

export interface WeatherForecastSnapshot {
  fetchedAt: string; // ISO timestamp
  latitude: number;
  longitude: number;
  locationLabel: string;
  currentTempC: number;
  todayMaxC: number;
  eveningMinC: number;
  precipProbabilityMax: number; // 0..100
  windSpeedMaxKmh: number;
  uvIndexMax: number;
  weatherCode: number;
  sunsetIso?: string;
  tomorrowPrecipProbabilityMax?: number;
  tomorrowMinC?: number;
  pollenLevel?: 'low' | 'moderate' | 'high';
  airQualityIndex?: number;
  isSimulated?: boolean;
  /** True when no real position was available and the Istanbul default was used. */
  isFallbackLocation?: boolean;
  simulationKind?: WeatherSuggestionKind | null;
}

export interface SmartAlertsConfig {
  enabled: boolean;
  dismissedDateKey: string | null;
  dismissedItemIds: string[];
}

export interface WeatherConfig {
  enabled: boolean;
  snapshot: WeatherForecastSnapshot | null;
  dismissedDateKey: string | null;
  dismissedItemIds: string[];
}

export interface WidgetConfigState {
  enabled: boolean;
  showWeatherHint: boolean;
  lastSyncedAt: string | null;
}

export interface TrollReminderConfig {
  enabled: boolean;
  triggerHour: number; // default 11
  triggerMinute: number; // default 30
  lastScheduledFor: string | null; // ISO date
}

export interface WidgetSnapshotPayload {
  status: 'checked' | 'in_progress' | 'pending';
  appName: string;
  scenarioName: string;
  checkedCount: number;
  totalCount: number;
  completedTime: string | null; // "08:42"
  headline: string;
  subline: string;
  lockScreenCompact: string; // "✓ 08:42 • 6/6"
  lockScreenDetail: string; // "08:42'de 6/6 kontrol edildi"
  weatherHint: string | null;
  updatedAt: string;
  language: Language;
  darkTheme: boolean;
}

export interface Scenario {
  id: string;
  name: string;
  nameEn?: string;
  icon: ItemIconName;
  isBuiltIn?: boolean;
  items: ChecklistItem[];
}

export interface ActiveCheckEntry {
  itemId: string;
  checkedAt: string; // ISO timestamp
  photoUri?: string;
  location?: SavedLocationProof;
  locationStatus?: 'capturing' | 'saved' | 'denied' | 'error';
}

export interface CheckEvent {
  id: string;
  itemId: string;
  isUserEdited?: boolean;
  title: string;
  titleEn?: string;
  pastLabel: string;
  pastLabelEn?: string;
  icon: ItemIconName;
  isCritical: boolean;
  checkedAt: string; // ISO timestamp
  photoUri?: string;
  location?: SavedLocationProof;
}

export interface MissedCheck {
  itemId: string;
  isUserEdited?: boolean;
  title: string;
  titleEn?: string;
  isCritical: boolean;
}

export interface CheckSession {
  id: string;
  scenarioId: string;
  scenarioName: string;
  scenarioNameEn?: string;
  completedAt: string; // ISO timestamp
  events: CheckEvent[];
  /** Items left unchecked when saved. Undefined on records from older versions (unknown). */
  missed?: MissedCheck[];
}

export interface RoutineReminder {
  id: string;
  label: string;
  hour: number; // 0-23
  minute: number; // 0-59
  weekdays: number[]; // 1=Mon ... 7=Sun
  scenarioId: string;
  enabled: boolean;
  notificationIds?: string[];
}

export interface HomeLocationConfig {
  enabled: boolean;
  latitude: number | null;
  longitude: number | null;
  radiusMeters: number; // default 120
  label: string;
  /** A later exit must never make an earlier departure valid again. */
  lastEnteredAt?: string;
  /** Local queue identity. Replaced when restoring a backup on this device. */
  radarGeneration?: string;
  lastEvent?: {
    /** Local Android region that observed this transition. */
    regionId?: string;
    type: 'enter' | 'exit';
    at: string;
    outcome: 'reminded' | 'reassured' | 'reset';
  };
}

export interface UserPreferences {
  /** Optional on older installs. Unlocks stay on the device. */
  unlockedPacks?: RewardPack[];
  /** Completed rewards for packs that are still locked on this device. */
  rewardProgress?: Partial<Record<RewardPack, number>>;
  themePack?: RewardPack;
  language: Language;
  languageManuallySet: boolean;
  temperatureUnit?: TemperatureUnit;
  themeMode: ThemeMode;
  notificationTone: NotificationTone;
  notificationSound: NotificationSoundId;
  itemCheckSoundsEnabled: boolean;
  photoRetentionDays: PhotoRetentionDays;
  userName: string;
  onboardingCompleted: boolean;
}

export interface ActiveDepartureState {
  scenarioId: string;
  entries: Record<string, ActiveCheckEntry>;
  completedSessionId: string | null;
  completedAt: string | null;
  lastActiveDate: string; // YYYY-MM-DD local date
}

export interface AppPersistedState {
  version: number;
  preferences: UserPreferences;
  scenarios: Scenario[];
  active: ActiveDepartureState;
  sessions: CheckSession[];
  routines: RoutineReminder[];
  homeLocation: HomeLocationConfig;
  weather: WeatherConfig;
  smartAlerts?: SmartAlertsConfig;
  widget: WidgetConfigState;
  trollReminders: TrollReminderConfig;
  customOptionalItems: OptionalCatalogItem[];
  lastParkedLocation?: SavedLocationProof | null;
  itemReminders?: Record<string, ItemReminderConfig>;
  itemCountdowns?: Record<string, ItemCountdownTimer>;
  quickContact?: QuickContactConfig;
  criticalOverrides?: Record<string, boolean>;
}

export interface PeaceStats {
  totalDepartures: number;
  partialDepartures: number;
  totalChecks: number;
  photoProofsCount: number;
  currentStreakDays: number;
  todayDepartures: number;
}
