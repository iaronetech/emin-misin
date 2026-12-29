import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getSoundPreset, NOTIFICATION_SOUND_PRESETS } from '../domain/soundCatalog';
import { resolveLocalizedSoundLabels } from '../i18n/localeRegistry';
import { soundAvailable } from '../domain/rewardPacks';
import { useApp } from '../store/AppContext';
import { FONTS, RADII } from '../theme/tokens';
import type { NotificationSoundId } from '../types/models';

interface SoundPickerGridProps {
  variant?: 'full' | 'compact';
}

export function SoundPickerGrid({ variant = 'full' }: SoundPickerGridProps) {
  const {
    palette,
    t,
    state,
    setNotificationSound,
    setItemCheckSoundsEnabled,
  } = useApp();

  const lang = state.preferences.language;
  const selectedSound = state.preferences.notificationSound;
  const available = NOTIFICATION_SOUND_PRESETS.filter((s) => soundAvailable(state.preferences, s.id));
  const [playingId, setPlayingId] = useState<NotificationSoundId | null>(null);
  const [compactOpen, setCompactOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelectSound = (id: NotificationSoundId) => {
    setNotificationSound(id);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (id !== 'silent') {
      setPlayingId(id);
      timerRef.current = setTimeout(() => {
        setPlayingId(null);
      }, 720);
    } else {
      setPlayingId(null);
    }
  };

  if (variant === 'compact') {
    const activePreset = getSoundPreset(selectedSound);
    const activeLabels = resolveLocalizedSoundLabels(activePreset, lang);
    return (
      <View style={styles.compactWrap}>
        <Pressable
          onPress={() => setCompactOpen((v) => !v)}
          accessibilityRole="button"
          accessibilityState={{ expanded: compactOpen }}
          accessibilityLabel={`${t.profile.soundSection}: ${activeLabels.label}`}
          style={({ pressed }) => [
            styles.compactAccordionRow,
            {
              backgroundColor: palette.backgroundSoft,
              borderColor: palette.border,
              opacity: pressed ? 0.82 : 1,
            },
          ]}
        >
          <View style={styles.compactHeader}>
            <Ionicons
              name="volume-high-outline"
              size={14}
              color={palette.textMuted}
            />
            <Text
              style={[
                styles.compactLabel,
                { color: palette.textSecondary, fontFamily: FONTS.semibold },
              ]}
              numberOfLines={1}
            >
              {t.profile.soundSection}
            </Text>
          </View>
          <View style={styles.compactRightCluster}>
            <View
              style={[
                styles.compactActiveBadge,
                { backgroundColor: palette.primarySoft },
              ]}
            >
              <Text style={styles.compactEmoji}>{activePreset.emoji}</Text>
              <Text
                style={[
                  styles.compactActiveText,
                  { color: palette.primary, fontFamily: FONTS.bold },
                ]}
                numberOfLines={1}
              >
                {activeLabels.shortLabel}
              </Text>
            </View>
            <Ionicons
              name={compactOpen ? 'chevron-up' : 'chevron-down'}
              size={15}
              color={palette.textMuted}
            />
          </View>
        </Pressable>

        {compactOpen ? (
          <View style={styles.compactRow}>
            {available.map((preset) => {
              const active = selectedSound === preset.id;
              const playing = playingId === preset.id;
              return (
                <Pressable
                  key={preset.id}
                  onPress={() => handleSelectSound(preset.id)}
                  style={({ pressed }) => [
                    styles.compactPill,
                    {
                      backgroundColor: active
                        ? palette.primary
                        : palette.backgroundSoft,
                      borderColor: playing
                        ? palette.warning
                        : active
                          ? palette.primary
                          : palette.border,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <Text style={styles.compactEmoji}>{preset.emoji}</Text>
                  <Text
                    style={[
                      styles.compactPillText,
                      {
                        color: active ? palette.textOnPrimary : palette.text,
                        fontFamily: active ? FONTS.bold : FONTS.semibold,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {resolveLocalizedSoundLabels(preset, lang).shortLabel}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.fullWrap}>
      <Text
        style={[
          styles.hintText,
          { color: palette.textMuted, fontFamily: FONTS.regular },
        ]}
      >
        {t.profile.soundSectionHint}
      </Text>

      <View style={styles.grid}>
        {available.filter((p) => p.id !== 'silent').map((preset) => {
          const active = selectedSound === preset.id;
          const playing = playingId === preset.id;
          return (
            <Pressable
              key={preset.id}
              onPress={() => handleSelectSound(preset.id)}
              style={({ pressed }) => [
                styles.tile,
                {
                  backgroundColor: active
                    ? palette.primarySoft
                    : palette.backgroundSoft,
                  borderColor: playing
                    ? palette.warning
                    : active
                      ? palette.primary
                      : palette.border,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
            >
              <View style={styles.tileTopRow}>
                <Text style={styles.tileEmoji}>{preset.emoji}</Text>
                <View
                  style={[
                    styles.playBadge,
                    {
                      backgroundColor: active
                        ? palette.primary
                        : palette.surface,
                    },
                  ]}
                >
                  <Ionicons
                    name={playing ? 'volume-high' : 'play'}
                    size={12}
                    color={
                      active ? palette.textOnPrimary : palette.textSecondary
                    }
                  />
                </View>
              </View>
              <Text
                style={[
                  styles.tileTitle,
                  {
                    color: active ? palette.primary : palette.text,
                    fontFamily: FONTS.bold,
                  },
                ]}
                numberOfLines={1}
              >
                {resolveLocalizedSoundLabels(preset, lang).label}
              </Text>
              <Text
                style={[
                  styles.tileDesc,
                  { color: palette.textMuted, fontFamily: FONTS.regular },
                ]}
                numberOfLines={1}
              >
                {resolveLocalizedSoundLabels(preset, lang).desc}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Compact full-width Silent option row */}
      {(() => {
        const silentPreset = NOTIFICATION_SOUND_PRESETS.find(
          (p) => p.id === 'silent'
        );
        if (!silentPreset) return null;
        const active = selectedSound === 'silent';
        return (
          <Pressable
            onPress={() => handleSelectSound('silent')}
            style={({ pressed }) => [
              styles.silentRow,
              {
                backgroundColor: active
                  ? palette.primarySoft
                  : palette.backgroundSoft,
                borderColor: active ? palette.primary : palette.border,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <Text style={styles.silentEmoji}>{silentPreset.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.tileTitle,
                  {
                    color: active ? palette.primary : palette.text,
                    fontFamily: FONTS.bold,
                  },
                ]}
              >
                {resolveLocalizedSoundLabels(silentPreset, lang).label}
              </Text>
              <Text
                style={[
                  styles.tileDesc,
                  { color: palette.textMuted, fontFamily: FONTS.regular },
                ]}
              >
                {resolveLocalizedSoundLabels(silentPreset, lang).desc}
              </Text>
            </View>
            <View
              style={[
                styles.playBadge,
                {
                  backgroundColor: active ? palette.primary : palette.surface,
                },
              ]}
            >
              <Ionicons
                name="volume-mute-outline"
                size={13}
                color={active ? palette.textOnPrimary : palette.textSecondary}
              />
            </View>
          </Pressable>
        );
      })()}

      {/* Smart per-item check sound toggle */}
      <View
        style={[
          styles.smartToggleRow,
          {
            backgroundColor: palette.backgroundSoft,
            borderColor: palette.border,
          },
        ]}
      >
        <View style={{ flex: 1, gap: 2 }}>
          <Text
            style={[
              styles.smartToggleTitle,
              { color: palette.text, fontFamily: FONTS.semibold },
            ]}
          >
            {t.profile.itemCheckSoundsLabel}
          </Text>
          <Text
            style={[
              styles.smartToggleDesc,
              { color: palette.textMuted, fontFamily: FONTS.regular },
            ]}
          >
            {t.profile.itemCheckSoundsDesc}
          </Text>
        </View>
        <Switch
          value={state.preferences.itemCheckSoundsEnabled}
          onValueChange={setItemCheckSoundsEnabled}
          trackColor={{ false: palette.borderStrong, true: palette.primary }}
          thumbColor={state.preferences.itemCheckSoundsEnabled ? palette.textOnPrimary : '#FFFFFF'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fullWrap: {
    gap: 10,
  },
  hintText: {
    fontSize: 12,
    lineHeight: 17,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tile: {
    flexBasis: '46%',
    flexGrow: 1,
    borderRadius: RADII.md,
    borderWidth: 1.25,
    paddingHorizontal: 11,
    paddingVertical: 10,
    gap: 3,
  },
  silentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADII.md,
    borderWidth: 1.25,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  silentEmoji: {
    fontSize: 18,
  },
  tileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  tileEmoji: {
    fontSize: 18,
  },
  playBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  tileDesc: {
    fontSize: 11,
    lineHeight: 15,
  },
  smartToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 2,
  },
  smartToggleTitle: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  smartToggleDesc: {
    fontSize: 11.5,
    lineHeight: 16,
  },
  compactWrap: {
    gap: 8,
  },
  compactAccordionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  compactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flex: 1,
    flexShrink: 1,
  },
  compactRightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 0,
  },
  compactActiveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  compactActiveText: {
    fontSize: 11.5,
  },
  compactLabel: {
    fontSize: 11.5,
  },
  compactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  compactPill: {
    height: 32,
    borderRadius: RADII.pill,
    borderWidth: 1,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  compactEmoji: {
    fontSize: 13,
  },
  compactPillText: {
    fontSize: 11.5,
  },
});
