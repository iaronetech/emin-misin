import { Platform } from 'react-native';
import { getSoundPreset } from '../domain/soundCatalog';
import { playNativeSound } from './nativeSounds';
import type { NotificationSoundId } from '../types/models';

type WebAudioContextCtor = typeof AudioContext;

let sharedAudioCtx: AudioContext | null = null;

function getWebAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: WebAudioContextCtor;
    webkitAudioContext?: WebAudioContextCtor;
  };
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Fallback Web Audio synth used only if the bundled static WAV file fails to play.
 */
function playWebAudioFallback(soundId: NotificationSoundId): boolean {
  const ctx = getWebAudioContext();
  if (!ctx || soundId === 'silent') return false;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.32, now);
  master.connect(ctx.destination);

  const tone = (
    freqStart: number,
    freqEnd: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainVal = 0.6
  ) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now + startOffset);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, freqEnd),
        now + startOffset + duration
      );
    }
    g.gain.setValueAtTime(0.001, now + startOffset);
    g.gain.linearRampToValueAtTime(gainVal, now + startOffset + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(g);
    g.connect(master);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  switch (soundId) {
    case 'door-lock':
      tone(1900, 1200, 0.0, 0.04, 'triangle', 0.5);
      tone(1400, 95, 0.14, 0.09, 'triangle', 0.85);
      break;
    case 'stove-fire':
      tone(3400, 1800, 0.0, 0.03, 'square', 0.35);
      tone(3200, 1600, 0.12, 0.03, 'square', 0.35);
      tone(220, 90, 0.18, 0.45, 'sawtooth', 0.32);
      break;
    case 'cold-wind':
      tone(320, 660, 0.0, 0.55, 'sine', 0.25);
      tone(660, 260, 0.52, 0.65, 'sine', 0.22);
      break;
    case 'car-beep':
      tone(2420, 2420, 0.02, 0.08, 'sine', 0.55);
      tone(2420, 2420, 0.18, 0.08, 'sine', 0.55);
      break;
    case 'pill-shake':
      tone(2600, 1900, 0.02, 0.05, 'triangle', 0.4);
      tone(3100, 2200, 0.09, 0.05, 'triangle', 0.42);
      tone(2800, 2000, 0.24, 0.05, 'triangle', 0.45);
      tone(3300, 2400, 0.31, 0.05, 'triangle', 0.4);
      break;
    case 'power-switch':
      tone(2200, 900, 0.0, 0.03, 'triangle', 0.55);
      tone(380, 110, 0.06, 0.07, 'triangle', 0.75);
      break;
    case 'timer-ding':
      tone(1318.5, 1318.5, 0.0, 0.55, 'sine', 0.55);
      tone(1480, 1480, 0.2, 0.55, 'sine', 0.42);
      break;
    case 'cat-meow':
      tone(540, 820, 0.0, 0.25, 'sawtooth', 0.28);
      tone(820, 460, 0.24, 0.34, 'sawtooth', 0.24);
      break;
    case 'keys-jingle':
      tone(3600, 3400, 0.0, 0.07, 'sine', 0.4);
      tone(5200, 4900, 0.06, 0.07, 'sine', 0.35);
      tone(4100, 3900, 0.14, 0.08, 'sine', 0.4);
      tone(6100, 5800, 0.22, 0.08, 'sine', 0.35);
      break;
    case 'door-knock':
      tone(190, 110, 0.0, 0.07, 'sine', 0.85);
      tone(200, 115, 0.18, 0.07, 'sine', 0.8);
      tone(185, 105, 0.36, 0.08, 'sine', 0.9);
      break;
    case 'rain-drop':
      tone(620, 1600, 0.0, 0.07, 'sine', 0.55);
      tone(800, 1950, 0.18, 0.07, 'sine', 0.5);
      break;
    case 'dog-bark':
      tone(300, 440, 0.0, 0.12, 'sawtooth', 0.35);
      tone(320, 470, 0.18, 0.13, 'sawtooth', 0.38);
      break;
    case 'card-beep':
      tone(2093, 2093, 0.0, 0.07, 'sine', 0.5);
      tone(2637, 2637, 0.085, 0.14, 'sine', 0.58);
      break;
    case 'zipper-zip':
      tone(1900, 4400, 0.0, 0.28, 'sawtooth', 0.25);
      tone(1450, 900, 0.3, 0.04, 'triangle', 0.55);
      break;
    case 'perfume-spritz':
      tone(4200, 6800, 0.0, 0.14, 'sawtooth', 0.16);
      tone(4500, 7200, 0.2, 0.16, 'sawtooth', 0.18);
      break;
    case 'message-pop':
      tone(440, 920, 0.0, 0.08, 'sine', 0.55);
      tone(740, 1480, 0.095, 0.12, 'sine', 0.65);
      break;
    case 'cabin-chime':
      tone(987.77, 987.77, 0.0, 0.42, 'sine', 0.55);
      tone(783.99, 783.99, 0.3, 0.52, 'sine', 0.6);
      break;
    case 'earbud-connect':
      tone(659.25, 659.25, 0.0, 0.18, 'sine', 0.48);
      tone(830.61, 830.61, 0.09, 0.2, 'sine', 0.52);
      tone(987.77, 987.77, 0.18, 0.28, 'sine', 0.6);
      break;
    case 'paper-stamp':
      tone(150, 55, 0.02, 0.09, 'triangle', 0.85);
      tone(920, 480, 0.12, 0.05, 'triangle', 0.4);
      break;
    case 'bike-bell':
      tone(2340, 2340, 0.0, 0.35, 'sine', 0.45);
      tone(2355, 2355, 0.16, 0.45, 'sine', 0.5);
      break;
    case 'coffee-pour':
      tone(460, 880, 0.0, 0.18, 'sine', 0.35);
      tone(640, 1180, 0.16, 0.2, 'sine', 0.35);
      tone(840, 1480, 0.34, 0.22, 'sine', 0.35);
      break;
    case 'sparkle-shing':
      tone(1046.5, 1046.5, 0.0, 0.2, 'sine', 0.38);
      tone(1567.98, 1567.98, 0.06, 0.24, 'sine', 0.42);
      tone(2349.32, 2349.32, 0.12, 0.3, 'sine', 0.48);
      break;
    case 'soft-chime':
    default:
      tone(523.25, 523.25, 0.0, 0.35, 'sine', 0.5);
      tone(659.25, 659.25, 0.09, 0.38, 'sine', 0.45);
      tone(783.99, 783.99, 0.18, 0.42, 'sine', 0.45);
      break;
  }
  return true;
}

/**
 * Plays a notification or item-check sound effect immediately.
 * On Web, plays the studio-generated WAV file in /sounds/*.wav (with Web Audio fallback).
 * On iOS/Android, plays the bundled WAV through expo-audio.
 */
export async function playNotificationSound(
  soundId: NotificationSoundId
): Promise<boolean> {
  const preset = getSoundPreset(soundId);
  if (preset.id === 'silent' || !preset.webPath) {
    return false;
  }

  if (Platform.OS === 'web') {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return false;
    }
    try {
      const audio = new Audio(preset.webPath);
      audio.volume = 0.85;
      audio.preload = 'auto';
      await audio.play();
      return true;
    } catch {
      return playWebAudioFallback(preset.id);
    }
  }

  return playNativeSound(preset.id);
}
