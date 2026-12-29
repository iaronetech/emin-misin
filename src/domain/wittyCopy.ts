import type { ChecklistItem, Language } from '../types/models';
import { getLocalePack } from '../i18n/localeRegistry.ts';

import { CUSTOM_FALLBACK_POOL, ITEM_JOKE_POOLS } from './wittyJokePools.ts';

/**
 * Simple deterministic string hash so different items on the same screen
 * always land on distinct offsets in any shared pool.
 */
function hashItemId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Returns a fresh, rotating witty subtitle for any checklist item.
 * - Built-in & optional items draw from their own dedicated locale joke pools.
 * - Weather & smart suggestions keep their crisp forecast stat prefix
 *   followed by a rotating localized joke.
 * - Custom items fall back to a rotating witty pool (unless user typed a custom subtitle).
 */
export function getWittyItemSubtitle(
  item: Pick<
    ChecklistItem,
    | 'id'
    | 'subtitle'
    | 'subtitleEn'
    | 'isWeatherSuggestion'
    | 'weatherKind'
    | 'isSmartAlert'
    | 'isUserEdited'
  >,
  lang: Language,
  humorSeed: number,
  itemBump = 0
): string {
  if (item.isUserEdited && item.subtitle && item.subtitle.trim().length > 0) {
    return item.subtitle;
  }
  const offset = Math.abs(humorSeed + itemBump + hashItemId(item.id));
  const pack = getLocalePack(lang);

  if (item.isWeatherSuggestion || item.isSmartAlert) {
    const dedicatedJokes = pack.items[item.id]?.jokes;
    const weatherKey =
      item.weatherKind === 'rain' ||
      item.weatherKind === 'cold-evening' ||
      item.weatherKind === 'wind' ||
      item.weatherKind === 'sun'
        ? item.weatherKind
        : null;
    const wJokes = weatherKey ? pack.weatherJokes[weatherKey] : undefined;
    const activeJokes = dedicatedJokes ?? wJokes;
    if (activeJokes && activeJokes.length > 0) {
      const joke = activeJokes[offset % activeJokes.length];
      const base =
        lang === 'tr'
          ? item.subtitle
          : lang === 'en'
            ? item.subtitleEn || item.subtitle
            : item.subtitle;
      return base ? `${base} · ${joke}` : joke;
    }
  }

  const localizedJokes = pack.items[item.id]?.jokes;
  if (localizedJokes && localizedJokes.length > 0) {
    return localizedJokes[offset % localizedJokes.length];
  }

  // User-created custom item: if they left subtitle empty, serve a rotating witty line!
  const customSub =
    lang === 'en' && item.subtitleEn ? item.subtitleEn : item.subtitle;
  if (customSub && customSub.trim().length > 0) {
    return customSub;
  }
  const fallback = pack.customFallbacks;
  return fallback[offset % fallback.length];
}

export function getItemJokePoolSize(itemId: string): number {
  const pool = ITEM_JOKE_POOLS[itemId];
  return pool ? pool.tr.length : CUSTOM_FALLBACK_POOL.tr.length;
}

export function pickWittyRoutineBody(lang: Language, seed: number): string {
  const pool = getLocalePack(lang).routineJokes;
  return pool[Math.abs(seed) % pool.length];
}

export function pickWittyPeaceSubtitle(
  lang: Language,
  time: string,
  count: number,
  seed: number
): string {
  const pool = getLocalePack(lang).peaceQuips(time, count);
  return pool[Math.abs(seed) % pool.length];
}

/**
 * Signature object / humor-matched emoji for every built-in, weather,
 * optional catalog, and custom checklist item.
 */
