import type { Language, TemperatureUnit } from '../types/models';

export interface LanguageMeta {
  code: Language;
  flag: string;
  nativeName: string;
  shortCode: string;
  localeTag: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  { code: 'tr', flag: '🇹🇷', nativeName: 'Türkçe', shortCode: 'TR', localeTag: 'tr-TR' },
  { code: 'en', flag: '🇬🇧', nativeName: 'English', shortCode: 'EN', localeTag: 'en-US' },
  { code: 'de', flag: '🇩🇪', nativeName: 'Deutsch', shortCode: 'DE', localeTag: 'de-DE' },
  { code: 'ja', flag: '🇯🇵', nativeName: '日本語', shortCode: 'JA', localeTag: 'ja-JP' },
  { code: 'es', flag: '🇪🇸', nativeName: 'Español', shortCode: 'ES', localeTag: 'es-ES' },
  { code: 'fr', flag: '🇫🇷', nativeName: 'Français', shortCode: 'FR', localeTag: 'fr-FR' },
  { code: 'ko', flag: '🇰🇷', nativeName: '한국어', shortCode: 'KO', localeTag: 'ko-KR' },
  { code: 'pt', flag: '🇧🇷', nativeName: 'Português', shortCode: 'PT', localeTag: 'pt-BR' },
  { code: 'it', flag: '🇮🇹', nativeName: 'Italiano', shortCode: 'IT', localeTag: 'it-IT' },
];

const LANG_META_MAP: Record<Language, LanguageMeta> = SUPPORTED_LANGUAGES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<Language, LanguageMeta>
);

const SUPPORTED_SET = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));

export function isSupportedLanguage(code: unknown): code is Language {
  return typeof code === 'string' && SUPPORTED_SET.has(code);
}

export function getLanguageMeta(lang: Language): LanguageMeta {
  return LANG_META_MAP[lang] ?? LANG_META_MAP.en;
}

export function getLocaleTag(lang: Language): string {
  return getLanguageMeta(lang).localeTag;
}

/** Uppercase helper respecting Turkish dotted/dotless İ/I rules and all other locales. */
export function toLocaleUpper(text: string, lang: Language): string {
  return text.toLocaleUpperCase(getLocaleTag(lang));
}

export function detectSupportedLanguage(languageCode?: string | null): Language {
  if (!languageCode) return 'tr';
  const base = languageCode.toLowerCase().split(/[-_]/)[0];
  if (isSupportedLanguage(base)) return base;
  return 'en';
}

const FAHRENHEIT_REGIONS = new Set(['US', 'BS', 'BZ', 'KY', 'PW', 'FM', 'MH', 'LR']);

export function detectDefaultTemperatureUnit(regionCode?: string | null): TemperatureUnit {
  if (regionCode && FAHRENHEIT_REGIONS.has(regionCode.toUpperCase())) {
    return 'F';
  }
  return 'C';
}

export function convertTempFromC(tempC: number, unit: TemperatureUnit = 'C'): number {
  if (unit === 'F') {
    return Math.round((tempC * 9) / 5 + 32);
  }
  return Math.round(tempC);
}

export function convertTempDeltaFromC(
  deltaC: number,
  unit: TemperatureUnit = 'C'
): number {
  if (unit === 'F') {
    return Math.round((deltaC * 9) / 5);
  }
  return Math.round(deltaC);
}

export function formatTemperature(
  tempC: number,
  unit: TemperatureUnit = 'C'
): string {
  return `${convertTempFromC(tempC, unit)}°${unit}`;
}

export function formatTemperatureDelta(
  deltaC: number,
  unit: TemperatureUnit = 'C'
): string {
  return `${convertTempDeltaFromC(deltaC, unit)}°${unit}`;
}

export function formatWindSpeed(
  kmh: number,
  unit: TemperatureUnit = 'C',
  lang: Language = 'en'
): string {
  if (unit === 'F') {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  const suffix = lang === 'tr' ? 'km/s' : 'km/h';
  return `${Math.round(kmh)} ${suffix}`;
}
