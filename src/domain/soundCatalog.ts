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
    id: 'dog-bark',
    emoji: '🐶',
    labelTr: 'Köpek Havlaması',
    labelEn: 'Playful Bark',
    shortLabelTr: 'Hav-Hav',
    shortLabelEn: 'Woof',
    descTr: 'Sevimli kısa "hav-hav!" sesi',
    descEn: 'Playful cute double bark',
    fileName: 'dog_bark.wav',
    webPath: '/sounds/dog_bark.wav?v=1',
    channelId: 'departure-reminders-dog-bark',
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
    id: 'card-beep',
    emoji: '💳',
    labelTr: 'Kart & Turnike Bip',
    labelEn: 'Card Tap Beep',
    shortLabelTr: 'Kart Bip',
    shortLabelEn: 'Card Tap',
    descTr: 'Temassız ödeme ve turnike "bip!"i',
    descEn: 'Crisp contactless transit/card chirp',
    fileName: 'card_beep.wav',
    webPath: '/sounds/card_beep.wav?v=1',
    channelId: 'departure-reminders-card-beep',
  },
  {
    id: 'zipper-zip',
    emoji: '🎒',
    labelTr: 'Fermuar Sesi',
    labelEn: 'Zipper Zip',
    shortLabelTr: 'Fermuar',
    shortLabelEn: 'Zipper',
    descTr: 'Tok ve net çanta fermuarı "zırt!"ı',
    descEn: 'Crisp bag zipper zip & snap',
    fileName: 'zipper_zip.wav',
    webPath: '/sounds/zipper_zip.wav?v=1',
    channelId: 'departure-reminders-zipper-zip',
  },
  {
    id: 'perfume-spritz',
    emoji: '✨',
    labelTr: 'Parfüm & Sprey',
    labelEn: 'Perfume Spritz',
    shortLabelTr: 'Sprey',
    shortLabelEn: 'Spritz',
    descTr: 'İkonik çift "fıs-fıs!" sprey sesi',
    descEn: 'Iconic double mist spritz',
    fileName: 'perfume_spritz.wav',
    webPath: '/sounds/perfume_spritz.wav?v=1',
    channelId: 'departure-reminders-perfume-spritz',
  },
  {
    id: 'message-pop',
    emoji: '💬',
    labelTr: 'Mesaj Baloncuğu',
    labelEn: 'Message Pop',
    shortLabelTr: 'Mesaj',
    shortLabelEn: 'Msg Pop',
    descTr: 'Tatmin edici "pıp-plop!" mesaj sesi',
    descEn: 'Crisp sent-message bubble pop',
    fileName: 'message_pop.wav',
    webPath: '/sounds/message_pop.wav?v=1',
    channelId: 'departure-reminders-message-pop',
  },
  {
    id: 'cabin-chime',
    emoji: '✈️',
    labelTr: 'Uçak Kabin Zili',
    labelEn: 'Cabin Chime',
    shortLabelTr: 'Kabin Zili',
    shortLabelEn: 'Cabin Bell',
    descTr: 'Kemer ikazı "ding-dong!" zili',
    descEn: 'Classic airplane seatbelt ding-dong',
    fileName: 'cabin_chime.wav',
    webPath: '/sounds/cabin_chime.wav?v=1',
    channelId: 'departure-reminders-cabin-chime',
  },
  {
    id: 'earbud-connect',
    emoji: '🎧',
    labelTr: 'Kulaklık Bağlantı',
    labelEn: 'Earbud Connect',
    shortLabelTr: 'Kulaklık',
    shortLabelEn: 'Earbuds',
    descTr: 'Bluetooth kulaklık eşleşme tınısı',
    descEn: 'Sleek Bluetooth pairing chime',
    fileName: 'earbud_connect.wav',
    webPath: '/sounds/earbud_connect.wav?v=1',
    channelId: 'departure-reminders-earbud-connect',
  },
  {
    id: 'paper-stamp',
    emoji: '📄',
    labelTr: 'Onay Kaşesi',
    labelEn: 'Approval Stamp',
    shortLabelTr: 'Kaşe',
    shortLabelEn: 'Stamp',
    descTr: 'Evrak üstüne tok "tak!" mühür sesi',
    descEn: 'Satisfying document stamp thud',
    fileName: 'paper_stamp.wav',
    webPath: '/sounds/paper_stamp.wav?v=1',
    channelId: 'departure-reminders-paper-stamp',
  },
  {
    id: 'bike-bell',
    emoji: '🚲',
    labelTr: 'Bisiklet Zili',
    labelEn: 'Bike Bell',
    shortLabelTr: 'Bisiklet',
    shortLabelEn: 'Bike Bell',
    descTr: 'Klasik pirinç bisiklet "zırr-zırr!"ı',
    descEn: 'Classic brass bicycle bring-bring',
    fileName: 'bike_bell.wav',
    webPath: '/sounds/bike_bell.wav?v=1',
    channelId: 'departure-reminders-bike-bell',
  },
  {
    id: 'coffee-pour',
    emoji: '☕',
    labelTr: 'Çay & Kahve Dökülme',
    labelEn: 'Coffee & Tea Pour',
    shortLabelTr: 'Kahve',
    shortLabelEn: 'Coffee',
    descTr: 'Fincana dolan sıcak çay/kahve sesi',
    descEn: 'Warm tea or coffee pouring into a mug',
    fileName: 'coffee_pour.wav',
    webPath: '/sounds/coffee_pour.wav?v=1',
    channelId: 'departure-reminders-coffee-pour',
  },
  {
    id: 'sparkle-shing',
    emoji: '🪥',
    labelTr: 'Parlama Tınısı',
    labelEn: 'Sparkle Gleam',
    shortLabelTr: 'Parlama',
    shortLabelEn: 'Sparkle',
    descTr: 'Kristal "şınng!" parlama efekti',
    descEn: 'Bright crystalline sparkle gleam',
    fileName: 'sparkle_shing.wav',
    webPath: '/sounds/sparkle_shing.wav?v=1',
    channelId: 'departure-reminders-sparkle-shing',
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
  {
    id: 'lagoon',
    emoji: '💧',
    labelTr: 'Lagün',
    labelEn: 'Lagoon',
    shortLabelTr: 'Lagün',
    shortLabelEn: 'Lagoon',
    descTr: 'Suya düşen bir damlanın yumuşak sesi',
    descEn: 'The soft plop of a drop hitting water',
    fileName: 'lagoon.wav',
    webPath: '/sounds/lagoon.wav?v=1',
    channelId: 'departure-reminders-lagoon',
  },
  {
    id: 'sunset',
    emoji: '🌅',
    labelTr: 'Gün Batımı',
    labelEn: 'Sunset',
    shortLabelTr: 'Gün Batımı',
    shortLabelEn: 'Sunset',
    descTr: 'Ahşaba hafifçe vurunca çıkan tok ses',
    descEn: 'A warm, hollow tap on wood',
    fileName: 'sunset.wav',
    webPath: '/sounds/sunset.wav?v=1',
    channelId: 'departure-reminders-sunset',
  },
  {
    id: 'aurora',
    emoji: '🌌',
    labelTr: 'Kutup Işığı',
    labelEn: 'Aurora',
    shortLabelTr: 'Kutup Işığı',
    shortLabelEn: 'Aurora',
    descTr: 'Yavaşça sönen ince bir kristal tınısı',
    descEn: 'A delicate crystal shimmer that fades away',
    fileName: 'aurora.wav',
    webPath: '/sounds/aurora.wav?v=1',
    channelId: 'departure-reminders-aurora',
  },
  {
    id: 'blossom',
    emoji: '🌸',
    labelTr: 'Kiraz Çiçeği',
    labelEn: 'Cherry Blossom',
    shortLabelTr: 'Çiçek',
    shortLabelEn: 'Blossom',
    descTr: 'Hafif bir hışırtı ve ince bir porselen tınısı',
    descEn: 'A soft rustle and a delicate tap on porcelain',
    fileName: 'blossom.wav',
    webPath: '/sounds/blossom.wav?v=1',
    channelId: 'departure-reminders-blossom',
  },
  {
    id: 'forest',
    emoji: '🌲',
    labelTr: 'Çam Ormanı',
    labelEn: 'Pine Forest',
    shortLabelTr: 'Orman',
    shortLabelEn: 'Forest',
    descTr: 'Çamların hışırtısı arasında kırılan ince bir dal',
    descEn: 'A twig snaps among rustling pine needles',
    fileName: 'forest.wav',
    webPath: '/sounds/forest.wav?v=1',
    channelId: 'departure-reminders-forest',
  },
  {
    id: 'harbor',
    emoji: '🌃',
    labelTr: 'Mavi Saat',
    labelEn: 'Blue Hour',
    shortLabelTr: 'Mavi Saat',
    shortLabelEn: 'Blue Hour',
    descTr: 'Dalgaların arasından gelen bir şamandıra çanı',
    descEn: 'A buoy bell ringing over gentle waves',
    fileName: 'harbor.wav',
    webPath: '/sounds/harbor.wav?v=1',
    channelId: 'departure-reminders-harbor',
  },
  {
    id: 'dunes',
    emoji: '🏜️',
    labelTr: 'Kumullar',
    labelEn: 'Dunes',
    shortLabelTr: 'Kumullar',
    shortLabelEn: 'Dunes',
    descTr: 'Rüzgârda kayan kum tanelerinin hışırtısı',
    descEn: 'A whisper of sand in the wind',
    fileName: 'dunes.wav',
    webPath: '/sounds/dunes.wav?v=1',
    channelId: 'departure-reminders-dunes',
  },
  {
    id: 'neon',
    emoji: '🌆',
    labelTr: 'Neon Şehir',
    labelEn: 'Neon City',
    shortLabelTr: 'Neon',
    shortLabelEn: 'Neon',
    descTr: 'İnceden kalına kayan kısa bir elektronik vızıltı',
    descEn: 'A quick electronic zip that dips in pitch',
    fileName: 'neon.wav',
    webPath: '/sounds/neon.wav?v=1',
    channelId: 'departure-reminders-neon',
  },
  {
    id: 'lavender',
    emoji: '🪻',
    labelTr: 'Lavanta',
    labelEn: 'Lavender',
    shortLabelTr: 'Lavanta',
    shortLabelEn: 'Lavender',
    descTr: 'Küçük bir cam şişenin tıpası açılırken çıkan ses',
    descEn: 'The gentle pop of a cork leaving a tiny glass bottle',
    fileName: 'lavender.wav',
    webPath: '/sounds/lavender.wav?v=1',
    channelId: 'departure-reminders-lavender',
  },
  {
    id: 'reef',
    emoji: '🪸',
    labelTr: 'Mercan',
    labelEn: 'Coral Reef',
    shortLabelTr: 'Mercan',
    shortLabelEn: 'Reef',
    descTr: 'Suyun altında yükselen minik kabarcıklar',
    descEn: 'Tiny bubbles rising underwater',
    fileName: 'reef.wav',
    webPath: '/sounds/reef.wav?v=1',
    channelId: 'departure-reminders-reef',
  },
  {
    id: 'alpine',
    emoji: '🏔️',
    labelTr: 'Karlı Zirve',
    labelEn: 'Snow Peak',
    shortLabelTr: 'Zirve',
    shortLabelEn: 'Peak',
    descTr: 'Taze karda atılan bir adımın çıtırtısı',
    descEn: 'The crisp crunch of a step in fresh snow',
    fileName: 'alpine.wav',
    webPath: '/sounds/alpine.wav?v=1',
    channelId: 'departure-reminders-alpine',
  },
  {
    id: 'cappadocia',
    emoji: '🎈',
    labelTr: 'Kapadokya',
    labelEn: 'Cappadocia',
    shortLabelTr: 'Kapadokya',
    shortLabelEn: 'Cappadocia',
    descTr: 'Sıcak hava balonunun alevinden gelen uğultu',
    descEn: 'The low rush of a hot-air balloon burner',
    fileName: 'cappadocia.wav',
    webPath: '/sounds/cappadocia.wav?v=1',
    channelId: 'departure-reminders-cappadocia',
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
  const titleLower = item.title
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase();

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
  if (item.smartAlertKind === 'month-end-bills') return 'card-beep';
  if (item.smartAlertKind === 'sunset-approaching') return 'message-pop';
  if (
    item.smartAlertKind === 'sunday-evening' ||
    item.smartAlertKind === 'late-night'
  ) {
    return 'timer-ding';
  }

  // 1b. Exact ID overrides for multi-concept items so secondary keywords never hijack their signature sound
  switch (item.id) {
    case 'evt-ticket-qr':
    case 'opt-event-ticket-qr':
      return 'card-beep';
    case 'evt-spare-shoes':
    case 'bike-firstaid':
      return 'zipper-zip';
    case 'evt-outfit-ironed':
    case 'evt-gift-tag':
      return 'sparkle-shing';
    case 'doc-appointment':
      return 'paper-stamp';
    case 'opt-courier-neighbor-code':
      return 'door-knock';
    case 'flt-home-lock':
    case 'beach-faucet-door':
      return 'door-lock';
    case 'trip-water':
      return 'rain-drop';
    case 'opt-balcony-laundry':
      return 'cold-wind';
    case 'opt-pet-safety':
      return 'cat-meow';
    default:
      break;
  }

  // 2. Bicycle bell (checked before door-lock so bike-lock plays bike-bell!)
  if (
    item.id.includes('bike-lock') ||
    (item.id.startsWith('bike-') && item.id !== 'bike-door' && item.id !== 'bike-water') ||
    item.icon === 'bicycle-outline' ||
    /bisiklet|kask|bicycle|bike|fahrrad|自転車|bici|vélo|자전거/.test(titleLower)
  ) {
    return 'bike-bell';
  }

  // 3. Coffee / tea / kettle / thermos / breakfast / road snacks (skip electrical unplug checks)
  if (
    !item.id.includes('iron') &&
    !item.id.includes('plug') &&
    (item.id.includes('kettle') ||
      item.id.includes('thermos') ||
      item.id.includes('drinks-tea') ||
      item.id.includes('breakfast') ||
      item.id.includes('road-snacks') ||
      item.icon === 'cafe-outline' ||
      /çaydanlık|kettle|kahve|termos|çay|moka|coffee|tea|thermos|wasserkocher|kaffee|ケトル|お茶|cafetera|cafetière|bouilloire|커피|주전자|cafeteira|caffè/.test(
        titleLower
      ))
  ) {
    return 'coffee-pour';
  }

  // 4. Stove, gas valve, heater/combi, airfryer, candles
  if (
    item.id.includes('stove') ||
    item.id.includes('gas') ||
    item.id.includes('heater') ||
    item.id.includes('airfryer') ||
    item.id.includes('candle') ||
    item.icon === 'flame-outline' ||
    /ocak|fırın|doğalgaz|kombi|ısıtıcı|airfryer|tost|mum|tütsü|stove|oven|gas|heater|candle|incense|herd|ofen|heizung|コンロ|ガス|炊飯器|こたつ|estufa|horno|plaque|가스|보일러|fogão|fornelli|caldaia/.test(
      titleLower
    )
  ) {
    return 'stove-fire';
  }

  // 5. Car, parking spot, headlights, fuel, toll pass
  if (
    item.id.includes('car-') ||
    item.id.includes('park') ||
    item.id === 'rdt-hgs-tires' ||
    item.icon === 'car-outline' ||
    item.icon === 'location-outline' ||
    /araba|park|otopark|farlar|yakıt|ehliyet|ruhsat|hgs|car|parked|headlight|fuel|auto|parkplatz|車|駐車|coche|aparc|voiture|차|주차|하이패스|carro|estacion|parcheggio|telepass/.test(
      titleLower
    )
  ) {
    return 'car-beep';
  }

  // 6. Medicine & vitamins
  if (
    item.id.includes('medication') ||
    item.id === 'doc-fasting' ||
    item.icon === 'medkit-outline' ||
    /ilaç|ilac|vitamin|med|pill|medikament|tablett|薬|サプリ|medicina|pastilla|médicament|약|영양제|remédio|farmac/.test(
      titleLower
    )
  ) {
    return 'pill-shake';
  }

  // 7. Electrical plugs, iron, hair styler, lights, TV, chargers, powerbank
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
    /ütü|maşa|düzleştirici|priz|fiş|ışık|lamba|tv|şarj|powerbank|adaptör|iron|curler|straightener|plug|light|charger|battery|stecker|bügeleisen|glätteisen|アイロン|電源|コンセント|plancha|enchufe|lisseur|고데기|콘센트|chapinha|tomada|piastra|presa/.test(
      titleLower
    )
  ) {
    return 'power-switch';
  }

  // 8. Cold wind, AC, windows, airing out, winter gear
  if (
    item.id === 'ac-off' ||
    item.id.includes('window') ||
    item.id.includes('stosslueften') ||
    item.id.includes('winter') ||
    item.icon === 'snow-outline' ||
    item.icon === 'cloudy-outline' ||
    /rüzgar|klima|pencere|havalandırma|soğuk|bere|eldiven|üstüne bir şey|wind|chilly|jacket|window|fenster|stoßlüften|窓|エアコン|ventana|fenêtre|창문|janela|finestr/.test(
      titleLower
    )
  ) {
    return 'cold-wind';
  }

  // 9. Alarms & appliances with timers
  if (
    item.id.includes('alarm') ||
    item.id.includes('appliances') ||
    item.icon === 'alarm-outline' ||
    item.icon === 'timer-outline' ||
    /sabah alarm|çamaşır|bulaşık|sayaç|alarm|washer|dishwasher|timer|wecker|waschmaschine|目覚まし|洗濯機|despertador|réveil|알람|세탁기|sveglia/.test(
      titleLower
    )
  ) {
    return 'timer-ding';
  }

  // 10. Doors & garage
  if (
    item.id.includes('door') ||
    item.id.includes('garage') ||
    item.icon === 'lock-closed-outline' ||
    /kapı|kilit|garaj|door|lock|garage|tür|schloss|玄関|施錠|puerta|porte|현관|도어락|porta|serratura/.test(
      titleLower
    )
  ) {
    return 'door-lock';
  }

  // 11. Keys
  if (
    item.id.includes('key') ||
    item.icon === 'key-outline' ||
    /anahtar|key|schlüssel|鍵|llave|clé|열쇠|chave|chiav/.test(titleLower)
  ) {
    return 'keys-jingle';
  }

  // 12. Dogs (walk kit / leash) vs Cats / general pets
  if (
    item.id.includes('pet-walk') ||
    /köpek|tasma|dog|leash|hund|犬|perro|chien|강아지|cachorro|cane/.test(titleLower)
  ) {
    return 'dog-bark';
  }
  if (
    item.id.includes('pet') ||
    item.icon === 'paw-outline' ||
    /hayvan|kedi|mama|pet|cat|katze|猫|gato|chat|고양이|gatto/.test(titleLower)
  ) {
    return 'cat-meow';
  }

  // 13. Airplane cabin chime (passport, visa, boarding pass)
  if (
    item.id.includes('passport') ||
    item.icon === 'airplane-outline' ||
    /pasaport|vize|uçuş|biniş|passport|visa|flight|boarding|reisepass|flug|パスポート|pasaporte|passeport|여권|passaporte|passaporto/.test(
      titleLower
    )
  ) {
    return 'cabin-chime';
  }

  // 14. Earbuds / headphones / music playlists
  if (
    item.id.includes('headphone') ||
    item.id.includes('offline-maps') ||
    item.icon === 'headset-outline' ||
    /kulaklık|airpods|bluetooth|müzik|headphone|earbud|kopfhörer|イヤホン|auricular|écouteur|이어폰|fone|cuffie/.test(
      titleLower
    )
  ) {
    return 'earbud-connect';
  }

  // 15. Exam, official documents, medical results / approval stamp
  if (
    item.id === 'exm-entry-id' ||
    item.id === 'exm-docs-photo' ||
    item.id === 'exm-pens' ||
    item.id === 'exm-slides-backup' ||
    item.id === 'opt-exam-docs-id' ||
    item.id === 'doc-results-id' ||
    item.id === 'doc-meds-allergy' ||
    /sınav|evrak|belge|tahlil|reçete|randevu|biyometrik|exam|document|prescription|appointment|prüfung|unterlagen|受験票|書類|examen|dossier|시험|서류|prova|documento/.test(
      titleLower
    )
  ) {
    return 'paper-stamp';
  }

  // 16. Contactless card / wallet / transit pass / tickets / bills / cash
  if (
    item.id === 'wallet-taken' ||
    item.id === 'work-badge' ||
    item.id.includes('transit-card') ||
    item.id.includes('entry-card') ||
    item.id.includes('ticket-qr') ||
    item.id.includes('bills-due') ||
    item.id.includes('cash-pocket') ||
    item.id.includes('currency-cards') ||
    item.id.includes('holiday-cash') ||
    item.icon === 'wallet-outline' ||
    item.icon === 'card-outline' ||
    item.icon === 'bus-outline' ||
    item.icon === 'cash-outline' ||
    /cüzdan|kart|bilet|fatura|kira|nakit|döviz|istanbulkart|suica|pasmo|navigo|deutschlandticket|wallet|transit|ticket|bill|cash|geldbörse|財布|cartera|tarjeta|portefeuille|지갑|티머니|교통카드|carteira|bilhete|portafoglio/.test(
      titleLower
    )
  ) {
    return 'card-beep';
  }

  // 17. Perfume, deodorant, skincare, sunscreen, sprays, drops
  if (
    item.id.includes('perfume') ||
    item.id.includes('skincare') ||
    item.id.includes('spf') ||
    item.id.includes('mosquito') ||
    item.id.includes('bug-pouch') ||
    item.id.includes('contacts-drops') ||
    item.id.includes('lipbalm') ||
    item.id.includes('stain-kit') ||
    item.id.includes('wifi-scent') ||
    /parfüm|deodorant|güneş kremi|sprey|sinek|damla|nemlendirici|perfume|sunscreen|spray|deodorant|parfüm|sonnencreme|香水|日焼け止め|parfum|향수|선크림|profumo/.test(
      titleLower
    )
  ) {
    return 'perfume-spritz';
  }

  // 18. Phone, check-in messages, safe return, birthday texts
  if (
    item.id === 'phone-taken' ||
    item.id.includes('message') ||
    item.id.includes('safe-return') ||
    item.id.includes('birthday') ||
    item.icon === 'chatbubble-ellipses-outline' ||
    item.icon === 'phone-portrait-outline' ||
    /mesaj|haber ver|doğum günü|telefonunu|text|message|birthday|phone|handy|nachricht|スマホ|連絡|móvil|téléphone|폰|연락|celular|telefono/.test(
      titleLower
    )
  ) {
    return 'message-pop';
  }

  // 19. Zippers, bags, gym bag, baby bag, emergency kit, beach tote
  if (
    item.id.includes('zipper') ||
    item.id.includes('bag') ||
    item.id.includes('tote') ||
    item.id.includes('earthquake-kit') ||
    item.id === 'beach-towel-swim' ||
    item.id === 'rdt-emergency-kit' ||
    item.icon === 'bag-handle-outline' ||
    item.icon === 'fitness-outline' ||
    /fermuar|çanta|sırt çanta|spor çanta|zipper|backpack|gym bag|reißverschluss|tasche|rucksack|バッグ|ジッパー|mochila|cremallera|sac|지퍼|가방|zíper|bolsa|zaino/.test(
      titleLower
    )
  ) {
    return 'zipper-zip';
  }

  // 20. Sparkle gleam (brush teeth, mirror, jewelry, gifts, glasses, clean look)
  if (
    item.id.includes('brush-teeth') ||
    item.id.includes('mirror') ||
    item.id.includes('lucky-charm') ||
    item.id.includes('gift-envelope') ||
    item.id.includes('gift-tag') ||
    item.id.includes('outfit-ironed') ||
    item.id.includes('glasses-lens') ||
    item.id.includes('hair-tie') ||
    item.id.includes('clean-socks') ||
    item.id === 'visit-socks' ||
    item.icon === 'sparkles-outline' ||
    item.icon === 'happy-outline' ||
    /diş|ayna|takı|yüzük|altın|hediye|gözlük|brush|mirror|jewelry|ring|gift|zähne|spiegel|brille|歯磨き|鏡|メガネ|dientes|espejo|gafas|dents|miroir|양치|거울|안경|dentes|espelho|denti|specchio/.test(
      titleLower
    )
  ) {
    return 'sparkle-shing';
  }

  // 21. Rain, water, plants, outdoor faucet
  if (
    item.id.includes('water') ||
    item.id.includes('plant') ||
    item.id.includes('faucet') ||
    item.id.includes('rain') ||
    item.icon === 'rainy-outline' ||
    item.icon === 'water-outline' ||
    item.icon === 'flower-outline' ||
    item.icon === 'umbrella-outline' ||
    /şemsiye|yağmur|su iç|musluk|çiçek|suladın|vana|umbrella|rain|water|plant|faucet|regen|schirm|wasser|傘|雨|水|paraguas|lluvia|parapluie|pluie|우산|비|물|guarda-chuva|chuva|ombrello|pioggia/.test(
      titleLower
    )
  ) {
    return 'rain-drop';
  }

  // 22. Courier / visiting / parcel
  if (
    item.id.includes('courier') ||
    item.id.includes('visit') ||
    item.id.includes('package') ||
    /kurye|kargo|misafir|courier|guest|paket|宅配|paquete|colis|택배|encomenda|pacco/.test(
      titleLower
    )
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