const ITEM_EMOJI_MAP: Record<string, string> = {
  // Daily Departure
  'door-lock': '🔐',
  'ac-off': '❄️',
  'stove-off': '🔥',
  'keys-taken': '🔑',
  'wallet-taken': '💳',
  'phone-taken': '📱',

  // Work / School
  'work-door': '🔐',
  'work-laptop': '💻',
  'work-badge': '🪪',
  'work-headphones': '🎧',

  // Vacation
  'trip-stove-plugs': '🔌',
  'trip-water': '🚰',
  'trip-passport': '🛂',
  'trip-door': '🔐',

  // Night
  'bed-door': '🔐',
  'bed-stove': '🔥',
  'bed-lights': '🌙',

  // Optional Catalog (38 items)
  'opt-brush-teeth': '🪥',
  'opt-drink-water': '💧',
  'opt-medications': '💊',
  'opt-skincare-spf': '🧴',
  'opt-breakfast-snack': '🥐',
  'opt-feed-pets': '🐾',
  'opt-water-plants': '🪴',
  'opt-pet-safety': '🐱',
  'opt-take-trash': '🗑️',
  'opt-unplug-iron': '🔌',
  'opt-windows-balcony': '🪟',
  'opt-appliances-off': '🫧',
  'opt-powerbank-cable': '🔋',
  'opt-headphones': '🎧',
  'opt-glasses-lens': '👓',
  'opt-bottle-tote': '🛍️',
  'opt-package-return': '📦',
  'opt-lunchbox-thermos': '🍱',
  'opt-tissues-wipes': '🧻',
  'opt-watch-earbuds-charge': '⌚',
  'opt-perfume-deo': '✨',
  'opt-mirror-check': '🪞',
  'opt-contacts-drops': '👁️',
  'opt-lights-tv': '💡',
  'opt-heater-combi': '🌡️',
  'opt-fridge-door': '🧊',
  'opt-balcony-laundry': '👕',
  'opt-gas-valve': '🔥',
  'opt-home-alarm': '📹',
  'opt-car-parked-location': '🅿️',
  'opt-transit-card': '🚇',
  'opt-car-keys-docs': '🚗',
  'opt-car-lights-park': '🚘',
  'opt-car-fuel-charge': '⛽',
  'opt-morning-alarm': '⏰',
  'opt-phone-charging': '🔌',
  'opt-gym-bag': '🏋️',
  'opt-pet-walk-kit': '🐕',
  'opt-kids-baby-bag': '🍼',

  // Cross-cultural optional items
  'opt-clean-socks': '🧦',
  'opt-check-in-message': '💬',
  'opt-handkerchief-towel': '🧣',
  'opt-clothes-zipper-lint': '👔',
  'opt-mask-sanitizer': '😷',
  'opt-bag-zippers-closed': '🎒',
  'opt-lucky-charm-accessories': '🧿',
  'opt-morning-prayer-intention': '🤲',
  'opt-kettle-teapot': '🫖',
  'opt-airfryer-toaster': '🍳',
  'opt-recycling-day': '♻️',
  'opt-stosslueften-window': '🌬️',
  'opt-garage-garden-gate': '🏚️',
  'opt-garden-faucet': '🚿',
  'opt-courier-neighbor-code': '🛎️',
  'opt-spare-key-safe': '🗝️',
  'opt-cash-pocket': '💵',
  'opt-mailbox-entry-card': '📬',
  'opt-bike-lock-helmet': '🚲',
  'opt-winter-gloves-reflector': '🧤',
  'opt-mosquito-fan-hat': '👒',
  'opt-rain-boots-socks': '🥾',
  'opt-bag-swap-transfer': '👜',
  'opt-period-essentials': '🌸',
  'opt-hair-tie-comb': '🎀',
  'opt-lipbalm-handcream': '💄',
  'opt-shoe-bandaid-tights': '🩹',
  'opt-hair-styler-unplugged': '💇‍♀️',
  'opt-night-safe-return': '🛡️',

  // 4 new built-in scenarios
  'flt-passport-visa': '🛂',
  'flt-adapter-powerbank': '🔌',
  'flt-currency-cards': '💵',
  'flt-headphones': '🎧',
  'flt-home-lock': '🔐',
  'visit-socks': '🧦',
  'visit-perfume': '✨',
  'visit-gift-keys': '🎁',
  'visit-message': '💬',
  'bike-gear': '🚲',
  'bike-water': '💧',
  'bike-firstaid': '🩹',
  'bike-door': '🔐',
  'beach-towel-swim': '🏖️',
  'beach-spf-hat': '🧴',
  'beach-bug-pouch': '🦟',
  'beach-faucet-door': '🔐',

  // 5 new life & special-day built-in scenarios
  'evt-gift-envelope': '💍',
  'evt-gift-tag': '🎁',
  'evt-ticket-qr': '🎟️',
  'evt-spare-shoes': '👠',
  'evt-stain-kit': '🧷',
  'evt-outfit-ironed': '👗',
  'exm-entry-id': '📄',
  'exm-docs-photo': '🗂️',
  'exm-pens': '✏️',
  'exm-no-metal': '⌚',
  'exm-phone-silent': '🔕',
  'exm-slides-backup': '💻',
  'doc-fasting': '🩸',
  'doc-results-id': '🩺',
  'doc-meds-allergy': '📋',
  'doc-appointment': '🏥',
  'hst-bathroom': '🧻',
  'hst-drinks-tea': '☕',
  'hst-entry-slippers': '🥿',
  'hst-wifi-scent': '🕯️',
  'rdt-hgs-tires': '🛣️',
  'rdt-emergency-kit': '🧰',
  'rdt-car-tech': '🕶️',
  'rdt-offline-maps': '🗺️',
  'rdt-road-snacks': '🥤',

  // 12 new everyday blind-spot & special-occasion optional items
  'opt-candle-incense': '🕯️',
  'opt-wet-laundry': '🧺',
  'opt-counter-food': '🥩',
  'opt-earthquake-kit': '🆘',
  'opt-bills-due': '💸',
  'opt-parking-remote': '🅿️',
  'opt-birthday-anniversary': '🎂',
  'opt-holiday-cash-treats': '🍬',
  'opt-event-gift-envelope': '💍',
  'opt-event-ticket-qr': '🎟️',
  'opt-exam-docs-id': '📄',
  'opt-phone-silent-meeting': '🔕',

  // Dynamic live weather & smart context alerts
  'weather-rain-laundry': '👕',
  'weather-storm-plugs': '⛈️',
  'weather-freeze-alert': '🥶',
  'weather-temp-swing': '🧅',
  'weather-heat-car': '☀️',
  'weather-pollen-alert': '🌾',
  'smart-battery-low': '🔋',
  'smart-sunset-approaching': '🌆',
  'smart-sunday-evening': '📅',
  'smart-month-end-bills': '💸',
  'smart-late-night': '🌙',
  'smart-stale-parking': '🅿️',
  'smart-tomorrow-rain': '🥾',
};

