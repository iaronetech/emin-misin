import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  formatTimeHHMM,
  getLocalizedItemSubtitle,
  getLocalizedItemTitle,
} from '../domain/logic';
import {
  formatReminderBadge,
  isReminderSupportedItem,
} from '../domain/itemReminderLogic';
import {
  formatCountdownRemaining,
  getRemainingCountdownMs,
  isCountdownSupportedItem,
  isQuickMessageItem,
} from '../domain/smartFeaturesLogic';
import { getItemEmoji } from '../domain/wittyCopy';
import { toLocaleUpper } from '../i18n/languages';
import { getLocalePack } from '../i18n/localeRegistry';
import {
  formatLocationSummary,
  isLocationCaptureItem,
  openLocationInMaps,
} from '../services/parkingLocation';
import { FONTS, RADII, type ThemePalette } from '../theme/tokens';
import type {
  ActiveCheckEntry,
  ChecklistItem,
  ItemCountdownTimer,
  ItemReminderConfig,
  Language,
  SavedLocationProof,
} from '../types/models';

interface ChecklistItemCardProps {
  item: ChecklistItem;
  entry?: ActiveCheckEntry;
  reminder?: ItemReminderConfig;
  countdown?: ItemCountdownTimer;
  countdownNowMs?: number;
  staleParkingLocation?: SavedLocationProof | null;
  lang: Language;
  palette: ThemePalette;
  subtitleOverride?: string;
  editOrderMode: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  isLast?: boolean;
  smartTagLabel: string;
  criticalLabel: string;
  addPhotoLabel: string;
  dismissLabel: string;
  onToggle: () => void;
  onRetryLocation?: () => void;
  onOpenReminder?: () => void;
  onOpenCountdown?: () => void;
  onOpenQuickMessage?: () => void;
  onDismissWeather?: () => void;
  onOpenPhotoPicker: () => void;
  onViewPhoto: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onToggleCritical?: () => void;
  onEdit: () => void;
  onRemove: () => void;
}

/**
 * Design 3 — Neo-Swiss Precision Table Row:
 * Crisp square checkbox toggle, clean hairline divider, signal-red KRİTİK badge,
 * cobalt HAVA tag, miniature square proof photo, and right-aligned monospace timestamp.
 */
