import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { formatTimeHHMM } from '../domain/logic';
import { isNativeWidgetRuntimeAvailable } from '../services/widgets';
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import { BrandLogo } from './BrandLogo';

export function WidgetPreviewCard() {
  const {
    palette,
    t,
    state,
    widgetSnapshot,
    setWidgetShowWeatherHint,
    syncWidgetNow,
  } = useApp();

  const [previewTab, setPreviewTab] = useState<'lock' | 'home'>(Platform.OS === 'android' ? 'home' : 'lock');
  const nativeAvailable = isNativeWidgetRuntimeAvailable() && state.widget.enabled;
  const isChecked = widgetSnapshot.status === 'checked';
  const nowClock = formatTimeHHMM(new Date().toISOString());

  return (
    <View
      style={[
        styles.card,
        cardShadow(palette),
        { backgroundColor: palette.surface, borderColor: palette.border },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}>
          <Ionicons name="phone-portrait-outline" size={18} color={palette.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: palette.text }]}>
            {Platform.OS === 'android' ? t.widget.tabHomeScreen : t.widget.cardTitle}
          </Text>
          <Text style={[styles.subtitle, { color: palette.textMuted }]}>
            {t.widget.cardSubtitle}
          </Text>
        </View>
        <View
          style={[
            styles.runtimePill,
            {
              backgroundColor: nativeAvailable
                ? palette.successSoft
                : palette.primarySoft,
            },
          ]}
        >
          <Text
            style={[
              styles.runtimePillText,
              { color: nativeAvailable ? palette.success : palette.primary },
            ]}
          >
            {nativeAvailable ? t.widget.badgeNative : t.widget.badgeLivePreview}
          </Text>
        </View>
      </View>

      {/* Switch between Lock Screen & Home Screen preview */}
      <View
        style={[
          styles.tabsBar,
          { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
        ]}
      >
        {(
          [
            { id: 'lock', label: t.widget.tabLockScreen, icon: 'lock-closed-outline' as const },
            { id: 'home', label: t.widget.tabHomeScreen, icon: 'apps-outline' as const },
          ] as const
        ).filter((tab) => Platform.OS !== 'android' || tab.id === 'home').map((tab) => {
          const active = previewTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => setPreviewTab(tab.id)}
              style={[
                styles.tabBtn,
                active && { backgroundColor: palette.primary },
              ]}
            >
              <Ionicons
                name={tab.icon}
                size={14}
                color={active ? palette.textOnPrimary : palette.textSecondary}
              />
              <Text
                style={[
                  styles.tabText,
                  { color: active ? palette.textOnPrimary : palette.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* LIVE WIDGET MOCKUP */}
      {previewTab === 'lock' ? (
        <View style={styles.lockScreenStage}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 360 190"
            preserveAspectRatio="none"
            style={styles.lockBgSvg}
          >
            <Defs>
              <LinearGradient id="lockGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#0B1120" />
                <Stop offset="55%" stopColor="#162344" />
                <Stop offset="100%" stopColor="#0F172A" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="360" height="190" fill="url(#lockGrad)" />
            <Circle cx="180" cy="40" r="85" fill="rgba(59, 130, 246, 0.14)" />
            <Circle cx="320" cy="170" r="70" fill="rgba(16, 185, 129, 0.08)" />
          </Svg>
          {/* Inline Lock Screen Widget above the clock */}
          <View style={styles.lockInlinePill}>
            <Ionicons
              name={isChecked ? 'checkmark-circle' : 'shield-outline'}
              size={13}
              color="#93C5FD"
            />
            <Text style={styles.lockInlineText}>
              {widgetSnapshot.lockScreenCompact}
            </Text>
          </View>

          <Text style={styles.lockClock}>{nowClock}</Text>

          {/* Circular + Rectangular Lock Screen Widgets Row */}
          <View style={styles.lockWidgetsRow}>
            <View style={styles.lockCircular}>
              <Ionicons
                name={isChecked ? 'checkmark-circle' : 'lock-closed-outline'}
                size={16}
                color={isChecked ? '#34D399' : '#CBD5E1'}
              />
              <Text style={styles.lockCircularCount}>
                {widgetSnapshot.checkedCount}/{widgetSnapshot.totalCount}
              </Text>
            </View>

            <View style={styles.lockRectangular}>
              <View style={styles.lockRectHeader}>
                <Ionicons
                  name={isChecked ? 'checkmark-circle' : 'shield-checkmark-outline'}
                  size={13}
                  color={isChecked ? '#34D399' : '#93C5FD'}
                />
                <Text style={styles.lockRectTitle}>
                  {widgetSnapshot.appName}
                </Text>
              </View>
              <Text style={styles.lockRectMain} numberOfLines={1}>
                {widgetSnapshot.lockScreenDetail}
              </Text>
              <Text style={styles.lockRectSub} numberOfLines={1}>
                {widgetSnapshot.weatherHint || widgetSnapshot.scenarioName}
              </Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.homeWidgetsWrap}>
          {/* Home Screen Medium Widget (4x2) */}
          <View
            style={[
              styles.homeWidgetMedium,
              {
                backgroundColor: isChecked
                  ? palette.successSoft
                  : palette.backgroundSoft,
                borderColor: isChecked ? palette.success : palette.borderStrong,
              },
            ]}
          >
            <View style={styles.homeWidgetTop}>
              <View style={styles.homeWidgetBrand}>
                <BrandLogo size={24} />
                <Text
                  style={[
                    styles.homeWidgetBrandText,
                    { color: palette.primary, fontFamily: FONTS.display },
                  ]}
                >
                  {widgetSnapshot.appName}
                </Text>
              </View>
              <View
                style={[
                  styles.homeWidgetChip,
                  { backgroundColor: palette.surface },
                ]}
              >
                <Text style={[styles.homeWidgetChipText, { color: palette.textSecondary }]}>
                  {widgetSnapshot.scenarioName}
                </Text>
              </View>
            </View>

            <Text style={[styles.homeWidgetHeadline, { color: palette.text }]}>
              {widgetSnapshot.headline}
            </Text>
            <Text style={[styles.homeWidgetSubline, { color: palette.textSecondary }]}>
              {widgetSnapshot.subline}
            </Text>

            {widgetSnapshot.weatherHint ? (
              <View
                style={[
                  styles.homeWidgetWeatherPill,
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <Text style={[styles.homeWidgetWeatherText, { color: palette.primary }]}>
                  {widgetSnapshot.weatherHint}
                </Text>
              </View>
            ) : null}
          </View>

          {/* Home Screen Small Widget (2x2) side pill */}
          <View style={styles.homeSmallRow}>
            <View
              style={[
                styles.homeWidgetSmall,
                {
                  backgroundColor: isChecked
                    ? palette.primary
                    : palette.backgroundSoft,
                  borderColor: isChecked ? palette.primary : palette.borderStrong,
                },
              ]}
            >
              <Text
                style={[
                  styles.smallWidgetBrand,
                  { color: isChecked ? palette.textOnPrimary : palette.primary },
                ]}
              >
                {widgetSnapshot.appName}
              </Text>
              <Text
                style={[
                  styles.smallWidgetBig,
                  { color: isChecked ? palette.textOnPrimary : palette.text },
                ]}
              >
                {isChecked && widgetSnapshot.completedTime
                  ? `✓ ${widgetSnapshot.completedTime}`
                  : `${widgetSnapshot.checkedCount}/${widgetSnapshot.totalCount}`}
              </Text>
              <Text
                style={[
                  styles.smallWidgetFoot,
                  { color: isChecked ? palette.textOnPrimary : palette.textSecondary },
                ]}
                numberOfLines={2}
              >
                {widgetSnapshot.subline}
              </Text>
            </View>

            <View style={{ flex: 1, justifyContent: 'center', gap: 6 }}>
              <Text style={[styles.smallInfoTitle, { color: palette.text }]}>
                {t.widget.instantReliefTitle}
              </Text>
              <Text style={[styles.smallInfoDesc, { color: palette.textSecondary }]}>
                {Platform.OS === 'android' ? t.widget.tabHomeScreen : t.widget.instantReliefDesc}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Weather hint inside widget toggle */}
      <View
        style={[
          styles.optionRow,
          { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
        ]}
      >
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={[styles.optionTitle, { color: palette.text }]}>
            {t.widget.showWeatherLabel}
          </Text>
          <Text style={[styles.optionDesc, { color: palette.textMuted }]}>
            {t.widget.showWeatherDesc}
          </Text>
        </View>
        <Switch
          accessibilityLabel={t.widget.showWeatherLabel}
          value={state.widget.showWeatherHint}
          onValueChange={setWidgetShowWeatherHint}
          trackColor={{ false: palette.borderStrong, true: palette.primary }}
          thumbColor={state.widget.showWeatherHint ? palette.textOnPrimary : '#FFFFFF'}
        />
      </View>

      {/* Sync button + platform setup note */}
      {nativeAvailable && <View style={styles.footerRow}>
        <Pressable
          accessibilityRole="button"
          onPress={syncWidgetNow}
          style={[styles.syncBtn, { backgroundColor: palette.primarySoft }]}
        >
          <Ionicons name="sync-outline" size={16} color={palette.primary} />
          <Text style={[styles.syncBtnText, { color: palette.primary }]}>
            {t.widget.syncNow}
          </Text>
        </Pressable>
        {state.widget.lastSyncedAt ? (
          <Text style={[styles.syncedTime, { color: palette.textMuted }]}>
            {t.widget.lastSynced(formatTimeHHMM(state.widget.lastSyncedAt))}
          </Text>
        ) : null}
      </View>}

      <Text style={[styles.setupHint, { color: palette.textMuted }]}>
        {t.widget.setupHint}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.xl,
    padding: 18,
    gap: 13,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconPill: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  runtimePill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  runtimePillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  tabsBar: {
    flexDirection: 'row',
    borderRadius: RADII.pill,
    borderWidth: 1,
    padding: 3,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    height: 34,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  lockScreenStage: {
    borderRadius: RADII.lg,
    backgroundColor: '#0A1C1A',
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  lockBgSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  lockInlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  lockInlineText: {
    color: '#E7FAF4',
    fontSize: 12,
    fontWeight: '600',
  },
  lockClock: {
    color: '#FFFFFF',
    fontSize: 44,
    fontWeight: '700',
    letterSpacing: 1,
    fontVariant: ['tabular-nums'],
    lineHeight: 50,
  },
  lockWidgetsRow: {
    width: '100%',
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  lockCircular: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(110, 231, 183, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  lockCircularCount: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  lockRectangular: {
    flex: 1,
    borderRadius: RADII.md,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 12,
    paddingVertical: 9,
    justifyContent: 'center',
    gap: 2,
  },
  lockRectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  lockRectTitle: {
    color: '#A5F3DC',
    fontSize: 11.5,
    fontWeight: '700',
  },
  lockRectMain: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  lockRectSub: {
    color: '#C7DCD7',
    fontSize: 11.5,
  },
  homeWidgetsWrap: {
    gap: 10,
  },
  homeWidgetMedium: {
    borderRadius: RADII.lg,
    borderWidth: 1.3,
    padding: 14,
    gap: 6,
  },
  homeWidgetTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  homeWidgetBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  homeWidgetBrandText: {
    fontSize: 14,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  homeWidgetChip: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  homeWidgetChipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  homeWidgetHeadline: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 2,
  },
  homeWidgetSubline: {
    fontSize: 13,
    fontWeight: '600',
  },
  homeWidgetWeatherPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
    borderWidth: 1,
    marginTop: 4,
  },
  homeWidgetWeatherText: {
    fontSize: 12,
    fontWeight: '700',
  },
  homeSmallRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  homeWidgetSmall: {
    width: 138,
    height: 128,
    borderRadius: RADII.lg,
    borderWidth: 1.3,
    padding: 12,
    justifyContent: 'space-between',
  },
  smallWidgetBrand: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  smallWidgetBig: {
    fontSize: 21,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  smallWidgetFoot: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
  },
  smallInfoTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  smallInfoDesc: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 12,
  },
  optionTitle: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  optionDesc: {
    fontSize: 11.5,
    marginTop: 2,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  syncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: RADII.pill,
  },
  syncBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  syncedTime: {
    fontSize: 12,
    fontWeight: '600',
  },
  setupHint: {
    fontSize: 11.5,
    lineHeight: 16,
  },
});
