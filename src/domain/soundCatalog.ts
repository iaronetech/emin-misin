import type {
  ChecklistItem,
  NotificationSoundId,
} from '../types/models';

export interface NotificationSoundPreset {
  id: NotificationSoundId;
  emoji: string;
  labelTr: string;
  labelEn: string;
  shortLabelTr: string;
  shortLabelEn: string;
  descTr: string;
  descEn: string;
  /** Exact bundled filename for iOS & Android expo-notifications (null when silent) */
  fileName: string | null;
  /** Static public path for instant playback on web */
  webPath: string | null;
  /** Android notification channel ID dedicated to this sound */
  channelId: string;
}

export const NOTIFICATION_SOUND_PRESETS: NotificationSoundPreset[] = [
  {
    id: 'door-lock',
    emoji: '🔐',
    labelTr: 'Kapı Kilidi',
    labelEn: 'Door Lock',
    shortLabelTr: 'Kapı Kilidi',
    shortLabelEn: 'Door Lock',
    descTr: 'Tık-tak mekanik kilit sesi',
    descEn: 'Crisp deadbolt click-clack',
    fileName: 'door_lock.wav',
    webPath: '/sounds/door_lock.wav?v=real2',
    channelId: 'departure-reminders-door-lock',
  },
  {
    id: 'stove-fire',
    emoji: '🔥',
    labelTr: 'Ocak & Alev',
    labelEn: 'Stove Ignition',
    shortLabelTr: 'Ocak',
    shortLabelEn: 'Stove',
    descTr: 'Çakmak kıvılcımı ve gaz alevi sesi',
    descEn: 'Gas stove spark & warm flame whoosh',
    fileName: 'stove_fire.wav',
    webPath: '/sounds/stove_fire.wav?v=1',
    channelId: 'departure-reminders-stove-fire',
  },
  {
    id: 'cold-wind',
    emoji: '💨',
    labelTr: 'Soğuk Rüzgar',
    labelEn: 'Cold Wind',
    shortLabelTr: 'Rüzgar',
    shortLabelEn: 'Wind',
    descTr: 'Kış ayazı ve pencere rüzgarı uğultusu',
    descEn: 'Chilly winter wind gust sweep',
    fileName: 'cold_wind.wav',
    webPath: '/sounds/cold_wind.wav?v=1',
    channelId: 'departure-reminders-cold-wind',
  },
  {
    id: 'car-beep',
    emoji: '🚗',
    labelTr: 'Araba Kilit Bip',
    labelEn: 'Car Lock Chirp',
    shortLabelTr: 'Araba Bip',
    shortLabelEn: 'Car Beep',
    descTr: 'Merkezi kilit "bip-bip" sesi',
    descEn: 'Crisp double car-lock chirp',
    fileName: 'car_beep.wav',
    webPath: '/sounds/car_beep.wav?v=1',
    channelId: 'departure-reminders-car-beep',
  },
  {
    id: 'pill-shake',
    emoji: '💊',
    labelTr: 'İlaç Kutusu',
    labelEn: 'Pill Bottle',
    shortLabelTr: 'İlaç',
    shortLabelEn: 'Pills',
    descTr: 'İlaç ve vitamin kutusu şıkırtısı',
    descEn: 'Crisp pill bottle double shake',
    fileName: 'pill_shake.wav',
    webPath: '/sounds/pill_shake.wav?v=1',
    channelId: 'departure-reminders-pill-shake',
  },
  {
    id: 'power-switch',
    emoji: '🔌',
    labelTr: 'Priz & Şalter',
    labelEn: 'Power Switch',
    shortLabelTr: 'Şalter',
    shortLabelEn: 'Switch',
    descTr: 'Keskin priz ve elektrik anahtarı "çıt"ı',
    descEn: 'Tactile electrical switch click',
    fileName: 'power_switch.wav',
    webPath: '/sounds/power_switch.wav?v=1',
    channelId: 'departure-reminders-power-switch',
  },
  {
    id: 'timer-ding',
    emoji: '⏳',
    labelTr: 'Sayaç Zili',
    labelEn: 'Timer Bell',
    shortLabelTr: 'Sayaç',
    shortLabelEn: 'Timer',
    descTr: 'Klasik mutfak ve alarm "çın!" zili',
    descEn: 'Warm classic kitchen timer ding',
    fileName: 'timer_ding.wav',
    webPath: '/sounds/timer_ding.wav?v=1',
    channelId: 'departure-reminders-timer-ding',
  },
  {
    id: 'cat-meow',
    emoji: '🐱',
    labelTr: 'Kedi Miyavı',
    labelEn: 'Cat Meow',
    shortLabelTr: 'Miyav',
    shortLabelEn: 'Meow',
    descTr: 'Sevimli "miyaaav!" dürtmesi',
    descEn: 'Playful cute meow nudge',
    fileName: 'cat_meow.wav',
    webPath: '/sounds/cat_meow.wav?v=real2',
    channelId: 'departure-reminders-cat-meow',
  },
  {
    id: 'keys-jingle',
    emoji: '🔑',
    labelTr: 'Anahtar Sesi',
    labelEn: 'Key Jingle',
    shortLabelTr: 'Anahtar',
    shortLabelEn: 'Keys',
    descTr: 'Metalik anahtar şıngırtısı',
    descEn: 'Bright metallic keys jingle',
    fileName: 'keys_jingle.wav',
    webPath: '/sounds/keys_jingle.wav?v=real2',
    channelId: 'departure-reminders-keys-jingle',
  },
  {
    id: 'door-knock',
    emoji: '🚪',
    labelTr: 'Kapı Tıklatma',
    labelEn: 'Door Knock',
    shortLabelTr: 'Tıklatma',
    shortLabelEn: 'Knock',
    descTr: 'Anne usulü "tık tık tık"',
    descEn: 'Classic wooden knock-knock',
    fileName: 'door_knock.wav',
    webPath: '/sounds/door_knock.wav?v=real2',
    channelId: 'departure-reminders-door-knock',
  },
  {
    id: 'rain-drop',
    emoji: '🌧️',
    labelTr: 'Yağmur Sesi',
    labelEn: 'Rain Sound',
    shortLabelTr: 'Yağmur',
    shortLabelEn: 'Rain',
    descTr: 'Dışarıda yağan gerçek yağmur',
    descEn: 'Real falling rain outside',
    fileName: 'rain_drop.wav',
    webPath: '/sounds/rain_drop.wav?v=real3',
    channelId: 'departure-reminders-rain-drop',
  },
  {
    id: 'soft-chime',
    emoji: '🔔',
    labelTr: 'Sakin Çan',
    labelEn: 'Soft Chime',
    shortLabelTr: 'Sakin Çan',
    shortLabelEn: 'Chime',
    descTr: 'Yumuşak huzurlu akor',
    descEn: 'Warm calm chime triad',
    fileName: 'soft_chime.wav',
    webPath: '/sounds/soft_chime.wav?v=real2',
    channelId: 'departure-reminders-soft-chime',
  },
  {
    id: 'silent',
    emoji: '🔕',
    labelTr: 'Sessiz',
    labelEn: 'Silent',
    shortLabelTr: 'Sessiz',
    shortLabelEn: 'Silent',
    descTr: 'Sadece titreşim ve görsel',
    descEn: 'Visual & haptics only',
    fileName: null,
    webPath: null,
    channelId: 'departure-reminders-silent',
  },
];

