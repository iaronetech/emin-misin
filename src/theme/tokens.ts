import { Platform } from 'react-native';
import type { ItemIconName } from '../types/models';

export interface ThemePalette {
  mode: 'light' | 'dark';
  background: string;
  backgroundSoft: string;
  outerBackdrop: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  primary: string;
  primaryDark: string;
  primarySoft: string;
  primarySoftStrong: string;
  accent: string;
  accentSoft: string;
  success: string;
  successSolid: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  border: string;
  borderStrong: string;
  tabBar: string;
  tabBarBorder: string;
  shadowColor: string;
}

/**
 * Neo-Swiss Bento Light Palette — Dieter Rams / Braun inspired precision.
 * Crisp gallery gray canvas, pure white 1.5px-bordered Bento modules,
 * electric Swiss cobalt primary, signal emerald checks, signal red critical tags.
 */
export const LIGHT_PALETTE: ThemePalette = {
  mode: 'light',
  background: '#F2F5F9',
  backgroundSoft: '#E8EDF5',
  outerBackdrop: '#DCE3EE',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#EDF1F7',
  primary: '#1D4ED8',
  primaryDark: '#1E40AF',
  primarySoft: '#EFF6FF',
  primarySoftStrong: '#DBEAFE',
  accent: '#059669',
  accentSoft: '#ECFDF5',
  success: '#047857',
  successSolid: '#065F46',
  successSoft: '#F2FDF8',
  warning: '#92400E',
  warningSoft: '#FEF3C7',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#53647C',
  textOnPrimary: '#FFFFFF',
  border: '#DCE3EC',
  borderStrong: '#CBD5E1',
  tabBar: '#FFFFFF',
  tabBarBorder: '#DCE3EC',
  shadowColor: '#0F172A',
};

/**
 * Neo-Swiss Bento Dark Palette — Architectural Obsidian Blueprint.
 */
export const DARK_PALETTE: ThemePalette = {
  mode: 'dark',
  background: '#0B0F17',
  backgroundSoft: '#131A29',
  outerBackdrop: '#06090F',
  surface: '#111827',
  surfaceElevated: '#182234',
  surfaceMuted: '#1B2538',
  primary: '#86BAFF',
  primaryDark: '#2563EB',
  primarySoft: 'rgba(59, 130, 246, 0.14)',
  primarySoftStrong: 'rgba(59, 130, 246, 0.28)',
  accent: '#10B981',
  accentSoft: 'rgba(16, 185, 129, 0.14)',
  success: '#10B981',
  successSolid: '#065F46',
  successSoft: 'rgba(16, 185, 129, 0.11)',
  warning: '#F59E0B',
  warningSoft: 'rgba(245, 158, 11, 0.15)',
  danger: '#FCA5A5',
  dangerSoft: 'rgba(248, 113, 113, 0.15)',
  text: '#F8FAFC',
  textSecondary: '#BDCCE1',
  textMuted: '#9CAFC9',
  textOnPrimary: '#0B182E',
  border: '#1F2A3F',
  borderStrong: '#31405C',
  tabBar: '#111827',
  tabBarBorder: '#1F2A3F',
  shadowColor: '#000000',
};

export const FONTS = {
  display: 'Manrope_700Bold',
  displaySemi: 'Manrope_600SemiBold',
  displayMedium: 'Manrope_500Medium',
  mono: 'IBMPlexMono_600SemiBold',
  monoMedium: 'IBMPlexMono_500Medium',
  monoBold: 'IBMPlexMono_700Bold',
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
} as const;

export const SERIF_FONT = FONTS.display;

export const RADII = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 18,
  pill: 999,
} as const;

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
} as const;

/**
 * Subtle architectural depth — Neo-Swiss Bento uses crisp 1.5px borders
 * as primary structure, backed by a razor-clean micro-shadow.
 */
export function cardShadow(palette: ThemePalette) {
  return Platform.select({
    ios: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: palette.mode === 'light' ? 0.04 : 0.24,
      shadowRadius: 8,
    },
    android: {
      elevation: palette.mode === 'light' ? 1 : 3,
    },
    default: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: palette.mode === 'light' ? 0.04 : 0.26,
      shadowRadius: 8,
    },
  });
}

export function softItemShadow(palette: ThemePalette) {
  return Platform.select({
    ios: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: palette.mode === 'light' ? 0.03 : 0.18,
      shadowRadius: 4,
    },
    android: {
      elevation: palette.mode === 'light' ? 1 : 2,
    },
    default: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: palette.mode === 'light' ? 0.03 : 0.2,
      shadowRadius: 4,
    },
  });
}

/**
 * Crisp Neo-Swiss color coding per checklist item category.
 */
export function getItemVisualTone(
  icon: ItemIconName,
  mode: 'light' | 'dark'
): { tint: string; bg: string } {
  const isDark = mode === 'dark';

  switch (icon) {
    case 'flame-outline':
    case 'thermometer-outline':
    case 'alarm-outline':
    case 'timer-outline':
      return isDark
        ? { tint: '#F87171', bg: 'rgba(248, 113, 113, 0.14)' }
        : { tint: '#DC2626', bg: '#FEE2E2' };

    case 'snow-outline':
    case 'rainy-outline':
    case 'umbrella-outline':
    case 'water-outline':
    case 'cloudy-outline':
    case 'car-outline':
    case 'bus-outline':
    case 'eye-outline':
    case 'location-outline':
    case 'chatbubble-ellipses-outline':
    case 'compass-outline':
      return isDark
        ? { tint: '#60A5FA', bg: 'rgba(96, 165, 250, 0.14)' }
        : { tint: '#1D4ED8', bg: '#DBEAFE' };

    case 'key-outline':
    case 'sunny-outline':
    case 'partly-sunny-outline':
    case 'flash-outline':
    case 'cafe-outline':
    case 'bulb-outline':
    case 'restaurant-outline':
    case 'cube-outline':
    case 'mail-outline':
      return isDark
        ? { tint: '#FBBF24', bg: 'rgba(251, 191, 36, 0.14)' }
        : { tint: '#B45309', bg: '#FEF3C7' };

    case 'wallet-outline':
    case 'card-outline':
    case 'briefcase-outline':
    case 'laptop-outline':
    case 'headset-outline':
    case 'glasses-outline':
    case 'phone-portrait-outline':
    case 'battery-charging-outline':
    case 'airplane-outline':
    case 'moon-outline':
    case 'watch-outline':
    case 'videocam-outline':
      return isDark
        ? { tint: '#818CF8', bg: 'rgba(129, 140, 248, 0.14)' }
        : { tint: '#4338CA', bg: '#E0E7FF' };

    case 'medkit-outline':
    case 'heart-outline':
    case 'sparkles-outline':
    case 'happy-outline':
      return isDark
        ? { tint: '#FB7185', bg: 'rgba(251, 113, 133, 0.14)' }
        : { tint: '#BE123C', bg: '#FFE4E6' };

    case 'paw-outline':
    case 'flower-outline':
    case 'bag-handle-outline':
    case 'trash-outline':
    case 'fitness-outline':
    case 'shirt-outline':
    case 'bicycle-outline':
    case 'cash-outline':
    case 'leaf-outline':
      return isDark
        ? { tint: '#34D399', bg: 'rgba(52, 211, 153, 0.14)' }
        : { tint: '#059669', bg: '#D1FAE5' };

    default:
      return isDark
        ? { tint: '#60A5FA', bg: 'rgba(59, 130, 246, 0.14)' }
        : { tint: '#1D4ED8', bg: '#EFF6FF' };
  }
}
