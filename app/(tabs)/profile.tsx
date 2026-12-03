import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SoundPickerGrid } from '../../src/components/SoundPickerGrid';
import { useApp } from '../../src/store/AppContext';
import { cardShadow, RADII, SERIF_FONT } from '../../src/theme/tokens';
import type { PhotoRetentionDays, ThemeMode } from '../../src/types/models';

export default function ProfileScreen() {
  const {
    palette,
    t,
    state,
    stats,
    setThemeMode,
    setLanguage,
    setNotificationTone,
    setPhotoRetentionDays,
    setUserName,
    replayOnboarding,
    clearHistory,
  } = useApp();

  const [nameInput, setNameInput] = useState(state.preferences.userName);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  useEffect(() => {
    setNameInput(state.preferences.userName);
  }, [state.preferences.userName]);

  const themeOptions: {
    mode: ThemeMode;
    label: string;
    icon: 'sunny-outline' | 'moon-outline' | 'phone-portrait-outline';
  }[] = [
    { mode: 'light', label: t.profile.themeLight, icon: 'sunny-outline' },
    { mode: 'dark', label: t.profile.themeDark, icon: 'moon-outline' },
    { mode: 'system', label: t.profile.themeSystem, icon: 'phone-portrait-outline' },
  ];

  const retentionOptions: { days: PhotoRetentionDays; label: string }[] = [
    { days: 7, label: t.profile.retention7 },
    { days: 30, label: t.profile.retention30 },
    { days: 0, label: t.profile.retentionNever },
  ];

  const streakText = `${stats.currentStreakDays} ${
    state.preferences.language === 'en' && stats.currentStreakDays === 1
      ? 'day'
      : t.profile.streakUnit
  }`;

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: palette.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Header */}
          <Text
            style={[
              styles.title,
              { color: palette.primary, fontFamily: SERIF_FONT },
            ]}
          >
            {t.profile.title}
          </Text>

          {/* Compact 1-Row Peace Stats Strip */}
          <View
            style={[
              styles.statsStrip,
              cardShadow(palette),
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            {[
              { value: String(stats.totalDepartures), label: t.profile.statDepartures },
              { value: String(stats.totalChecks), label: t.profile.statChecks },
              { value: streakText, label: t.profile.statStreak },
              { value: String(stats.photoProofsCount), label: t.profile.statPhotos },
            ].map((item, idx) => (
              <React.Fragment key={item.label}>
                {idx > 0 ? (
                  <View
                    style={[styles.statDivider, { backgroundColor: palette.border }]}
                  />
                ) : null}
                <View style={styles.statCol}>
                  <Text style={[styles.statVal, { color: palette.primary }]}>
                    {item.value}
                  </Text>
                  <Text
                    style={[styles.statLab, { color: palette.textMuted }]}
                    numberOfLines={1}
                  >
                    {item.label}
                  </Text>
                </View>
              </React.Fragment>
            ))}
          </View>

          {/* Grouped Preferences Card */}
          <View
            style={[
              styles.card,
              cardShadow(palette),
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            {/* Name */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {t.profile.nameLabel}
              </Text>
              <View style={styles.nameRow}>
                <TextInput
                  value={nameInput}
                  onChangeText={setNameInput}
                  onSubmitEditing={() => setUserName(nameInput)}
                  placeholder={t.profile.namePlaceholder}
                  placeholderTextColor={palette.textMuted}
                  style={[
                    styles.input,
                    {
                      backgroundColor: palette.backgroundSoft,
                      borderColor: palette.border,
                      color: palette.text,
                    },
                  ]}
                />
                <Pressable
                  onPress={() => setUserName(nameInput)}
                  style={[styles.saveSmallBtn, { backgroundColor: palette.primary }]}
                >
                  <Text
                    style={[styles.saveSmallText, { color: palette.textOnPrimary }]}
                  >
                    {t.profile.saveName}
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Theme */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {t.profile.themeLabel}
              </Text>
              <View
                style={[
                  styles.segmentedTrack,
                  { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
                ]}
              >
                {themeOptions.map((opt) => {
                  const active = state.preferences.themeMode === opt.mode;
                  return (
                    <Pressable
                      key={opt.mode}
                      onPress={() => setThemeMode(opt.mode)}
                      style={[
                        styles.segmentBtn,
                        active && { backgroundColor: palette.primary },
                      ]}
                    >
                      <Ionicons
                        name={opt.icon}
                        size={14}
                        color={
                          active ? palette.textOnPrimary : palette.textSecondary
                        }
                      />
                      <Text
                        style={[
                          styles.segmentText,
                          {
                            color: active
                              ? palette.textOnPrimary
                              : palette.textSecondary,
                          },
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Language */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {t.profile.languageLabel}
              </Text>
              <View
                style={[
                  styles.segmentedTrack,
                  { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
                ]}
              >
                {(
                  [
                    { code: 'tr', label: 'Türkçe' },
                    { code: 'en', label: 'English' },
                  ] as const
                ).map((item) => {
                  const active = state.preferences.language === item.code;
                  return (
                    <Pressable
                      key={item.code}
                      onPress={() => setLanguage(item.code)}
                      style={[
                        styles.segmentBtn,
                        active && { backgroundColor: palette.primary },
                      ]}
                    >
                      <Text
                        style={[
                          styles.segmentText,
                          {
                            color: active
                              ? palette.textOnPrimary
                              : palette.textSecondary,
                          },
                        ]}
                      >
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Notification Tone */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {t.profile.toneSection}
              </Text>
              <View
                style={[
                  styles.segmentedTrack,
                  { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
                ]}
              >
                {(
                  [
                    { id: 'calm', label: t.profile.toneCalmShort },
                    { id: 'friendly', label: t.profile.toneFriendlyShort },
                    { id: 'troll', label: t.profile.toneTrollShort },
                  ] as const
                ).map((opt) => {
                  const active = state.preferences.notificationTone === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => setNotificationTone(opt.id)}
                      style={[
                        styles.segmentBtn,
                        active && { backgroundColor: palette.primary },
                      ]}
                    >
                      <Text
                        style={[
                          styles.segmentText,
                          {
                            color: active
                              ? palette.textOnPrimary
                              : palette.textSecondary,
                          },
                        ]}
                        numberOfLines={1}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={[styles.toneHelperDesc, { color: palette.textMuted }]}>
                {state.preferences.notificationTone === 'troll'
                  ? t.profile.toneTrollDesc
                  : state.preferences.notificationTone === 'friendly'
                    ? t.profile.toneFriendlyDesc
                    : t.profile.toneCalmDesc}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Notification Sound Picker (Tap to Preview) */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {t.profile.soundSection}
              </Text>
              <SoundPickerGrid variant="full" />
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Photo Retention */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {t.profile.photoRetentionLabel}
              </Text>
              <View
                style={[
                  styles.segmentedTrack,
                  { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
                ]}
              >
                {retentionOptions.map((opt) => {
                  const active = state.preferences.photoRetentionDays === opt.days;
                  return (
                    <Pressable
                      key={opt.days}
                      onPress={() => void setPhotoRetentionDays(opt.days)}
                      style={[
                        styles.segmentBtn,
                        active && { backgroundColor: palette.primary },
                      ]}
                    >
                      <Text
                        style={[
                          styles.segmentText,
                          {
                            color: active
                              ? palette.textOnPrimary
                              : palette.textSecondary,
                          },
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Privacy Badge + Quiet Action Rows */}
          <View
            style={[
              styles.card,
              cardShadow(palette),
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <View style={styles.privacyRow}>
              <View
                style={[styles.privacyDot, { backgroundColor: palette.successSoft }]}
              >
                <Ionicons name="lock-closed" size={16} color={palette.success} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.privacyTitle, { color: palette.text }]}>
                  {t.profile.localOnlyBadge}
                </Text>
                <Text style={[styles.privacyDesc, { color: palette.textMuted }]}>
                  {t.profile.localOnlyDesc}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            <Pressable onPress={replayOnboarding} style={styles.linkRow}>
              <Ionicons name="sparkles-outline" size={17} color={palette.primary} />
              <Text style={[styles.linkRowText, { color: palette.text }]}>
                {t.profile.replayOnboarding}
              </Text>
              <Ionicons name="chevron-forward" size={16} color={palette.textMuted} />
            </Pressable>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            <Pressable
              onPress={() => setConfirmClearOpen(true)}
              style={styles.linkRow}
            >
              <Ionicons name="trash-outline" size={17} color={palette.danger} />
              <Text style={[styles.linkRowText, { color: palette.danger }]}>
                {t.profile.clearHistory}
              </Text>
              <Ionicons name="chevron-forward" size={16} color={palette.danger} />
            </Pressable>
          </View>

          <Text style={[styles.footerNote, { color: palette.textMuted }]}>
            {t.profile.footerNote}
          </Text>
        </View>
      </ScrollView>

      {/* Cross-platform confirmation dialog */}
      <Modal
        visible={confirmClearOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmClearOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.confirmCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <Text style={[styles.confirmTitle, { color: palette.text }]}>
              {t.profile.clearHistoryConfirmTitle}
            </Text>
            <Text style={[styles.confirmBody, { color: palette.textSecondary }]}>
              {t.profile.clearHistoryConfirmBody}
            </Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={() => setConfirmClearOpen(false)}
                style={[
                  styles.confirmBtn,
                  { backgroundColor: palette.surfaceMuted },
                ]}
              >
                <Text style={[styles.confirmBtnText, { color: palette.text }]}>
                  {t.profile.cancel}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setConfirmClearOpen(false);
                  void clearHistory();
                }}
                style={[styles.confirmBtn, { backgroundColor: palette.danger }]}
              >
                <Text style={[styles.confirmBtnText, { color: '#FFFFFF' }]}>
                  {t.profile.confirmDelete}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 34,
  },
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 12,
    gap: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.xl,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 4,
  },
  statVal: {
    fontSize: 19,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  statLab: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 28,
  },
  card: {
    borderRadius: RADII.xl,
    padding: 18,
    gap: 15,
  },
  settingBlock: {
    gap: 8,
  },
  settingLabel: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  divider: {
    height: 1,
  },
  nameRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    height: 42,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  saveSmallBtn: {
    height: 42,
    paddingHorizontal: 15,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveSmallText: {
    fontSize: 13,
    fontWeight: '700',
  },
  segmentedTrack: {
    flexDirection: 'row',
    borderRadius: RADII.pill,
    borderWidth: 1,
    padding: 3,
    gap: 3,
  },
  segmentBtn: {
    flex: 1,
    height: 36,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 8,
  },
  segmentText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  toneHelperDesc: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  privacyDot: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  privacyDesc: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  linkRowText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  confirmCard: {
    width: '100%',
    maxWidth: 380,
    borderRadius: RADII.xl,
    borderWidth: 1,
    padding: 22,
    gap: 12,
  },
  confirmTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  confirmBody: {
    fontSize: 14,
    lineHeight: 20,
  },
  confirmActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  confirmBtn: {
    flex: 1,
    height: 44,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
