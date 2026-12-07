import React from 'react';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

interface BrandLogoProps {
  size?: number;
  showHalo?: boolean;
}

/**
 * Faithful recreation of the signature "Emin misin?" door + checkmark + "?" emblem
 * in the Neo-Swiss Electric Cobalt palette (#2563EB -> #1D4ED8 -> #0B1B4D).
 */
export function BrandLogo({ size = 64, showHalo = false }: BrandLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Defs>
        <RadialGradient id="cobaltBg" cx="28%" cy="20%" r="86%">
          <Stop offset="0%" stopColor="#2563EB" />
          <Stop offset="48%" stopColor="#1D4ED8" />
          <Stop offset="100%" stopColor="#0B1B4D" />
        </RadialGradient>
        <LinearGradient id="topSheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <Stop offset="44%" stopColor="#FFFFFF" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="doorFill" x1="15%" y1="10%" x2="88%" y2="95%">
          <Stop offset="0%" stopColor="#FFFFFF" />
          <Stop offset="68%" stopColor="#F1F6FF" />
          <Stop offset="100%" stopColor="#CBE0FF" />
        </LinearGradient>
      </Defs>

      {showHalo ? (
        <>
          <Rect x="4" y="4" width="192" height="192" rx="48" fill="#FFFFFF" />
          <Rect x="12" y="12" width="176" height="176" rx="40" fill="url(#cobaltBg)" />
          <Rect x="12" y="12" width="176" height="176" rx="40" fill="url(#topSheen)" />
        </>
      ) : (
        <>
          <Rect x="4" y="4" width="192" height="192" rx="44" fill="url(#cobaltBg)" />
          <Rect x="4" y="4" width="192" height="192" rx="44" fill="url(#topSheen)" />
        </>
      )}

      {/* Split top & bottom architectural door-jamb brackets */}
      <Path
        d="M111 49 H121 C123.8 49 126 51.2 126 54 V70"
        fill="none"
        stroke="#93C5FD"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.92}
      />
      <Path
        d="M126 130 V146 C126 148.8 123.8 151 121 151 H111"
        fill="none"
        stroke="#93C5FD"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.92}
      />

      {/* Subtle shadow behind angled door */}
      <Path
        d="M50 61 L99 45 C103.8 43.4 108.5 47 108.5 52 V158 C108.5 163 103.8 166.6 99 165 L50 149 C46.4 147.8 44 144.4 44 140.6 V69.4 C44 65.6 46.4 62.2 50 61 Z"
        fill="#061033"
        opacity={0.28}
      />

      {/* Angled perspective open door leaf */}
      <Path
        d="M47 56 L96 40 C100.8 38.4 105.5 42 105.5 47 V153 C105.5 158 100.8 161.6 96 160 L47 144 C43.4 142.8 41 139.4 41 135.6 V64.4 C41 60.6 43.4 57.2 47 56 Z"
        fill="url(#doorFill)"
      />

      {/* High-contrast checkmark centered on door */}
      <Path
        d="M60 101.5 L70 111.5 L89.5 89.5"
        fill="none"
        stroke="#0B1B4D"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Pure-white vector question mark beside doorway */}
      <Path
        d="M135 83.5 C135 74.5 142.2 68.5 151.5 68.5 C160.8 68.5 167.5 74 167.5 82.2 C167.5 89.2 163 93.4 156.5 96.8 C152.2 99 150.5 101.4 150.5 106.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <Circle cx="150.5" cy="123" r="6.2" fill="#FFFFFF" />
    </Svg>
  );
}