const PRESET_MAP: Record<NotificationSoundId, NotificationSoundPreset> =
  NOTIFICATION_SOUND_PRESETS.reduce(
    (acc, preset) => {
      acc[preset.id] = preset;
      return acc;
    },
    {} as Record<NotificationSoundId, NotificationSoundPreset>
  );

export function getSoundPreset(
  soundId: NotificationSoundId | undefined | null
): NotificationSoundPreset {
  if (soundId && PRESET_MAP[soundId]) {
    return PRESET_MAP[soundId];
  }
  return PRESET_MAP['door-lock'];
}

/**
 * Picks a playful contextual sound effect when the user checks off an item on Home:
 * - Stove / gas / heater / kettle / airfryer -> stove-fire 🔥
 * - Cold evening / wind / AC / windows -> cold-wind 💨
 * - Car / parking / headlights / fuel -> car-beep 🚗
 * - Medicine / vitamins -> pill-shake 💊
 * - Iron / plugs / lights / TV / charger -> power-switch 🔌
 * - Morning alarm / washer / dishwasher -> timer-ding ⏳
 * - Door / gate / bike lock -> door-lock 🔐
 * - Keys -> keys-jingle 🔑
 * - Pets -> cat-meow 🐱
 * - Rain / water / plants / outdoor faucet -> rain-drop 🌧️
 * - Courier / visiting -> door-knock 🚪
 * - Everything else -> soft-chime 🔔
 */
