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
import { getLocalizedItemSubtitle, getLocalizedItemTitle } from '../src/domain/logic';
import { useApp } from '../src/store/AppContext';
import { cardShadow, RADII, SERIF_FONT } from '../src/theme/tokens';

export default function OnboardingScreen() {
  const { palette, t, state, setLanguage, completeOnboarding } = useApp();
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

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <View style={styles.container}>
        {/* Top bar: language switch + skip */}
        <View style={styles.topBar}>
          <View
            style={[
              styles.langSwitch,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            {(['tr', 'en'] as const).map((lang) => {
              const active = state.preferences.language === lang;
              return (
                <Pressable
                  key={lang}
                  onPress={() => setLanguage(lang)}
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
                    {lang.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable onPress={handleFinish} hitSlop={8}>
            <Text style={[styles.skipText, { color: palette.textSecondary }]}>
              {t.onboarding.skip}
            </Text>
          </Pressable>
        </View>

        {/* Step dots */}
        <View style={styles.dotsRow}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  width: step === i ? 28 : 8,
                  backgroundColor:
                    step === i ? palette.primary : palette.borderStrong,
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
              <View style={[styles.heroCircle, { backgroundColor: palette.primarySoft }]}>
                <BrandLogo size={88} />
              </View>

              <Text
                style={[
                  styles.brandWordmark,
                  { color: palette.primary, fontFamily: SERIF_FONT },
                ]}
              >
                {t.appName.toLocaleUpperCase(
                  state.preferences.language === 'tr' ? 'tr-TR' : 'en-US'
                )}
              </Text>
              <Text style={[styles.tagline, { color: palette.textMuted }]}>
                {t.appTagline}
              </Text>

              <Text style={[styles.heading, { color: palette.text }]}>
                {t.onboarding.step1Title}
              </Text>
              <Text style={[styles.body, { color: palette.textSecondary }]}>
                {t.onboarding.step1Body}
              </Text>

              {/* Preview highlights inspired by the reel */}
              <View
                style={[
                  styles.previewCard,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                {[
                  {
                    icon: 'lock-closed-outline' as const,
                    label: state.preferences.language === 'en' ? 'Door locked' : 'Kapı kilitlendi',
                    time: '08:42',
                  },
                  {
                    icon: 'flame-outline' as const,
                    label: state.preferences.language === 'en' ? 'Stove checked' : 'Ocak kontrol edildi',
                    time: '08:43',
                  },
                  {
                    icon: 'key-outline' as const,
                    label: state.preferences.language === 'en' ? 'Keys taken' : 'Anahtarlar alındı',
                    time: '08:43',
                  },
                ].map((row) => (
                  <View key={row.label} style={styles.previewRow}>
                    <View style={[styles.previewCheck, { backgroundColor: palette.successSoft }]}>
                      <Ionicons name="checkmark" size={14} color={palette.success} />
                    </View>
                    <Ionicons name={row.icon} size={16} color={palette.primary} />
                    <Text style={[styles.previewLabel, { color: palette.text }]}>
                      {row.label}
                    </Text>
                    <Text style={[styles.previewTime, { color: palette.textMuted }]}>
                      {row.time}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {step === 1 ? (
            <View style={styles.stepWrap}>
              <View style={[styles.heroCircle, { backgroundColor: palette.accentSoft }]}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={54}
                  color={palette.primary}
                />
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
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <Text style={[styles.inputLabel, { color: palette.textSecondary }]}>
                  {t.onboarding.step2NameLabel}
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
                      borderColor: palette.border,
                      color: palette.text,
                    },
                  ]}
                />
              </View>

              <View
                style={[
                  styles.privacyPill,
                  { backgroundColor: palette.primarySoft, borderColor: palette.border },
                ]}
              >
                <Ionicons name="lock-closed" size={15} color={palette.primary} />
                <Text style={[styles.privacyText, { color: palette.primary }]}>
                  {t.onboarding.privacyNote}
                </Text>
              </View>
            </View>
          ) : null}

          {step === 2 ? (
            <View style={[styles.stepWrap, { alignItems: 'stretch' }]}>
              <Text style={[styles.heading, { color: palette.text, textAlign: 'left' }]}>
                {t.onboarding.step3Title}
              </Text>
              <Text
                style={[
                  styles.body,
                  { color: palette.textSecondary, textAlign: 'left', marginBottom: 18 },
                ]}
              >
                {t.onboarding.step3Body}
              </Text>

              <View style={{ gap: 10 }}>
                {dailyScenario.items.map((item) => {
                  const selected = selectedIds.includes(item.id);
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => toggleItem(item.id)}
                      style={[
                        styles.pickRow,
                        {
                          backgroundColor: selected
                            ? palette.surface
                            : palette.backgroundSoft,
                          borderColor: selected ? palette.primary : palette.border,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.pickIcon,
                          {
                            backgroundColor: selected
                              ? palette.primarySoft
                              : palette.surfaceMuted,
                          },
                        ]}
                      >
                        <Ionicons
                          name={item.icon}
                          size={20}
                          color={selected ? palette.primary : palette.textMuted}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.pickTitle, { color: palette.text }]}>
                          {getLocalizedItemTitle(item, state.preferences.language)}
                        </Text>
                        <Text style={[styles.pickSub, { color: palette.textMuted }]}>
                          {getLocalizedItemSubtitle(item, state.preferences.language)}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.checkbox,
                          {
                            backgroundColor: selected
                              ? palette.primary
                              : 'transparent',
                            borderColor: selected
                              ? palette.primary
                              : palette.borderStrong,
                          },
                        ]}
                      >
                        {selected ? (
                          <Ionicons
                            name="checkmark"
                            size={15}
                            color={palette.textOnPrimary}
                          />
                        ) : null}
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
                styles.secondaryBtn,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}
            >
              <Ionicons name="arrow-back" size={18} color={palette.text} />
              <Text style={[styles.secondaryBtnText, { color: palette.text }]}>
                {t.onboarding.back}
              </Text>
            </Pressable>
          ) : null}

          <Pressable
            onPress={() => {
              if (step < 2) {
                setStep((s) => (s + 1) as 0 | 1 | 2);
              } else {
                handleFinish();
              }
            }}
            style={({ pressed }) => [
              styles.primaryBtn,
              {
                backgroundColor: palette.primary,
                opacity: pressed ? 0.92 : 1,
              },
            ]}
          >
            <Text style={[styles.primaryBtnText, { color: palette.textOnPrimary }]}>
              {step < 2 ? t.onboarding.next : t.onboarding.startUsing}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={18}
              color={palette.textOnPrimary}
            />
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
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingBottom: 18,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  langSwitch: {
    flexDirection: 'row',
    borderRadius: RADII.pill,
    borderWidth: 1,
    padding: 3,
    gap: 2,
  },
  langPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  langText: {
    fontSize: 12,
    fontWeight: '700',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginVertical: 12,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 12,
  },
  stepWrap: {
    alignItems: 'center',
  },
  heroCircle: {
    width: 132,
    height: 132,
    borderRadius: 66,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  brandWordmark: {
    fontSize: 22,
    fontWeight: '700',
    fontStyle: 'italic',
    letterSpacing: 2.2,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 13.5,
    marginBottom: 22,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
    textAlign: 'center',
    marginBottom: 10,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
  },
  previewCard: {
    width: '100%',
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  previewCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewLabel: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
  },
  previewTime: {
    fontSize: 13,
    fontWeight: '600',
  },
  inputCard: {
    width: '100%',
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 16,
    gap: 8,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    height: 46,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  privacyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  privacyText: {
    fontSize: 13,
    fontWeight: '600',
  },
  pickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: RADII.md,
    borderWidth: 1.3,
    gap: 12,
  },
  pickIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  pickSub: {
    fontSize: 12.5,
    marginTop: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 12,
  },
  secondaryBtn: {
    height: 52,
    paddingHorizontal: 18,
    borderRadius: RADII.pill,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryBtn: {
    flex: 1,
    height: 52,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
