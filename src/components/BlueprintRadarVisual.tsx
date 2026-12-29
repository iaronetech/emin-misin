import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Line } from 'react-native-svg';
import { toLocaleUpper } from '../i18n/languages';
import { getLocalePack } from '../i18n/localeRegistry';
import { FONTS, RADII, type ThemePalette } from '../theme/tokens';
import type { Language } from '../types/models';

interface BlueprintRadarVisualProps {
  palette: ThemePalette;
  lang: Language;
  enabled: boolean;
  latitude: number | null;
  longitude: number | null;
  radiusMeters: number;
  safeNow: boolean;
}

/**
 * Design 3 — Neo-Swiss Blueprint Coordinate Radar Graphic:
 * Precision SVG engineering grid, cobalt geofence radius ring, coordinate telemetry pill,
 * and signal-emerald SAFE ZONE badge.
 */
export function BlueprintRadarVisual({
  palette,
  lang,
  enabled,
  latitude,
  radiusMeters,
  safeNow,
}: BlueprintRadarVisualProps) {
  const isDark = palette.mode === 'dark';
  const gridStroke = isDark ? 'rgba(148,163,184,0.12)' : '#E2E8F0';
  const ringFill = isDark ? 'rgba(59,130,246,0.12)' : 'rgba(29,78,216,0.07)';
  const ringStroke = isDark ? 'rgba(96,165,250,0.45)' : 'rgba(29,78,216,0.32)';

  const pack = getLocalePack(lang);
  const coordTag =
    latitude != null
      ? `${Math.abs(latitude).toFixed(3)}°${latitude >= 0 ? 'N' : 'S'} · ${radiusMeters}M`
      : toLocaleUpper(pack.ui.staySafe.radiusLabel(radiusMeters), lang);

  const statusTag = safeNow
    ? toLocaleUpper(pack.ui.staySafe.statusSafe, lang)
    : enabled
      ? toLocaleUpper(pack.ui.staySafe.radarActive, lang)
      : toLocaleUpper(pack.ui.staySafe.radarInactive, lang);

  const statusBg = safeNow
    ? palette.success
    : enabled
      ? palette.primary
      : palette.textMuted;

  return (
    <View
      style={[
        styles.stage,
        {
          backgroundColor: isDark ? '#0D1422' : '#F8FAFC',
          borderColor: palette.border,
        },
      ]}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 320 156"
        preserveAspectRatio="xMidYMid slice"
        style={StyleSheet.absoluteFill}
      >
        {/* Vertical blueprint lines */}
        {Array.from({ length: 16 }).map((_, i) => (
          <Line
            key={`v-${i}`}
            x1={i * 22}
            y1={0}
            x2={i * 22}
            y2={156}
            stroke={gridStroke}
            strokeWidth={1}
          />
        ))}
        {/* Horizontal blueprint lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <Line
            key={`h-${i}`}
            x1={0}
            y1={i * 22}
            x2={320}
            y2={i * 22}
            stroke={gridStroke}
            strokeWidth={1}
          />
        ))}
        {/* Precision geofence ring */}
        <Circle
          cx={160}
          cy={78}
          r={56}
          fill={ringFill}
          stroke={ringStroke}
          strokeWidth={1.8}
        />
        <Circle
          cx={160}
          cy={78}
          r={32}
          fill="none"
          stroke={ringStroke}
          strokeWidth={1}
          strokeDasharray="4 4"
        />
      </Svg>

      {/* Center cobalt pin tile */}
      <View
        style={[
          styles.pinBox,
          { backgroundColor: enabled ? palette.primary : palette.textMuted },
        ]}
      >
        <Ionicons name="location" size={18} color={palette.textOnPrimary} />
      </View>

      {/* Top-left coordinate pill */}
      <View
        style={[
          styles.coordPill,
          { backgroundColor: isDark ? '#1E293B' : '#0F172A' },
        ]}
      >
        <Text style={[styles.pillMonoText, { color: '#FFFFFF' }]}>{coordTag}</Text>
      </View>

      {/* Bottom-right status pill */}
      <View style={[styles.statusPill, { backgroundColor: statusBg }]}>
        <Text style={[styles.pillMonoText, { color: palette.textOnPrimary }]}>{statusTag}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    height: 156,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pinBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coordPill: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusPill: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  pillMonoText: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.5,
  },
});
