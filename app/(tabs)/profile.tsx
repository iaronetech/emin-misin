import React, { useMemo, useState } from 'react';
import {
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { privacyCopy } from '../../src/i18n/privacy';
import policy from '../../src/i18n/privacyPolicy.json';
import { AdPrivacyRow, RewardEntry } from '../../src/components/RewardEntry';
import { BackupRestoreSection } from '../../src/components/BackupRestoreSection';
import { SoundPickerGrid } from '../../src/components/SoundPickerGrid';
import { computeWorryReportCard } from '../../src/domain/smartFeaturesLogic';
import { getSoundPreset } from '../../src/domain/soundCatalog';
import {
  getLanguageMeta,
  SUPPORTED_LANGUAGES,
  toLocaleUpper,
} from '../../src/i18n/languages';
import { getExtraLocaleCopy } from '../../src/i18n/extraLocaleCopy';
import {
  getLocalePack,
  resolveLocalizedSoundLabels,
} from '../../src/i18n/localeRegistry';
import { useAppCore } from '../../src/store/AppContext';
import { cardShadow, FONTS, RADII } from '../../src/theme/tokens';
import type { PhotoRetentionDays, TemperatureUnit, ThemeMode } from '../../src/types/models';

export default function ProfileScreen() {
  const {
    palette,
    t,
    state,
    stats,
    setThemeMode,
    setLanguage,
    setTemperatureUnit,
    setNotificationTone,
    setPhotoRetentionDays,
    setUserName,
    replayOnboarding,
    clearHistory,
  } = useAppCore();

  const lang = state.preferences.language;
  const tempUnit: TemperatureUnit = state.preferences.temperatureUnit ?? 'C';
  const misc = getLocalePack(lang).dynamic.misc;
  const currentLangMeta = getLanguageMeta(lang);
  const currentSoundPreset = getSoundPreset(state.preferences.notificationSound);
  const currentSoundLabels = resolveLocalizedSoundLabels(currentSoundPreset, lang);

  const [nameDraft, setNameDraft] = useState<{ original: string; value: string } | null>(null);
  const nameInput = nameDraft?.original === state.preferences.userName
    ? nameDraft.value : state.preferences.userName;
  const [clearing, setClearing] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);

  const animateAccordion = () => {
    if (Platform.OS !== 'web') {
      if (
        Platform.OS === 'android' &&
        UIManager.setLayoutAnimationEnabledExperimental
      ) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
  };

  const saveName = () => {
    setUserName(nameInput);
    setNameDraft(null);
  };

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
    stats.currentStreakDays === 1
      ? getExtraLocaleCopy(lang).streakUnitSingular
      : t.profile.streakUnit
  }`;

  const worryReport = useMemo(
    () =>
      computeWorryReportCard(
        state.sessions,
        state.lastParkedLocation,
        state.preferences.language
      ),
    [state.sessions, state.lastParkedLocation, state.preferences.language]
  );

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
          {/* Neo-Swiss Header */}
          <Text
            style={[
              styles.title,
              { color: palette.text, fontFamily: FONTS.display },
            ]}
          >
            {toLocaleUpper(t.profile.title, lang)}
          </Text>

          {/* 2x2 Modular Bento Stats Grid */}
          <View style={styles.bentoStatsGrid}>
            {[
              { value: String(stats.totalDepartures), label: t.profile.statDepartures, accent: true },
              { value: String(stats.totalChecks), label: t.profile.statChecks, accent: false },
              { value: streakText, label: t.profile.statStreak, accent: false },
              { value: String(stats.photoProofsCount), label: t.profile.statPhotos, accent: false },
            ].map((item) => (
              <View
                key={item.label}
                style={[
                  styles.bentoStatTile,
                  cardShadow(palette),
                  {
                    backgroundColor: item.accent ? palette.primaryDark : palette.surface,
                    borderColor: item.accent ? palette.primary : palette.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.bentoStatLab,
                    {
                      color: item.accent
                        ? '#FFFFFF'
                        : palette.textMuted,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {toLocaleUpper(item.label, lang)}
                </Text>
                <Text
                  style={[
                    styles.bentoStatVal,
                    { color: item.accent ? '#FFFFFF' : palette.text },
                  ]}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          <RewardEntry />

          {stats.partialDepartures > 0 && (
            <Text style={{ color: palette.textSecondary }}>
              {privacyCopy[lang].partial} · {stats.partialDepartures}
            </Text>
          )}

          {state.preferences.notificationTone !== 'calm' && (
            <View
              style={[
                styles.reportCard,
                cardShadow(palette),
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                },
              ]}
            >
              <View style={styles.reportTopRow}>
                <View
                  style={[
                    styles.reportBadge,
                    { backgroundColor: palette.primarySoft },
                  ]}
                >
                  <Text style={[styles.reportBadgeText, { color: palette.primary }]}>
                    🧾 {toLocaleUpper(misc.worryReportTitle, lang)}
                  </Text>
                </View>
                <Text style={[styles.reportCountMono, { color: palette.success }]}>
                  {worryReport.totalWorriesSilenced} ✓
                </Text>
              </View>

              <View style={styles.rankRow}>
                <View
                  style={[
                    styles.rankEmojiBox,
                    { backgroundColor: palette.backgroundSoft },
                  ]}
                >
                  <Text style={styles.rankEmoji}>{worryReport.rankEmoji}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rankTitle, { color: palette.text }]}>
                    {worryReport.rankTitle}
                  </Text>
                  <Text style={[styles.rankSub, { color: palette.textSecondary }]}>
                    {worryReport.rankSubtitle}
                  </Text>
                </View>
              </View>

              {worryReport.highlights.length > 0 ? (
                <View
                  style={[
                    styles.highlightsBox,
                    {
                      backgroundColor: palette.backgroundSoft,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  {worryReport.highlights.map((line, idx) => (
                    <Text
                      key={idx}
                      style={[styles.highlightLine, { color: palette.text }]}
                    >
                      {line}
                    </Text>
                  ))}
                </View>
              ) : null}
            </View>
          )}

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
                {toLocaleUpper(t.profile.nameLabel, lang)}
              </Text>
              <View style={styles.nameRow}>
                <TextInput
                  value={nameInput}
                  onChangeText={(value) => setNameDraft({ original: state.preferences.userName, value })}
                  onSubmitEditing={saveName}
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
                  onPress={saveName}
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
                {toLocaleUpper(t.profile.themeLabel, lang)}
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

            {/* Language (Collapsible 9-Language Accordion) */}
            <View style={styles.settingBlock}>
              <Pressable
                onPress={() => {
                  animateAccordion();
                  setLangMenuOpen((v) => !v);
                }}
                accessibilityRole="button"
                accessibilityState={{ expanded: langMenuOpen }}
                accessibilityLabel={`${t.profile.languageLabel}: ${currentLangMeta.nativeName}`}
                style={({ pressed }) => [
                  styles.accordionHeader,
                  { opacity: pressed ? 0.78 : 1 },
                ]}
              >
                <Text
                  style={[
                    styles.settingLabel,
                    styles.accordionTitle,
                    { color: palette.textSecondary },
                  ]}
                  numberOfLines={1}
                >
                  {toLocaleUpper(t.profile.languageLabel, lang)}
                </Text>
                <View style={styles.accordionRight}>
                  <View
                    style={[
                      styles.accordionValuePill,
                      {
                        backgroundColor: palette.primarySoft,
                        borderColor: palette.primarySoftStrong,
                      },
                    ]}
                  >
                    <Text style={styles.accordionPillEmoji}>
                      {currentLangMeta.flag}
                    </Text>
                    <Text
                      style={[
                        styles.accordionValueText,
                        { color: palette.primary },
                      ]}
                      numberOfLines={1}
                    >
                      {currentLangMeta.nativeName}
                    </Text>
                  </View>
                  <Ionicons
                    name={langMenuOpen ? 'chevron-up' : 'chevron-down'}
                    size={17}
                    color={palette.textMuted}
                  />
                </View>
              </Pressable>

              {langMenuOpen ? (
                <View style={styles.langGrid}>
                  {SUPPORTED_LANGUAGES.map((item) => {
                    const active = lang === item.code;
                    return (
                      <Pressable
                        key={item.code}
                        onPress={() => {
                          animateAccordion();
                          setLanguage(item.code);
                          setLangMenuOpen(false);
                        }}
                        accessibilityRole="radio"
                        accessibilityState={{ selected: active }}
                        accessibilityLabel={`${item.nativeName} (${item.shortCode})`}
                        style={({ pressed }) => [
                          styles.langGridTile,
                          {
                            backgroundColor: active
                              ? palette.primary
                              : palette.backgroundSoft,
                            borderColor: active ? palette.primary : palette.border,
                            opacity: pressed ? 0.85 : 1,
                          },
                        ]}
                      >
                        <Text style={styles.langFlag}>{item.flag}</Text>
                        <Text
                          style={[
                            styles.langNativeName,
                            {
                              color: active ? palette.textOnPrimary : palette.text,
                              fontFamily: active ? FONTS.bold : FONTS.semibold,
                            },
                          ]}
                          numberOfLines={1}
                        >
                          {item.nativeName}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ) : null}
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Temperature Unit (°C / °F) */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {toLocaleUpper(misc.temperatureUnitLabel, lang)}
              </Text>
              <View
                style={[
                  styles.segmentedTrack,
                  { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
                ]}
              >
                {(
                  [
                    { unit: 'C' as const, label: '°C · Celsius' },
                    { unit: 'F' as const, label: '°F · Fahrenheit' },
                  ] as const
                ).map((opt) => {
                  const active = tempUnit === opt.unit;
                  return (
                    <Pressable
                      key={opt.unit}
                      onPress={() => setTemperatureUnit(opt.unit)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: active }}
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

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Notification Tone */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {toLocaleUpper(t.profile.toneSection, lang)}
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

            {/* Notification Sound Picker (Collapsible Accordion) */}
            <View style={styles.settingBlock}>
              <Pressable
                onPress={() => {
                  animateAccordion();
                  setSoundMenuOpen((v) => !v);
                }}
                accessibilityRole="button"
                accessibilityState={{ expanded: soundMenuOpen }}
                accessibilityLabel={`${t.profile.soundSection}: ${currentSoundLabels.label}`}
                style={({ pressed }) => [
                  styles.accordionHeader,
                  { opacity: pressed ? 0.78 : 1 },
                ]}
              >
                <Text
                  style={[
                    styles.settingLabel,
                    styles.accordionTitle,
                    { color: palette.textSecondary },
                  ]}
                  numberOfLines={1}
                >
                  {toLocaleUpper(t.profile.soundSection, lang)}
                </Text>
                <View style={styles.accordionRight}>
                  <View
                    style={[
                      styles.accordionValuePill,
                      {
                        backgroundColor: palette.primarySoft,
                        borderColor: palette.primarySoftStrong,
                      },
                    ]}
                  >
                    <Text style={styles.accordionPillEmoji}>
                      {currentSoundPreset.emoji}
                    </Text>
                    <Text
                      style={[
                        styles.accordionValueText,
                        { color: palette.primary },
                      ]}
                      numberOfLines={1}
                    >
                      {currentSoundLabels.shortLabel}
                    </Text>
                  </View>
                  <Ionicons
                    name={soundMenuOpen ? 'chevron-up' : 'chevron-down'}
                    size={17}
                    color={palette.textMuted}
                  />
                </View>
              </Pressable>

              {soundMenuOpen ? <SoundPickerGrid variant="full" /> : null}
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            {/* Photo Retention */}
            <View style={styles.settingBlock}>
              <Text style={[styles.settingLabel, { color: palette.textSecondary }]}>
                {toLocaleUpper(t.profile.photoRetentionLabel, lang)}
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
                  {t.profile.privacySection}
                </Text>
                <Text style={[styles.privacyDesc, { color: palette.textMuted }]}>
                  {t.profile.localOnlyDesc} {privacyCopy[lang].weather}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: policyOpen }}
              aria-expanded={policyOpen}
              onPress={() => setPolicyOpen((open) => !open)}
              style={styles.linkRow}
            >
              <Ionicons name="document-text-outline" size={17} color={palette.primary} />
              <Text style={[styles.linkRowText, { color: palette.text }]}>
                {policy.labels[lang]}
              </Text>
              <Ionicons name={policyOpen ? 'chevron-up' : 'chevron-down'} size={16} color={palette.textMuted} />
            </Pressable>
            {policyOpen && (
              <View style={styles.policy}>
                <Text style={[styles.privacyTitle, { color: palette.primary }]}>
                  {policy.app} · {policy.version}
                </Text>
                {policy[lang === 'tr' ? 'tr' : 'en'].map(({ title, body }) => (
                  <View key={title} style={{ gap: 4 }}>
                    <Text accessibilityRole="header" style={[styles.privacyTitle, { color: palette.text }]}>
                      {title}
                    </Text>
                    <Text selectable style={[styles.policyText, { color: palette.textSecondary }]}>
                      {body}
                    </Text>
                  </View>
                ))}
                <Text selectable style={[styles.policyText, { color: palette.primary, fontWeight: "700" }]}>
                  {policy.developer}{"\n"}{policy.contact}
                </Text>
              </View>
            )}

            <View style={[styles.divider, { backgroundColor: palette.border }]} />

            <AdPrivacyRow />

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

          <BackupRestoreSection />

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
              {privacyCopy[lang].erase}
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
                disabled={clearing}
                onPress={async () => {
                  setClearing(true);
                  try {
                    await clearHistory();
                  } finally {
                    setClearing(false);
                    // The persistent storage warning remains visible on failure.
                    setConfirmClearOpen(false);
                  }
                }}
                style={[styles.confirmBtn, { backgroundColor: palette.danger }]}
              >
                <Text style={[styles.confirmBtnText, { color: palette.textOnPrimary }]}>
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
    fontSize: 22,
    letterSpacing: -0.6,
  },
  bentoStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  bentoStatTile: {
    width: '48%',
    flexGrow: 1,
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 14,
    gap: 6,
  },
  bentoStatLab: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  bentoStatVal: {
    fontFamily: FONTS.monoBold,
    fontSize: 23,
    letterSpacing: -0.6,
    fontVariant: ['tabular-nums'],
  },
  card: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 16,
    gap: 14,
  },
  settingBlock: {
    gap: 8,
  },
  settingLabel: {
    fontFamily: FONTS.monoBold,
    fontSize: 10.5,
    letterSpacing: 0.6,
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
    borderWidth: 1.5,
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: FONTS.medium,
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
    fontFamily: FONTS.display,
  },
  segmentedTrack: {
    flexDirection: 'row',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    padding: 3,
    gap: 3,
  },
  segmentBtn: {
    flex: 1,
    height: 36,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 8,
  },
  segmentText: {
    fontSize: 12.5,
    fontFamily: FONTS.displaySemi,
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
  policy: {
    gap: 15,
  },
  policyText: {
    fontSize: 14,
    lineHeight: 21,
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
  reportCard: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 16,
    gap: 12,
  },
  reportTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  reportBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 7,
  },
  reportBadgeText: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  reportCountMono: {
    fontFamily: FONTS.monoBold,
    fontSize: 10.5,
    letterSpacing: 0.5,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankEmojiBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankEmoji: {
    fontSize: 24,
  },
  rankTitle: {
    fontFamily: FONTS.display,
    fontSize: 17,
    letterSpacing: -0.3,
  },
  rankSub: {
    fontFamily: FONTS.regular,
    fontSize: 12.5,
    lineHeight: 17,
    marginTop: 2,
  },
  highlightsBox: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 11,
    gap: 6,
  },
  highlightLine: {
    fontFamily: FONTS.medium,
    fontSize: 12.5,
    lineHeight: 17,
  },
  langGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 4,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 2,
  },
  accordionTitle: {
    flex: 1,
    flexShrink: 1,
  },
  accordionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  accordionValuePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    borderWidth: 1,
    maxWidth: 165,
  },
  accordionPillEmoji: {
    fontSize: 13,
  },
  accordionValueText: {
    fontFamily: FONTS.bold,
    fontSize: 12,
    flexShrink: 1,
  },
  langGridTile: {
    width: '31.5%',
    flexGrow: 1,
    minHeight: 40,
    borderRadius: RADII.md,
    borderWidth: 1.25,
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  langFlag: {
    fontSize: 14,
  },
  langNativeName: {
    fontSize: 12,
    flexShrink: 1,
  },
});
