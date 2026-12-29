import type {
  ChecklistItem,
  Language,
  OptionalCatalogItem,
  Scenario,
} from '../types/models';
import type { NotificationSoundPreset } from '../domain/soundCatalog.ts';
import type { LocalePack } from './localeCatalogTypes.ts';
import { EN_LOCALE_PACK, TR_LOCALE_PACK } from './locales/baseTrEn.ts';
import { DE_LOCALE_PACK } from './locales/de.ts';
import { ES_LOCALE_PACK } from './locales/es.ts';
import { FR_LOCALE_PACK } from './locales/fr.ts';
import { IT_LOCALE_PACK } from './locales/it.ts';
import { JA_LOCALE_PACK } from './locales/ja.ts';
import { KO_LOCALE_PACK } from './locales/ko.ts';
import { PT_LOCALE_PACK } from './locales/pt.ts';
import type { Translations } from './translations.ts';

const LOCALE_PACKS: Record<Language, LocalePack> = {
  tr: TR_LOCALE_PACK,
  en: EN_LOCALE_PACK,
  de: DE_LOCALE_PACK,
  ja: JA_LOCALE_PACK,
  es: ES_LOCALE_PACK,
  fr: FR_LOCALE_PACK,
  ko: KO_LOCALE_PACK,
  pt: PT_LOCALE_PACK,
  it: IT_LOCALE_PACK,
};

export function getLocalePack(lang: Language): LocalePack {
  return LOCALE_PACKS[lang] ?? EN_LOCALE_PACK;
}

export function getTranslations(lang: Language): Translations {
  return getLocalePack(lang).ui;
}

export const TRANSLATIONS: Record<Language, Translations> = new Proxy(
  {} as Record<Language, Translations>,
  {
    get(_target, prop) {
      if (typeof prop === 'string') {
        return getLocalePack(prop as Language).ui;
      }
      return EN_LOCALE_PACK.ui;
    },
  }
);

/**
 * Returns false if an item is culturally irrelevant/mismatched for `lang`
 * (e.g. shoes-off sock checks in shoes-on cultures, or Bayram cash envelopes in non-Bayram locales).
 */
export function isItemRelevantForLanguage(
  itemId: string,
  lang: Language
): boolean {
  const hidden = getLocalePack(lang).hiddenItemIds;
  return !hidden.includes(itemId);
}

// Saved sessions keep the alert ID and localized copy, but omit the runtime flags.
function isSavedAlert(id: string | undefined) {
  return id?.startsWith('weather-') || id?.startsWith('smart-');
}

/**
 * Resolves the localized title for any built-in, optional, dynamic, or user-created item.
 * - Dynamic items (`isWeatherSuggestion` / `isSmartAlert`) already carry localized runtime text.
 * - Built-in/optional IDs look up the active `LocalePack` first!
 * - Custom user-created items fall back cleanly to their own stored `title`.
 */
export function resolveLocalizedItemTitle(
  item: Pick<
    ChecklistItem | OptionalCatalogItem,
    'id' | 'title' | 'titleEn'
  > & {
    isWeatherSuggestion?: boolean;
    isSmartAlert?: boolean;
    isUserEdited?: boolean;
  },
  lang: Language
): string {
  if (item.isUserEdited) {
    return item.title;
  }
  if (item.isWeatherSuggestion || item.isSmartAlert || isSavedAlert(item.id)) {
    return lang === 'en' && item.titleEn ? item.titleEn : item.title;
  }
  const entry = getLocalePack(lang).items[item.id];
  if (entry?.title) return entry.title;
  if (lang === 'tr') return item.title;
  return item.titleEn || item.title;
}

export function resolveLocalizedItemSubtitle(
  item: Pick<
    ChecklistItem | OptionalCatalogItem,
    'id' | 'subtitle' | 'subtitleEn'
  > & {
    isWeatherSuggestion?: boolean;
    isSmartAlert?: boolean;
    isUserEdited?: boolean;
  },
  lang: Language
): string {
  if (item.isUserEdited) {
    return item.subtitle;
  }
  if (item.isWeatherSuggestion || item.isSmartAlert) {
    return lang === 'en' && item.subtitleEn ? item.subtitleEn : item.subtitle;
  }
  const entry = getLocalePack(lang).items[item.id];
  if (entry?.subtitle) return entry.subtitle;
  if (lang === 'tr') return item.subtitle;
  return item.subtitleEn || item.subtitle;
}

export function resolveLocalizedPastLabel(
  item: {
    id?: string;
    itemId?: string;
    pastLabel: string;
    pastLabelEn?: string;
    isWeatherSuggestion?: boolean;
    isSmartAlert?: boolean;
    isUserEdited?: boolean;
  },
  lang: Language
): string {
  if (item.isUserEdited) {
    return item.pastLabel;
  }
  const lookupId = item.itemId ?? item.id;
  if (item.isWeatherSuggestion || item.isSmartAlert || isSavedAlert(lookupId)) {
    return lang === 'en' && item.pastLabelEn ? item.pastLabelEn : item.pastLabel;
  }
  if (lookupId) {
    const entry = getLocalePack(lang).items[lookupId];
    if (entry?.pastLabel) return entry.pastLabel;
  }
  if (lang === 'tr') return item.pastLabel;
  return item.pastLabelEn || item.pastLabel;
}

export function resolveLocalizedScenarioName(
  scenario: Pick<Scenario, 'id' | 'name' | 'nameEn'>,
  lang: Language
): string {
  const localized = getLocalePack(lang).scenarios[scenario.id];
  if (localized) return localized;
  if (lang === 'tr') return scenario.name;
  return scenario.nameEn || scenario.name;
}

export function resolveLocalizedSoundLabels(
  preset: NotificationSoundPreset,
  lang: Language
): { label: string; shortLabel: string; desc: string } {
  const entry = getLocalePack(lang).sounds[preset.id];
  if (entry) return entry;
  return lang === 'tr'
    ? { label: preset.labelTr, shortLabel: preset.shortLabelTr, desc: preset.descTr }
    : { label: preset.labelEn, shortLabel: preset.shortLabelEn, desc: preset.descEn };
}