export function ChecklistItemCard({
  item,
  entry,
  reminder,
  countdown,
  countdownNowMs,
  staleParkingLocation,
  lang,
  palette,
  subtitleOverride,
  editOrderMode,
  canMoveUp,
  canMoveDown,
  isLast = false,
  smartTagLabel,
  criticalLabel,
  addPhotoLabel,
  dismissLabel,
  onToggle,
  onRetryLocation,
  onOpenReminder,
  onOpenCountdown,
  onOpenQuickMessage,
  onDismissWeather,
  onOpenPhotoPicker,
  onViewPhoto,
  onMoveUp,
  onMoveDown,
  onToggleCritical,
  onEdit,
  onRemove,
}: ChecklistItemCardProps) {
  const checked = Boolean(entry);
  const hasPhoto = Boolean(entry?.photoUri);
  const isWeather = Boolean(item.isWeatherSuggestion);
  const isSmart = Boolean(item.isSmartAlert);
  const isDynamic = isWeather || isSmart;
  const capturesLoc = isLocationCaptureItem(item);
  const supportsRem = isReminderSupportedItem(item);
  const supportsCountdown = isCountdownSupportedItem(item);
  const supportsQuickMsg = isQuickMessageItem(item);
  const reminderBadge = Platform.OS === 'web' ? null : formatReminderBadge(reminder, lang);
  const remainingCountdownMs = getRemainingCountdownMs(
    countdown,
    countdownNowMs
  );
  const hasRunningCountdown = Boolean(countdown && remainingCountdownMs > 0);
  const emoji = getItemEmoji(item);
  const subtitleText = subtitleOverride ?? getLocalizedItemSubtitle(item, lang);

  const [checkPopAnim] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (checked) {
      checkPopAnim.setValue(0.8);
      Animated.spring(checkPopAnim, {
        toValue: 1,
        friction: 6,
        tension: 210,
        useNativeDriver: Platform.OS !== 'web',
      }).start();
    }
  }, [checked, checkPopAnim]);

  return (
    <Pressable
      onPress={editOrderMode ? undefined : onToggle}
      accessibilityRole={editOrderMode ? undefined : 'checkbox'}
      aria-checked={editOrderMode ? undefined : checked}
      // React Native Web handles Enter for a checkbox but reserves Space for buttons.
      onKeyDown={Platform.OS === 'web' && !editOrderMode ? (event) => {
        if (event.nativeEvent.key !== ' ' || event.target !== event.currentTarget) return;
        event.preventDefault();
        if (!event.nativeEvent.repeat) onToggle();
      } : undefined}
      accessibilityState={editOrderMode ? undefined : { checked }}
      accessibilityLabel={`${getLocalizedItemTitle(item, lang)}${
        item.isCritical ? `, ${criticalLabel}` : ''
      }`}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: checked ? palette.successSoft : palette.surface,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: palette.border,
          opacity: pressed && !editOrderMode ? 0.88 : 1,
        },
      ]}
    >
      {/* Sharp square Swiss checkbox */}
      <Animated.View
        style={[
          styles.checkbox,
          {
            backgroundColor: checked ? palette.success : 'transparent',
            borderColor: checked ? palette.success : palette.textMuted,
            transform: [{ scale: checkPopAnim }],
          },
        ]}
      >
        {checked ? <Ionicons name="checkmark" size={16} color={palette.textOnPrimary} /> : null}
      </Animated.View>

      {/* Main item label & subtle secondary hint */}
      <View style={styles.itemBody}>
        {!checked && isDynamic ? (
          <View style={styles.eyebrowRow}>
            <View
              style={[
                styles.microTag,
                { backgroundColor: palette.primarySoftStrong },
              ]}
            >
              <Text style={[styles.microTagText, { color: palette.primary }]}>
                {toLocaleUpper(smartTagLabel, lang)}
              </Text>
            </View>
            {item.isCritical ? (
              <View
                style={[
                  styles.microTag,
                  { backgroundColor: palette.dangerSoft },
                ]}
              >
                <Text style={[styles.microTagText, { color: palette.danger }]}>
                  {toLocaleUpper(criticalLabel, lang)}
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}

        <Text
          style={[
            styles.itemTitle,
            {
              color: checked ? palette.textSecondary : palette.text,
              fontFamily: FONTS.displaySemi,
            },
          ]}
          numberOfLines={3}
        >
          {getLocalizedItemTitle(item, lang)} {emoji}
        </Text>

        {!checked && subtitleText ? (
          <Text
            style={[
              styles.itemSubtitle,
              {
                color: isDynamic ? palette.primary : palette.textMuted,
                fontFamily: FONTS.regular,
              },
            ]}
            numberOfLines={3}
          >
            {subtitleText}
          </Text>
        ) : null}

        {isSmart && staleParkingLocation && !editOrderMode ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              void openLocationInMaps(staleParkingLocation, lang);
            }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.locChip,
              {
                backgroundColor: palette.primarySoft,
                borderColor: palette.primarySoftStrong,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <Ionicons name="location" size={12} color={palette.primary} />
            <Text
              style={[styles.locChipText, { color: palette.primary }]}
              numberOfLines={1}
            >
              {formatLocationSummary(staleParkingLocation)} ·{' '}
              {getLocalePack(lang).dynamic.misc.openMap}
            </Text>
          </Pressable>
        ) : null}

        {checked && entry?.locationStatus === 'capturing' ? (
          <View style={styles.locStatusRow}>
            <ActivityIndicator size="small" color={palette.primary} />
            <Text style={[styles.locStatusText, { color: palette.primary }]}>
              {getLocalePack(lang).dynamic.misc.savingParkingGps}
            </Text>
          </View>
        ) : checked && entry?.location ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              void openLocationInMaps(entry.location!, lang);
            }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.locChip,
              {
                backgroundColor: palette.primarySoft,
                borderColor: palette.primarySoftStrong,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <Ionicons name="location" size={12} color={palette.primary} />
            <Text
              style={[styles.locChipText, { color: palette.primary }]}
              numberOfLines={1}
            >
              {formatLocationSummary(entry.location)} ·{' '}
              {getLocalePack(lang).dynamic.misc.openMap}
            </Text>
          </Pressable>
        ) : checked &&
          (entry?.locationStatus === 'denied' || entry?.locationStatus === 'error') ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              onRetryLocation?.();
            }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.locChip,
              {
                backgroundColor: palette.warningSoft,
                borderColor: palette.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Ionicons name="location-outline" size={12} color={palette.warning} />
            <Text
              style={[styles.locChipText, { color: palette.warning }]}
              numberOfLines={1}
            >
              {entry.locationStatus === 'denied'
                ? getLocalePack(lang).dynamic.misc.locationDeniedRetry
                : getLocalePack(lang).dynamic.misc.locationErrorRetry}
            </Text>
          </Pressable>
        ) : null}

        {supportsRem && !editOrderMode && onOpenReminder ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              onOpenReminder();
            }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.locChip,
              {
                backgroundColor: reminderBadge
                  ? palette.primarySoft
                  : palette.backgroundSoft,
                borderColor: reminderBadge
                  ? palette.primarySoftStrong
                  : palette.border,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <Ionicons
              name={reminderBadge ? 'alarm' : 'alarm-outline'}
              size={12}
              color={reminderBadge ? palette.primary : palette.textSecondary}
            />
            <Text
              style={[
                styles.locChipText,
                {
                  color: reminderBadge ? palette.primary : palette.textSecondary,
                },
              ]}
              numberOfLines={1}
            >
              {reminderBadge ??
                getLocalePack(lang).dynamic.misc.setHourlyReminder}
            </Text>
          </Pressable>
        ) : null}

        {supportsCountdown && !editOrderMode && onOpenCountdown ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              onOpenCountdown();
            }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.locChip,
              {
                backgroundColor: hasRunningCountdown
                  ? palette.warningSoft
                  : palette.backgroundSoft,
                borderColor: hasRunningCountdown
                  ? palette.warning
                  : palette.border,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <Ionicons
              name={hasRunningCountdown ? 'timer' : 'timer-outline'}
              size={12}
              color={hasRunningCountdown ? palette.warning : palette.textSecondary}
            />
            <Text
              style={[
                styles.locChipText,
                {
                  color: hasRunningCountdown
                    ? palette.warning
                    : palette.textSecondary,
                  fontFamily: hasRunningCountdown
                    ? FONTS.monoBold
                    : FONTS.displaySemi,
                },
              ]}
              numberOfLines={1}
            >
              {hasRunningCountdown
                ? `${formatCountdownRemaining(remainingCountdownMs, lang)} ${
                    getLocalePack(lang).dynamic.misc.countdownLeft
                  }`
                : getLocalePack(lang).dynamic.misc.setTimer}
            </Text>
          </Pressable>
        ) : null}

        {supportsQuickMsg && !editOrderMode && onOpenQuickMessage ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              onOpenQuickMessage();
            }}
            hitSlop={4}
            style={({ pressed }) => [
              styles.locChip,
              {
                backgroundColor: palette.primarySoft,
                borderColor: palette.primarySoftStrong,
                opacity: pressed ? 0.78 : 1,
              },
            ]}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={12}
              color={palette.primary}
            />
            <Text
              style={[styles.locChipText, { color: palette.primary }]}
              numberOfLines={1}
            >
              {getLocalePack(lang).dynamic.misc.sendQuickText}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {/* Right-aligned metadata, badges, photo proof & timestamps */}
      {editOrderMode && !isDynamic ? (
        <View style={styles.editControls}>
          {onToggleCritical ? (
            <Pressable
              onPress={onToggleCritical}
              accessibilityLabel={
                item.isCritical
                  ? `${item.title} kritik işaretini kaldır`
                  : `${item.title} kritik yap`
              }
              style={[
                styles.smallBtn,
                {
                  backgroundColor: item.isCritical
                    ? palette.dangerSoft
                    : palette.backgroundSoft,
                  borderColor: item.isCritical ? palette.danger : palette.border,
                },
              ]}
            >
              <Ionicons
                name={item.isCritical ? 'flash' : 'flash-outline'}
                size={13}
                color={item.isCritical ? palette.danger : palette.textMuted}
              />
            </Pressable>
          ) : null}
          <Pressable
            onPress={onMoveUp}
            disabled={!canMoveUp}
            style={[
              styles.smallBtn,
              {
                backgroundColor: palette.backgroundSoft,
                borderColor: palette.border,
                opacity: canMoveUp ? 1 : 0.3,
              },
            ]}
          >
            <Ionicons name="chevron-up" size={14} color={palette.text} />
          </Pressable>
          <Pressable
            onPress={onMoveDown}
            disabled={!canMoveDown}
            style={[
              styles.smallBtn,
              {
                backgroundColor: palette.backgroundSoft,
                borderColor: palette.border,
                opacity: canMoveDown ? 1 : 0.3,
              },
            ]}
          >
            <Ionicons name="chevron-down" size={14} color={palette.text} />
          </Pressable>
          <Pressable
            onPress={onEdit}
            style={[
              styles.smallBtn,
              { backgroundColor: palette.primarySoft, borderColor: palette.primarySoftStrong },
            ]}
          >
            <Ionicons name="pencil" size={12} color={palette.primary} />
          </Pressable>
          <Pressable
            onPress={onRemove}
            accessibilityLabel={`Remove ${item.title}`}
            style={[
              styles.smallBtn,
              { backgroundColor: palette.dangerSoft, borderColor: palette.dangerSoft },
            ]}
          >
            <Ionicons name="trash-outline" size={13} color={palette.danger} />
          </Pressable>
        </View>
      ) : (
        <View style={styles.rightCluster}>
          {!checked && !isDynamic && item.isCritical ? (
            <View
              style={[
                styles.microTag,
                { backgroundColor: palette.dangerSoft },
              ]}
            >
              <Text style={[styles.microTagText, { color: palette.danger }]}>
                {toLocaleUpper(criticalLabel, lang)}
              </Text>
            </View>
          ) : null}

          {!checked && capturesLoc ? (
            <View
              style={[
                styles.microTag,
                { backgroundColor: palette.primarySoftStrong },
              ]}
            >
              <Text style={[styles.microTagText, { color: palette.primary }]}>
                GPS
              </Text>
            </View>
          ) : null}

          {isDynamic && !checked ? (
            <Pressable
              onPress={onDismissWeather}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={dismissLabel}
              style={[
                styles.iconMiniBtn,
                { backgroundColor: palette.backgroundSoft },
              ]}
            >
              <Ionicons name="close" size={14} color={palette.textMuted} />
            </Pressable>
          ) : hasPhoto && entry?.photoUri ? (
            <Pressable
              onPress={onViewPhoto}
              accessibilityRole="button"
              accessibilityLabel={getLocalePack(lang).ui.home.viewPhoto + ' · ' + getLocalizedItemTitle(item, lang)}
              style={[
                styles.photoThumbBtn,
                { borderColor: palette.borderStrong },
              ]}
            >
              <Image source={{ uri: entry.photoUri }} style={styles.photoThumb} />
            </Pressable>
          ) : (
            <Pressable
              onPress={onOpenPhotoPicker}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={addPhotoLabel + ' · ' + getLocalizedItemTitle(item, lang)}
              style={styles.cameraBtn}
            >
              <Ionicons
                name="camera-outline"
                size={16}
                color={
                  checked
                    ? palette.textMuted
                    : item.isCritical
                      ? palette.textSecondary
                      : palette.textMuted
                }
              />
            </Pressable>
          )}

          {checked && entry ? (
            <Text style={[styles.checkedTime, { color: palette.success }]}>
              {formatTimeHHMM(entry.checkedAt)}
            </Text>
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  itemBody: {
    flex: 1,
    gap: 2,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  itemTitle: {
    fontSize: 14.5,
    lineHeight: 19,
    letterSpacing: -0.2,
  },
  itemSubtitle: {
    fontSize: 11.5,
    lineHeight: 15,
  },
  locStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  locStatusText: {
    fontFamily: FONTS.medium,
    fontSize: 11,
  },
  locChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    marginTop: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
    borderWidth: 1,
    maxWidth: '100%',
  },
  locChipText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 11,
    flexShrink: 1,
  },
  rightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  microTag: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
  },
  microTagText: {
    fontFamily: FONTS.monoBold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  checkedTime: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
    minWidth: 38,
    textAlign: 'right',
  },
  cameraBtn: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconMiniBtn: {
    width: 26,
    height: 26,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoThumbBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    overflow: 'hidden',
  },
  photoThumb: {
    width: '100%',
    height: '100%',
  },
  editControls: {
    flexDirection: 'row',
    gap: 4,
  },
  smallBtn: {
    width: 27,
    height: 27,
    borderRadius: RADII.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
