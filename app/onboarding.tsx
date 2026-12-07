import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandLogo } from '../src/components/BrandLogo';
import { getLocalizedItemTitle } from '../src/domain/logic';
import { getItemEmoji, getWittyItemSubtitle } from '../src/domain/wittyCopy';
import { useApp } from '../src/store/AppContext';
import { cardShadow, FONTS, RADII } from '../src/theme/tokens';

export default function OnboardingScreen() {
  const { palette, t, state, humorSeed, setLanguage, completeOnboarding } = useApp();
  const router = useRouter();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [userName, setUserName] = useState(state.preferences.userName);

  const dailyScenario = useMemo(
    () =>
      state.scenarios.find((s) => s.id === 'daily-departure') ??
      state.scenarios[0],
    [state.scenarios]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    dailyScenario.items.filter((i) => i.enabled).map((i) => i.id)
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleFinish = () => {
    completeOnboarding(userName, selectedIds);
    router.replace('/(tabs)');
  };

  const lang = state.preferences.language;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <View style={styles.container}>
        {/* Top bar: Swiss segmented language toggle + skip */}
        <View style={styles.topBar}>
          <View
            style={[
              styles.langSwitch,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            {(['tr', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <Pressable
                  key={code}
                  onPress={() => setLanguage(code)}
                  style={[
                    styles.langPill,
                    active && { backgroundColor: palette.primary },
                  ]}
                >
                  <Text
                    style={[
                      styles.langText,
                      { color: active ? palette.textOnPrimary : palette.textSecondary },
                    ]}
                  >
                    {code.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable onPress={handleFinish} hitSlop={8} style={styles.skipBtn}>
            <Text style={[styles.skipText, { color: palette.textSecondary }]}>
              {t.onboarding.skip}
            </Text>
          </Pressable>
        </View>

        {/* Segmented Swiss step progress bar */}
        <View style={styles.stepBarRow}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[
                styles.stepSeg,
                {
                  backgroundColor:
                    i <= step ? palette.primary : palette.borderStrong,
                },
              ]}
            />
          ))}
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {step === 0 ? (
            <View style={styles.stepWrap}>
              {/* Modular Bento Brand Tile */}
              <View
                style={[
                  styles.brandBento,
                  cardShadow(palette),
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                <BrandLogo size={54} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.brandWordmark, { color: palette.text }]}>
                    {t.appName.toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
                  </Text>
                  <Text style={[styles.tagline, { color: palette.textMuted }]}>
                    {t.appTagline}
                  </Text>
                </View>
                <View
                  style={[
                    styles.versionBadge,
                    { backgroundColor: palette.primarySoft },
                  ]}
                >
                  <Text style={[styles.versionText, { color: palette.primary }]}>
                    01/03
                  </Text>
                </View>
              </View>

              <Text style={[styles.heading, { color: palette.text }]}>
                {t.onboarding.step1Title}
              </Text>
              <Text style={[styles.body, { color: palette.textSecondary }]}>
                {t.onboarding.step1Body}
              </Text>

              {/* Precision Bento Preview Table */}
              <View
                style={[
                  styles.previewCard,
                  cardShadow(palette),
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                {[
                  {
                    label: lang === 'en' ? 'Door locked 🔐' : 'Kapı kilitlendi 🔐',
                    time: '08:42',
                  },
                  {
                    label: lang === 'en' ? 'Stove checked 🔥' : 'Ocak kontrol edildi 🔥',
                    time: '08:43',
                  },
                  {
                    label: lang === 'en' ? 'Keys taken 🔑' : 'Anahtarlar alındı 🔑',
                    time: '08:43',
                  },
                ].map((row, idx) => (
                  <View
                    key={row.label}
                    style={[
                      styles.previewRow,
                      {
                        backgroundColor: palette.successSoft,
                        borderBottomWidth: idx < 2 ? 1 : 0,
                        borderBottomColor: palette.border,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.previewCheck,
                        { backgroundColor: palette.success },
                      ]}
                    >
                      <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                    </View>
                    <Text style={[styles.previewLabel, { color: palette.text }]}>
                      {row.label}
                    </Text>
                    <Text
                      style={[styles.previewTime, { color: palette.success }]}
                    >
                      {row.time}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {step === 1 ? (
            <View style={styles.stepWrap}>
              <View
                style={[
                  styles.stepHeroBadge,
                  {
                    backgroundColor: palette.primarySoft,
                    borderColor: palette.primarySoftStrong,
                  },
                ]}
              >
                <Ionicons
                  name="shield-checkmark-outline"
                  size={28}
                  color={palette.primary}
                />
                <Text style={[styles.stepHeroCode, { color: palette.primary }]}>
                  02/03 · LOCAL-FIRST
                </Text>
              </View>

              <Text style={[styles.heading, { color: palette.text }]}>
                {t.onboarding.step2Title}
              </Text>
              <Text style={[styles.body, { color: palette.textSecondary }]}>
                {t.onboarding.step2Body}
              </Text>

              <View
                style={[
                  styles.inputCard,
                  cardShadow(palette),
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Text style={[styles.inputLabel, { color: palette.textMuted }]}>
                  {t.onboarding.step2NameLabel.toLocaleUpperCase(
                    lang === 'tr' ? 'tr-TR' : 'en-US'
                  )}
                </Text>
                <TextInput
                  value={userName}
                  onChangeText={setUserName}
                  placeholder={t.onboarding.step2NamePlaceholder}
                  placeholderTextColor={palette.textMuted}
                  style={[
                    styles.input,
                    {
                      backgroundColor: palette.backgroundSoft,
                      borderColor: palette.borderStrong,
                      color: palette.text,
                    },
                  ]}
                />
              </View>

              <View
                style={[
                  styles.privacyPill,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Ionicons name="lock-closed" size={15} color={palette.primary} />
                <Text style={[styles.privacyText, { color: palette.textSecondary }]}>
                  {t.onboarding.privacyNote}
                </Text>
              </View>
            </View>
          ) : null}

          {step === 2 ? (
            <View style={styles.stepWrap}>
              <Text style={[styles.heading, { color: palette.text }]}>
                {t.onboarding.step3Title}
              </Text>
              <Text style={[styles.body, { color: palette.textSecondary }]}>
                {t.onboarding.step3Body}
              </Text>

              <View
                style={[
                  styles.previewCard,
                  cardShadow(palette),
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                {dailyScenario.items.map((item, idx) => {
                  const selected = selectedIds.includes(item.id);
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => toggleItem(item.id)}
                      style={[
                        styles.pickRow,
                        {
                          backgroundColor: selected
                            ? palette.successSoft
                            : palette.surface,
                          borderBottomWidth:
                            idx < dailyScenario.items.length - 1 ? 1 : 0,
                          borderBottomColor: palette.border,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          {
                            backgroundColor: selected
                              ? palette.success
                              : 'transparent',
                            borderColor: selected
                              ? palette.success
                              : palette.borderStrong,
                          },
                        ]}
                      >
                        {selected ? (
                          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                        ) : null}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.pickTitle, { color: palette.text }]}>
                          {getLocalizedItemTitle(item, lang)} {getItemEmoji(item)}
                        </Text>
                        <Text
                          style={[styles.pickSub, { color: palette.textMuted }]}
                          numberOfLines={2}
                        >
                          {getWittyItemSubtitle(item, lang, humorSeed, 0)}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}
        </ScrollView>

        {/* Bottom navigation buttons */}
        <View style={styles.footer}>
          {step > 0 ? (
            <Pressable
              onPress={() => setStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))}
              style={[
                styles.backBtn,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.borderStrong,
                },
              ]}
            >
              <Ionicons
                name="arrow-back"
                size={18}
                color={palette.textSecondary}
              />
            </Pressable>
          ) : null}

          <Pressable
            onPress={() => {
              if (step < 2) setStep((s) => (s + 1) as 0 | 1 | 2);
              else handleFinish();
            }}
            style={({ pressed }) => [
              styles.nextBtn,
              cardShadow(palette),
              {
                backgroundColor:
                  step === 2
                    ? palette.primary
                    : palette.mode === 'dark'
                      ? palette.primary
                      : '#0F172A',
                opacity: pressed ? 0.92 : 1,
              },
            ]}
          >
            <Text style={styles.nextBtnText}>
              {step === 2 ? t.onboarding.startUsing : t.onboarding.next}
            </Text>
            <View
              style={[
                styles.nextBtnPill,
                {
                  backgroundColor:
                    step === 2
                      ? 'rgba(255,255,255,0.2)'
                      : palette.mode === 'dark'
                        ? 'rgba(255,255,255,0.2)'
                        : palette.primary,
                },
              ]}
            >
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  langSwitch: {
    flexDirection: 'row',
    borderRadius: 10,
    borderWidth: 1.5,
    padding: 3,
    gap: 3,
  },
  langPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 7,
  },
  langText: {
    fontFamily: FONTS.monoBold,
    fontSize: 11,
  },
  skipBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  skipText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
  },
  stepBarRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 18,
  },
  stepSeg: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 12,
  },
  stepWrap: {
    gap: 14,
  },
  brandBento: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADII.xl,
    borderWidth: 1.5,
  },
  brandWordmark: {
    fontFamily: FONTS.display,
    fontSize: 20,
    letterSpacing: -0.6,
  },
  tagline: {
    fontFamily: FONTS.medium,
    fontSize: 12,
    marginTop: 2,
  },
  versionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  versionText: {
    fontFamily: FONTS.monoBold,
    fontSize: 10,
  },
  stepHeroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1.5,
  },
  stepHeroCode: {
    fontFamily: FONTS.monoBold,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  heading: {
    fontFamily: FONTS.display,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.7,
  },
  body: {
    fontFamily: FONTS.regular,
    fontSize: 13.5,
    lineHeight: 20,
  },
  previewCard: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    overflow: 'hidden',
    marginTop: 4,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 11,
  },
  previewCheck: {
    width: 22,
    height: 22,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewLabel: {
    flex: 1,
    fontFamily: FONTS.displaySemi,
    fontSize: 14,
  },
  previewTime: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  inputCard: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 16,
    gap: 10,
  },
  inputLabel: {
    fontFamily: FONTS.monoBold,
    fontSize: 10,
    letterSpacing: 0.7,
  },
  input: {
    height: 46,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    fontFamily: FONTS.medium,
    fontSize: 14.5,
  },
  privacyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 13,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
  },
  privacyText: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  pickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12,
  },
  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickTitle: {
    fontFamily: FONTS.displaySemi,
    fontSize: 14,
  },
  pickSub: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    marginTop: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 10,
  },
  backBtn: {
    width: 50,
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    paddingLeft: 18,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nextBtnText: {
    color: '#FFFFFF',
    fontFamily: FONTS.display,
    fontSize: 15,
  },
  nextBtnPill: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
