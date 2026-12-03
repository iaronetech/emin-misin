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
 * - Door lock items -> door-lock
 * - Key items -> keys-jingle
 * - Pet items -> cat-meow
 * - Rain / water / plant items -> rain-drop
 * - Everything else -> soft-chime
 */
export function resolveSmartSoundForItem(
  item: Pick<ChecklistItem, 'id' | 'icon' | 'title' | 'weatherKind'>
): NotificationSoundId {
  const titleLower = item.title.toLocaleLowerCase('tr-TR');

  if (
    item.id.includes('door') ||
    item.icon === 'lock-closed-outline' ||
    /kapı|kilit|door|lock/.test(titleLower)
  ) {
    return 'door-lock';
  }

  if (
    item.id.includes('key') ||
    item.icon === 'key-outline' ||
    /anahtar|key/.test(titleLower)
  ) {
    return 'keys-jingle';
  }

  if (
    item.id.includes('pet') ||
    item.icon === 'paw-outline' ||
    /hayvan|kedi|köpek|mama|pet|cat|dog/.test(titleLower)
  ) {
    return 'cat-meow';
  }

  if (
    item.weatherKind === 'rain' ||
    item.id.includes('water') ||
    item.id.includes('plant') ||
    item.icon === 'rainy-outline' ||
    item.icon === 'water-outline' ||
    item.icon === 'flower-outline' ||
    item.icon === 'umbrella-outline' ||
    /şemsiye|yağmur|su iç|çiçek|suladın|umbrella|rain|water|plant/.test(titleLower)
  ) {
    return 'rain-drop';
  }

  return 'soft-chime';
}
