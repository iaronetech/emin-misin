import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import type { NotificationSoundId } from '../types/models';

const SOURCES: Record<Exclude<NotificationSoundId, 'silent'>, number> = {
  'door-lock': require('../../assets/sounds/door_lock.wav'),
  'stove-fire': require('../../assets/sounds/stove_fire.wav'),
  'cold-wind': require('../../assets/sounds/cold_wind.wav'),
  'car-beep': require('../../assets/sounds/car_beep.wav'),
  'pill-shake': require('../../assets/sounds/pill_shake.wav'),
  'power-switch': require('../../assets/sounds/power_switch.wav'),
  'timer-ding': require('../../assets/sounds/timer_ding.wav'),
  'cat-meow': require('../../assets/sounds/cat_meow.wav'),
  'dog-bark': require('../../assets/sounds/dog_bark.wav'),
  'keys-jingle': require('../../assets/sounds/keys_jingle.wav'),
  'door-knock': require('../../assets/sounds/door_knock.wav'),
  'rain-drop': require('../../assets/sounds/rain_drop.wav'),
  'card-beep': require('../../assets/sounds/card_beep.wav'),
  'zipper-zip': require('../../assets/sounds/zipper_zip.wav'),
  'perfume-spritz': require('../../assets/sounds/perfume_spritz.wav'),
  'message-pop': require('../../assets/sounds/message_pop.wav'),
  'cabin-chime': require('../../assets/sounds/cabin_chime.wav'),
  'earbud-connect': require('../../assets/sounds/earbud_connect.wav'),
  'paper-stamp': require('../../assets/sounds/paper_stamp.wav'),
  'bike-bell': require('../../assets/sounds/bike_bell.wav'),
  'coffee-pour': require('../../assets/sounds/coffee_pour.wav'),
  'sparkle-shing': require('../../assets/sounds/sparkle_shing.wav'),
  'soft-chime': require('../../assets/sounds/soft_chime.wav'),
  lagoon: require('../../assets/sounds/lagoon.wav'),
  sunset: require('../../assets/sounds/sunset.wav'),
  aurora: require('../../assets/sounds/aurora.wav'),
  blossom: require('../../assets/sounds/blossom.wav'),
  forest: require('../../assets/sounds/forest.wav'),
  harbor: require('../../assets/sounds/harbor.wav'),
  dunes: require('../../assets/sounds/dunes.wav'),
  neon: require('../../assets/sounds/neon.wav'),
  lavender: require('../../assets/sounds/lavender.wav'),
  reef: require('../../assets/sounds/reef.wav'),
  alpine: require('../../assets/sounds/alpine.wav'),
  cappadocia: require('../../assets/sounds/cappadocia.wav'),
};

const players = new Map<NotificationSoundId, AudioPlayer>();
let modeReady: Promise<void> | null = null;

/** Short effects: respect the silent switch and never interrupt the user's music. */
export async function playNativeSound(soundId: NotificationSoundId): Promise<boolean> {
  if (soundId === 'silent') return false;
  const source = SOURCES[soundId];
  if (source === undefined) return false;
  try {
    modeReady ??= setAudioModeAsync({
      playsInSilentMode: false,
      interruptionMode: 'mixWithOthers',
      shouldPlayInBackground: false,
    }).catch((error) => {
      modeReady = null;
      throw error;
    });
    await modeReady;

    const existing = players.get(soundId);
    const player = existing ?? createAudioPlayer(source);
    if (existing) {
      await existing.seekTo(0);
    } else {
      players.set(soundId, player);
    }
    player.volume = 0.85;
    player.play();
    return true;
  } catch {
    return false;
  }
}
