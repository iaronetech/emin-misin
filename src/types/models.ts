export type Language = 'tr' | 'en';
export type ThemeMode = 'light' | 'dark' | 'system';
export type NotificationTone = 'calm' | 'friendly' | 'troll';
export type NotificationSoundId =
  | 'door-lock'
  | 'cat-meow'
  | 'keys-jingle'
  | 'door-knock'
  | 'rain-drop'
  | 'soft-chime'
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
  | 'heart-outline';

export type OptionalCategory = 'self-care' | 'pets-plants' | 'home-care' | 'bag-prep' | 'custom';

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
}

export type WeatherSuggestionKind = 'rain' | 'cold-evening' | 'wind' | 'sun';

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
  isSimulated?: boolean;
  /** True when no real position was available and the Istanbul default was used. */
  isFallbackLocation?: boolean;
  simulationKind?: WeatherSuggestionKind | null;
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
}

export interface CheckEvent {
  id: string;
  itemId: string;
  title: string;
  titleEn?: string;
  pastLabel: string;
  pastLabelEn?: string;
  icon: ItemIconName;
  isCritical: boolean;
  checkedAt: string; // ISO timestamp
  photoUri?: string;
}

export interface MissedCheck {
  itemId: string;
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
  lastEvent?: {
    type: 'enter' | 'exit';
    at: string;
    outcome: 'reminded' | 'reassured' | 'reset';
  };
}

export interface UserPreferences {
  language: Language;
  languageManuallySet: boolean;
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
  widget: WidgetConfigState;
  trollReminders: TrollReminderConfig;
  customOptionalItems: OptionalCatalogItem[];
}

export interface PeaceStats {
  totalDepartures: number;
  totalChecks: number;
  photoProofsCount: number;
  currentStreakDays: number;
  todayDepartures: number;
}
