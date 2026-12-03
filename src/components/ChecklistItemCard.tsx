import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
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
  FONTS,
  getItemVisualTone,
  RADII,
  softItemShadow,
  type ThemePalette,
} from '../theme/tokens';
import type {
  ActiveCheckEntry,
  ChecklistItem,
  Language,
} from '../types/models';

interface ChecklistItemCardProps {
  item: ChecklistItem;
  entry?: ActiveCheckEntry;
  lang: Language;
  palette: ThemePalette;
  editOrderMode: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  smartTagLabel: string;
  addPhotoLabel: string;
  dismissLabel: string;
  onToggle: () => void;
  onDismissWeather?: () => void;
  onOpenPhotoPicker: () => void;
  onViewPhoto: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onRemove: () => void;
}

export function ChecklistItemCard({
  item,
  entry,
  lang,
  palette,
  editOrderMode,
  canMoveUp,
  canMoveDown,
  smartTagLabel,
  addPhotoLabel,
  dismissLabel,
  onToggle,
  onDismissWeather,
  onOpenPhotoPicker,
  onViewPhoto,
  onMoveUp,
  onMoveDown,
  onEdit,
  onRemove,
}: ChecklistItemCardProps) {
  const checked = Boolean(entry);
  const hasPhoto = Boolean(entry?.photoUri);
  const isWeather = Boolean(item.isWeatherSuggestion);
  const tone = getItemVisualTone(item.icon, palette.mode);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const checkPopAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (checked) {
      checkPopAnim.setValue(0.82);
      Animated.spring(checkPopAnim, {
        toValue: 1,
        friction: 5,
        tension: 180,
        useNativeDriver: true,
      }).start();
    }
  }, [checked, checkPopAnim]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.975,
      friction: 8,
      tension: 240,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 6,
      tension: 200,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={editOrderMode ? undefined : onToggle}
        onPressIn={editOrderMode ? undefined : handlePressIn}
        onPressOut={editOrderMode ? undefined : handlePressOut}
        style={[
          styles.itemCard,
          softItemShadow(palette),
          {
            backgroundColor: checked ? palette.successSoft : palette.surface,
            borderColor: isWeather && !checked ? tone.bg : 'transparent',
            borderWidth: isWeather && !checked ? 1.5 : 0,
          },
        ]}
      >
        {/* Pastel squircle icon tile -> springs into crisp emerald checkmark */}
        <Animated.View
          style={[
            styles.iconTile,
            {
              backgroundColor: checked ? palette.success : tone.bg,
              transform: [{ scale: checkPopAnim }],
            },
          ]}
        >
          {checked ? (
            <Ionicons name="checkmark" size={20} color="#FFFFFF" />
          ) : (
            <Ionicons name={item.icon} size={20} color={tone.tint} />
          )}
        </Animated.View>

        {/* Clean scannable text */}
        <View style={styles.itemBody}>
          <View style={styles.titleRow}>
            <Text
              style={[
                styles.itemTitle,
                {
                  color: palette.text,
                  fontFamily: FONTS.semibold,
                  opacity: checked ? 0.8 : 1,
                },
              ]}
              numberOfLines={2}
            >
              {getLocalizedItemTitle(item, lang)}
            </Text>
          </View>

          {checked && entry ? (
            <View style={styles.checkedMetaLine}>
              <Ionicons name="checkmark-done" size={13} color={palette.success} />
              <Text
                style={[
                  styles.checkedTime,
                  { color: palette.success, fontFamily: FONTS.bold },
                ]}
              >
                {formatTimeHHMM(entry.checkedAt)}
              </Text>
            </View>
          ) : (
            <View style={styles.subRow}>
              {isWeather ? (
                <View style={[styles.weatherPill, { backgroundColor: tone.bg }]}>
                  <Text
                    style={[
                      styles.weatherPillText,
                      { color: tone.tint, fontFamily: FONTS.bold },
                    ]}
                  >
                    {smartTagLabel}
                  </Text>
                </View>
              ) : null}
              <Text
                style={[
                  styles.itemSubtitle,
                  {
                    color: isWeather ? tone.tint : palette.textMuted,
                    fontFamily: isWeather ? FONTS.semibold : FONTS.regular,
                  },
                ]}
                numberOfLines={1}
              >
                {getLocalizedItemSubtitle(item, lang)}
              </Text>
            </View>
          )}
        </View>

        {/* Trailing action: Weather dismiss / Edit controls (with 1-tap remove!) / Photo proof */}
        {isWeather ? (
          <Pressable
            onPress={onDismissWeather}
            hitSlop={10}
            accessibilityLabel={dismissLabel}
            style={[
              styles.trailingCircle,
              { backgroundColor: palette.backgroundSoft },
            ]}
          >
            <Ionicons name="close" size={15} color={palette.textMuted} />
          </Pressable>
        ) : editOrderMode ? (
          <View style={styles.editControls}>
            <Pressable
              onPress={onMoveUp}
              disabled={!canMoveUp}
              style={[
                styles.smallRoundBtn,
                {
                  backgroundColor: palette.backgroundSoft,
                  opacity: canMoveUp ? 1 : 0.3,
                },
              ]}
            >
              <Ionicons name="chevron-up" size={15} color={palette.text} />
            </Pressable>
            <Pressable
              onPress={onMoveDown}
              disabled={!canMoveDown}
              style={[
                styles.smallRoundBtn,
                {
                  backgroundColor: palette.backgroundSoft,
                  opacity: canMoveDown ? 1 : 0.3,
                },
              ]}
            >
              <Ionicons name="chevron-down" size={15} color={palette.text} />
            </Pressable>
            <Pressable
              onPress={onEdit}
              style={[
                styles.smallRoundBtn,
                { backgroundColor: palette.primarySoft },
              ]}
            >
              <Ionicons name="pencil" size={13} color={palette.primary} />
            </Pressable>
            <Pressable
              onPress={onRemove}
              accessibilityLabel={`Remove ${item.title}`}
              style={[
                styles.smallRoundBtn,
                { backgroundColor: palette.dangerSoft },
              ]}
            >
              <Ionicons name="trash-outline" size={14} color={palette.danger} />
            </Pressable>
          </View>
        ) : hasPhoto && entry?.photoUri ? (
          <Pressable
            onPress={onViewPhoto}
            style={[styles.photoThumbBtn, { borderColor: palette.success }]}
          >
            <Image source={{ uri: entry.photoUri }} style={styles.photoThumb} />
          </Pressable>
        ) : (
          <Pressable
            onPress={onOpenPhotoPicker}
            hitSlop={8}
            accessibilityLabel={addPhotoLabel}
            style={[
              styles.trailingCircle,
              { backgroundColor: palette.backgroundSoft },
            ]}
          >
            <Ionicons
              name="camera-outline"
              size={16}
              color={item.isCritical ? palette.primary : palette.textMuted}
            />
          </Pressable>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: 13,
    paddingHorizontal: 13,
    gap: 13,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemBody: {
    flex: 1,
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 15,
    lineHeight: 20,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  weatherPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  weatherPillText: {
    fontSize: 10.5,
  },
  itemSubtitle: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 17,
  },
  checkedMetaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  checkedTime: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  trailingCircle: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoThumbBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 2,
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
  smallRoundBtn: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
