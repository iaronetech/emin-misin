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

export const LIGHT_PALETTE: ThemePalette = {
  mode: 'light',
  background: '#F6F4EF',
  backgroundSoft: '#EFECE5',
  outerBackdrop: '#E8E4DB',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#F2F0EA',
  primary: '#0E4F46',
  primaryDark: '#093731',
  primarySoft: '#E5F2EE',
  primarySoftStrong: '#C8E4DC',
  accent: '#189669',
  accentSoft: '#E3F6EE',
  success: '#15895E',
  successSoft: '#E6F6EF',
  warning: '#C77518',
  warningSoft: '#FDF2E2',
  danger: '#C94444',
  dangerSoft: '#FCEAEA',
  text: '#141E1C',
  textSecondary: '#51615D',
  textMuted: '#83918D',
  textOnPrimary: '#FFFFFF',
  border: 'rgba(14, 79, 70, 0.08)',
  borderStrong: 'rgba(14, 79, 70, 0.16)',
  tabBar: 'rgba(255, 255, 255, 0.96)',
  tabBarBorder: 'rgba(14, 79, 70, 0.08)',
  shadowColor: '#102824',
};

export const DARK_PALETTE: ThemePalette = {
  mode: 'dark',
  background: '#0B0E0F',
  backgroundSoft: '#131819',
  outerBackdrop: '#050708',
  surface: '#161C1D',
  surfaceElevated: '#1D2426',
  surfaceMuted: '#1E2628',
  primary: '#2EC49A',
  primaryDark: '#1E9B78',
  primarySoft: 'rgba(46, 196, 154, 0.13)',
  primarySoftStrong: 'rgba(46, 196, 154, 0.28)',
  accent: '#34D399',
  accentSoft: 'rgba(52, 211, 153, 0.13)',
  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.12)',
  warning: '#F0AE52',
  warningSoft: 'rgba(240, 174, 82, 0.14)',
  danger: '#F06A6A',
  dangerSoft: 'rgba(240, 106, 106, 0.14)',
  text: '#F3F6F5',
  textSecondary: '#A2B1AE',
  textMuted: '#6E7F7C',
  textOnPrimary: '#061B16',
  border: 'rgba(255, 255, 255, 0.07)',
  borderStrong: 'rgba(255, 255, 255, 0.14)',
  tabBar: 'rgba(22, 28, 29, 0.96)',
  tabBarBorder: 'rgba(255, 255, 255, 0.09)',
  shadowColor: '#000000',
};

export const FONTS = {
  display: 'PlayfairDisplay_700Bold_Italic',
  displaySemi: 'PlayfairDisplay_600SemiBold',
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export const SERIF_FONT = FONTS.display;

export const RADII = {
  sm: 12,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
} as const;

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
} as const;

export function cardShadow(palette: ThemePalette) {
  return Platform.select({
    ios: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: palette.mode === 'light' ? 0.06 : 0.32,
      shadowRadius: 18,
    },
    android: {
      elevation: palette.mode === 'light' ? 2 : 5,
    },
    default: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: palette.mode === 'light' ? 0.06 : 0.34,
      shadowRadius: 18,
    },
  });
}

export function softItemShadow(palette: ThemePalette) {
  return Platform.select({
    ios: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: palette.mode === 'light' ? 0.045 : 0.22,
      shadowRadius: 10,
    },
    android: {
      elevation: palette.mode === 'light' ? 1 : 3,
    },
    default: {
      shadowColor: palette.shadowColor,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: palette.mode === 'light' ? 0.05 : 0.25,
      shadowRadius: 10,
    },
  });
}

/**
 * Gives every checklist item a gentle, harmonious pastel icon tile
 * so the screen feels warm, alive, and instantly scannable.
 */
export function getItemVisualTone(
  icon: ItemIconName,
  mode: 'light' | 'dark'
): { tint: string; bg: string } {
  const isDark = mode === 'dark';

  switch (icon) {
    case 'flame-outline':
    case 'thermometer-outline':
      return isDark
        ? { tint: '#F28A68', bg: 'rgba(242, 138, 104, 0.14)' }
        : { tint: '#D85A34', bg: '#FDEEE8' };

    case 'snow-outline':
    case 'rainy-outline':
    case 'umbrella-outline':
    case 'water-outline':
    case 'cloudy-outline':
      return isDark
        ? { tint: '#6CB8F0', bg: 'rgba(108, 184, 240, 0.14)' }
        : { tint: '#2277B4', bg: '#E6F3FC' };

    case 'key-outline':
    case 'sunny-outline':
    case 'partly-sunny-outline':
    case 'flash-outline':
    case 'cafe-outline':
      return isDark
        ? { tint: '#F0B85A', bg: 'rgba(240, 184, 90, 0.14)' }
        : { tint: '#BE7414', bg: '#FDF3E1' };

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
      return isDark
        ? { tint: '#95A2F6', bg: 'rgba(149, 162, 246, 0.14)' }
        : { tint: '#4D5BA8', bg: '#ECEFFA' };

    case 'medkit-outline':
    case 'heart-outline':
    case 'sparkles-outline':
      return isDark
        ? { tint: '#F082A0', bg: 'rgba(240, 130, 160, 0.14)' }
        : { tint: '#C94A6A', bg: '#FCEBF0' };

    case 'paw-outline':
    case 'flower-outline':
    case 'bag-handle-outline':
    case 'trash-outline':
      return isDark
        ? { tint: '#5AD197', bg: 'rgba(90, 209, 151, 0.14)' }
        : { tint: '#2B8356', bg: '#E7F6ED' };

    default:
      return isDark
        ? { tint: '#2EC49A', bg: 'rgba(46, 196, 154, 0.14)' }
        : { tint: '#0E4F46', bg: '#E5F2EE' };
  }
}