export function resolveSmartSoundForItem(
  item: Pick<ChecklistItem, 'id' | 'icon' | 'title' | 'weatherKind' | 'smartAlertKind'>
): NotificationSoundId {
  const titleLower = item.title.toLocaleLowerCase('tr-TR');

  // 1. Weather-first & live smart alert contextual sounds
  if (item.weatherKind === 'rain' || item.weatherKind === 'storm') return 'rain-drop';
  if (
    item.weatherKind === 'cold-evening' ||
    item.weatherKind === 'wind' ||
    item.weatherKind === 'freeze' ||
    item.weatherKind === 'temp-swing'
  ) {
    return 'cold-wind';
  }
  if (item.weatherKind === 'pollen') return 'pill-shake';
  if (item.smartAlertKind === 'battery-low') return 'power-switch';
  if (item.smartAlertKind === 'stale-parking') return 'car-beep';
  if (item.smartAlertKind === 'tomorrow-rain') return 'rain-drop';
  if (
    item.smartAlertKind === 'sunday-evening' ||
    item.smartAlertKind === 'late-night'
  ) {
    return 'timer-ding';
  }

  // 2. Stove, gas valve, heater/combi, kettle, airfryer, candles
  if (
    item.id.includes('stove') ||
    item.id.includes('gas') ||
    item.id.includes('heater') ||
    item.id.includes('kettle') ||
    item.id.includes('airfryer') ||
    item.id.includes('candle') ||
    item.icon === 'flame-outline' ||
    /ocak|fırın|doğalgaz|kombi|ısıtıcı|çaydanlık|kettle|airfryer|tost|mum|tütsü|stove|oven|gas|heater|candle|incense/.test(
      titleLower
    )
  ) {
    return 'stove-fire';
  }

  // 3. Car, parking spot, headlights, fuel
  if (
    item.id.includes('car-') ||
    item.id.includes('park') ||
    item.icon === 'car-outline' ||
    item.icon === 'location-outline' ||
    /araba|park|otopark|farlar|yakıt|ehliyet|ruhsat|car|parked|headlight|fuel/.test(
      titleLower
    )
  ) {
    return 'car-beep';
  }

  // 4. Medicine & vitamins
  if (
    item.id.includes('medication') ||
    item.icon === 'medkit-outline' ||
    /ilaç|ilac|vitamin|med|pill/.test(titleLower)
  ) {
    return 'pill-shake';
  }

  // 5. Electrical plugs, iron, hair styler, lights, TV, chargers, powerbank
  if (
    item.id.includes('iron') ||
    item.id.includes('plug') ||
    item.id.includes('styler') ||
    item.id.includes('lights') ||
    item.id.includes('charging') ||
    item.id.includes('powerbank') ||
    item.id.includes('adapter') ||
    item.icon === 'bulb-outline' ||
    item.icon === 'flash-outline' ||
    item.icon === 'battery-charging-outline' ||
    /ütü|maşa|düzleştirici|priz|fiş|ışık|lamba|tv|şarj|powerbank|adaptör|iron|curler|straightener|plug|light|charger|battery/.test(
      titleLower
    )
  ) {
    return 'power-switch';
  }

  // 6. Cold wind, AC, windows, airing out, winter gear
  if (
    item.id === 'ac-off' ||
    item.id.includes('window') ||
    item.id.includes('stosslueften') ||
    item.id.includes('winter') ||
    item.icon === 'snow-outline' ||
    item.icon === 'cloudy-outline' ||
    /rüzgar|klima|pencere|havalandırma|soğuk|bere|eldiven|üstüne bir şey|wind|chilly|jacket|window/.test(
      titleLower
    )
  ) {
    return 'cold-wind';
  }

  // 7. Alarms & appliances with timers
  if (
    item.id.includes('alarm') ||
    item.id.includes('appliances') ||
    item.icon === 'alarm-outline' ||
    item.icon === 'timer-outline' ||
    /sabah alarm|çamaşır|bulaşık|sayaç|alarm|washer|dishwasher|timer/.test(
      titleLower
    )
  ) {
    return 'timer-ding';
  }

  // 8. Doors, garage, bike lock
  if (
    item.id.includes('door') ||
    item.id.includes('garage') ||
    item.id.includes('bike-lock') ||
    item.icon === 'lock-closed-outline' ||
    /kapı|kilit|garaj|door|lock|garage/.test(titleLower)
  ) {
    return 'door-lock';
  }

  // 9. Keys
  if (
    item.id.includes('key') ||
    item.icon === 'key-outline' ||
    /anahtar|key/.test(titleLower)
  ) {
    return 'keys-jingle';
  }

  // 10. Pets
  if (
    item.id.includes('pet') ||
    item.icon === 'paw-outline' ||
    /hayvan|kedi|köpek|mama|tasma|pet|cat|dog/.test(titleLower)
  ) {
    return 'cat-meow';
  }

  // 11. Rain, water, plants, outdoor faucet
  if (
    item.id.includes('water') ||
    item.id.includes('plant') ||
    item.id.includes('faucet') ||
    item.id.includes('rain') ||
    item.icon === 'rainy-outline' ||
    item.icon === 'water-outline' ||
    item.icon === 'flower-outline' ||
    item.icon === 'umbrella-outline' ||
    /şemsiye|yağmur|su iç|musluk|çiçek|suladın|vana|umbrella|rain|water|plant|faucet/.test(
      titleLower
    )
  ) {
    return 'rain-drop';
  }

  // 12. Courier / visiting / parcel
  if (
    item.id.includes('courier') ||
    item.id.includes('visit') ||
    /kurye|kargo|misafir|courier|guest/.test(titleLower)
  ) {
    return 'door-knock';
  }

  return 'soft-chime';
}

/**
 * Picks a contextual sound for weather / troll notifications while respecting Silent mode.
 */
export function resolveSmartSoundForWeatherContext(
  context: 'rain' | 'cold-evening' | 'wind' | 'sun' | 'inactive',
  userPreferredSound: NotificationSoundId
): NotificationSoundId {
  if (userPreferredSound === 'silent') return 'silent';
  switch (context) {
    case 'rain':
      return 'rain-drop';
    case 'cold-evening':
    case 'wind':
      return 'cold-wind';
    case 'sun':
      return 'soft-chime';
    case 'inactive':
    default:
      return userPreferredSound;
  }
}