const WEATHER_EMOJI_MAP: Record<string, string> = {
  rain: '☔',
  'cold-evening': '🧥',
  wind: '💨',
  sun: '🕶️',
  'temp-swing': '🧅',
  freeze: '🥶',
  storm: '⛈️',
  pollen: '🌾',
};

const ICON_EMOJI_FALLBACK: Record<string, string> = {
  'lock-closed-outline': '🔐',
  'snow-outline': '❄️',
  'flame-outline': '🔥',
  'key-outline': '🔑',
  'wallet-outline': '💳',
  'phone-portrait-outline': '📱',
  'flash-outline': '🔌',
  'water-outline': '💧',
  'home-outline': '🏠',
  'briefcase-outline': '💼',
  'airplane-outline': '✈️',
  'moon-outline': '🌙',
  'laptop-outline': '💻',
  'headset-outline': '🎧',
  'card-outline': '🪪',
  'medkit-outline': '💊',
  'umbrella-outline': '☔',
  'paw-outline': '🐾',
  'shield-checkmark-outline': '🛡️',
  'checkmark-circle-outline': '✅',
  'rainy-outline': '☔',
  'partly-sunny-outline': '⛅',
  'sunny-outline': '🕶️',
  'thermometer-outline': '🌡️',
  'cloudy-outline': '💨',
  'glasses-outline': '👓',
  'flower-outline': '🪴',
  'cafe-outline': '☕',
  'battery-charging-outline': '🔋',
  'bag-handle-outline': '🛍️',
  'trash-outline': '🗑️',
  'sparkles-outline': '✨',
  'heart-outline': '💛',
  'bulb-outline': '💡',
  'car-outline': '🚗',
  'bus-outline': '🚇',
  'cube-outline': '📦',
  'restaurant-outline': '🍱',
  'watch-outline': '⌚',
  'eye-outline': '👁️',
  'alarm-outline': '⏰',
  'fitness-outline': '🏋️',
  'happy-outline': '🪞',
  'videocam-outline': '📹',
  'shirt-outline': '👕',
  'location-outline': '🅿️',
  'bicycle-outline': '🚲',
  'cash-outline': '💵',
  'chatbubble-ellipses-outline': '💬',
  'mail-outline': '📬',
  'leaf-outline': '♻️',
  'timer-outline': '⏳',
  'compass-outline': '🧭',
};

