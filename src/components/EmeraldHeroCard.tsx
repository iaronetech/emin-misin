import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { cardShadow, FONTS, RADII, type ThemePalette } from '../theme/tokens';
import { ProgressRing } from './ProgressRing';

interface EmeraldHeroCardProps {
  palette: ThemePalette;
  scenarioLabel: string;
  motto: string;
  checkedCount: number;
  totalCount: number;
  allChecked: boolean;
  customizeLabel: string;
  addLabel: string;
  checkAllLabel: string;
  onCustomize: () => void;
  onAddItem: () => void;
  onCheckAll: () => void;
}

/**
 * Sculptural deep-emerald gradient hero card echoing the sunlit doorway arch
 * aesthetic of the "Emin misin?" brand, paired with a luminous progress ring.
 */
export function EmeraldHeroCard({
  palette,
  scenarioLabel,
  motto,
  checkedCount,
  totalCount,
  allChecked,
  customizeLabel,
  addLabel,
  checkAllLabel,
  onCustomize,
  onAddItem,
  onCheckAll,
}: EmeraldHeroCardProps) {
  const progress = totalCount > 0 ? checkedCount / totalCount : 0;
  const isDark = palette.mode === 'dark';

  const gradStart = allChecked
    ? isDark
      ? '#113A2F'
      : '#12694E'
    : isDark
      ? '#122926'
      : '#0B463E';
  const gradEnd = allChecked
    ? isDark
      ? '#1A5444'
      : '#1B8C68'
    : isDark
      ? '#1C443D'
      : '#166C5F';

  return (
    <View style={[styles.shell, cardShadow(palette)]}>
      {/* Vector gradient + subtle doorway arch & sunlit orb decoration */}
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 380 154"
        preserveAspectRatio="none"
        style={styles.bgSvg}
      >
        <Defs>
          <LinearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={gradStart} />
            <Stop offset="100%" stopColor={gradEnd} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="380" height="154" fill="url(#heroGrad)" />
        {/* Soft architectural doorway arch glow */}
        <Path
          d="M275 154 V62 C275 30 302 10 332 10 C362 10 380 30 380 62 V154 Z"
          fill="rgba(255, 255, 255, 0.06)"
        />
        <Circle cx="344" cy="30" r="52" fill="rgba(167, 243, 208, 0.08)" />
        <Circle cx="30" cy="145" r="58" fill="rgba(255, 255, 255, 0.04)" />
      </Svg>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.leftText}>
            <View style={styles.eyebrowPill}>
              <View style={styles.eyebrowDot} />
              <Text
                style={[styles.eyebrowText, { fontFamily: FONTS.bold }]}
                numberOfLines={1}
              >
                {scenarioLabel.toUpperCase()}
              </Text>
            </View>

            <Text style={[styles.motto, { fontFamily: FONTS.display }]}>
              {motto}
            </Text>
          </View>

          <ProgressRing
            progress={progress}
            size={60}
            strokeWidth={5.5}
            trackColor="rgba(255, 255, 255, 0.16)"
            progressColor="#A7F3D0"
            label={`${checkedCount}/${totalCount}`}
            labelColor="#FFFFFF"
          />
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={onCustomize}
            style={({ pressed }) => [
              styles.glassPill,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Ionicons name="options-outline" size={13} color="#ECFDF5" />
            <Text style={[styles.glassPillText, { fontFamily: FONTS.bold }]}>
              {customizeLabel}
            </Text>
          </Pressable>

          <Pressable
            onPress={onAddItem}
            style={({ pressed }) => [
              styles.glassPill,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Ionicons name="add" size={15} color="#ECFDF5" />
            <Text style={[styles.glassPillText, { fontFamily: FONTS.semibold }]}>
              {addLabel}
            </Text>
          </Pressable>

          {!allChecked && totalCount > 0 ? (
            <Pressable
              onPress={onCheckAll}
              hitSlop={6}
              style={styles.checkAllBtn}
            >
              <Text style={[styles.checkAllText, { fontFamily: FONTS.bold }]}>
                {checkAllLabel}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: RADII.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  bgSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  content: {
    padding: 18,
    gap: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  leftText: {
    flex: 1,
    gap: 7,
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: RADII.pill,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6EE7B7',
  },
  eyebrowText: {
    color: '#D1FAE5',
    fontSize: 10,
    letterSpacing: 0.9,
  },
  motto: {
    color: '#FAF8F3',
    fontSize: 18,
    lineHeight: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  glassPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 11,
    paddingVertical: 6.5,
    borderRadius: RADII.pill,
  },
  glassPillText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  checkAllBtn: {
    marginLeft: 'auto',
    paddingHorizontal: 6,
    paddingVertical: 5,
  },
  checkAllText: {
    color: '#A7F3D0',
    fontSize: 12,
  },
});
