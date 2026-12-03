import React from 'react';
import Svg, { Defs, LinearGradient, Path, Rect, Stop, Text as SvgText } from 'react-native-svg';

interface BrandLogoProps {
  size?: number;
}

/**
 * Custom vector emblem faithful to the "Emin misin?" reel design:
 * dark teal rounded badge with a slightly open door bearing a checkmark and "?" beside it.
 */
export function BrandLogo({ size = 64 }: BrandLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Defs>
        <LinearGradient id="badgeBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#146960" />
          <Stop offset="100%" stopColor="#083631" />
        </LinearGradient>
        <LinearGradient id="doorLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" />
          <Stop offset="100%" stopColor="#D7EFEA" />
        </LinearGradient>
      </Defs>

      <Rect x="4" y="4" width="112" height="112" rx="28" fill="url(#badgeBg)" />

      {/* Door frame accent */}
      <Path
        d="M54 27 H68 V93 H54"
        stroke="#7CC4B8"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Open angled door leaf */}
      <Path
        d="M23 32 L57 22 C60 21 63 23.5 63 26.8 V93.2 C63 96.5 60 99 57 98 L23 88 C20.8 87.3 19.5 85.3 19.5 83 V37 C19.5 34.7 20.8 32.7 23 32 Z"
        fill="url(#doorLeaf)"
      />

      {/* Checkmark inside door */}
      <Path
        d="M32 61 L39.5 68.5 L53 51"
        stroke="#0D4F48"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Question mark beside door */}
      <SvgText
        x="86"
        y="78"
        fill="#FFFFFF"
        fontSize="50"
        fontWeight="700"
        textAnchor="middle"
      >
        ?
      </SvgText>
    </Svg>
  );
}