const KEYWORD_EMOJIS: [RegExp, string][] = [
  [/park|otopark|konum/i, '🅿️'],
  [/kap[ıi]|kilit|door|lock/i, '🔐'],
  [/ocak|f[ıi]r[ıi]n|gaz|stove|oven|gas/i, '🔥'],
  [/klima|buzdolab|so[ğg]ut|fridge|ac\b/i, '❄️'],
  [/kombi|[ıi]s[ıi]t|kalorifer|heater|thermostat/i, '🌡️'],
  [/anahtar|key/i, '🔑'],
  [/c[üu]zdan|kart|para|wallet|card/i, '💳'],
  [/telefon|phone/i, '📱'],
  [/[şs]arj|powerbank|pil|battery|charger/i, '🔋'],
  [/[üu]t[üu]|priz|fi[şs]|iron|plug/i, '🔌'],
  [/su\b|matara|water|bottle/i, '💧'],
  [/kahve|çay|termos|coffee|tea/i, '☕'],
  [/ila[çc]|vitamin|med|pill/i, '💊'],
  [/di[şs]|brush|tooth/i, '🪥'],
  [/kedi|cat/i, '🐱'],
  [/k[öo]pek|tasma|dog|leash/i, '🐕'],
  [/mama|hayvan|pet/i, '🐾'],
  [/[çc]i[çc]ek|bitki|plant/i, '🪴'],
  [/[çc][öo]p|trash/i, '🗑️'],
  [/araba|ara[çc]|ehliyet|ruhsat|car|drive/i, '🚗'],
  [/otob[üu]s|metro|istanbulkart|ula[şs][ıi]m|transit|bus/i, '🚇'],
  [/yak[ıi]t|benzin|fuel/i, '⛽'],
  [/alarm|saat|wake/i, '⏰'],
  [/spor|havlu|gym|workout/i, '🏋️'],
  [/bebek|[çc]ocuk|bez|baby|kid/i, '🍼'],
  [/kargo|paket|iade|parcel|box/i, '📦'],
  [/yemek|kahvalt|beslenme|lunch|snack/i, '🍱'],
  [/g[öo]zl[üu]k|lens|glass|eye/i, '👓'],
  [/kulakl[ıi]k|headphone|earbud/i, '🎧'],
  [/laptop|bilgisayar|macbook/i, '💻'],
  [/pasaport|bilet|u[çc]ak|passport|flight/i, '🛂'],
  [/[şs]emsiye|ya[ğg]mur|umbrella|rain/i, '☔'],
  [/ceket|mont|h[ıi]rka|jacket|coat/i, '🧥'],
  [/pencere|balkon|window|balcony/i, '🪟'],
  [/[ıi][şs][ıi]k|lamba|tv|light/i, '💡'],
  [/parf[üu]m|deodorant|perfume/i, '✨'],
  [/[çc]anta|bag|tote/i, '🎒'],
];

/**
 * Returns an item-relevant object/humor emoji for any built-in, optional,
 * weather, or user-created checklist item.
 */
export function getItemEmoji(
  item: {
    id?: string;
    itemId?: string;
    title?: string;
    titleEn?: string;
    icon?: string;
    weatherKind?: string;
    isUserEdited?: boolean;
  }
): string {
  const key = item.isUserEdited ? undefined : item.itemId ?? item.id;
  if (key && ITEM_EMOJI_MAP[key]) {
    return ITEM_EMOJI_MAP[key];
  }
  if (item.weatherKind && WEATHER_EMOJI_MAP[item.weatherKind]) {
    return WEATHER_EMOJI_MAP[item.weatherKind];
  }
  const combined = item.isUserEdited
    ? item.title?.trim()
    : `${item.title ?? ''} ${item.titleEn ?? ''}`.trim();
  if (combined) {
    for (const [pattern, emoji] of KEYWORD_EMOJIS) {
      if (pattern.test(combined)) return emoji;
    }
  }
  if (item.icon && ICON_EMOJI_FALLBACK[item.icon]) {
    return ICON_EMOJI_FALLBACK[item.icon];
  }
  return '✅';
}
