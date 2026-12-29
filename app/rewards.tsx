import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAppCore } from '../src/store/AppContext';
import { REWARD_PACKS, isRewardPack, rewardProgress, rewardTiers, type RewardPack } from '../src/domain/rewardPacks';
import { rewardMode, showRewardedAd, type RewardResult } from '../src/services/rewardedAd';
import { getSoundPreset } from '../src/domain/soundCatalog';
import { resolveLocalizedSoundLabels } from '../src/i18n/localeRegistry';
import { rewardCopy } from '../src/i18n/rewardCopy';
import { RewardGallery, RewardTierLabel } from '../src/components/RewardGallery';
import { RewardArt } from '../src/components/RewardArt';
import { cardShadow, FONTS, RADII } from '../src/theme/tokens';
import { swatches, themeFor } from '../src/theme/rewardThemes';

const wave = [5, 10, 7, 18, 14, 26, 10, 16, 8, 21, 14, 8, 12, 5];

// A short, explicitly labelled browser-only simulation. It never calls AdMob
// and a portable backup cannot carry these previews to an Android installation.
function demo(signal: AbortSignal, tick: (value: number) => void): Promise<RewardResult> {
  return new Promise((resolve) => {
    const start = Date.now();
    function finish(result: RewardResult) {
      clearInterval(timer);
      signal.removeEventListener('abort', stop);
      resolve(result);
    }
    const stop = () => finish('closed');
    const timer = setInterval(() => {
      const value = Math.min(1, (Date.now() - start) / 3000);
      tick(value);
      if (value === 1) finish('earned');
    }, 60);
    signal.addEventListener('abort', stop);
  });
}

export default function RewardsScreen() {
  const { palette, t, state: { preferences } } = useAppCore();
  const { pack } = useLocalSearchParams<{ pack?: string }>();
  const router = useRouter();
  const c = rewardCopy[preferences.language];
  const detail = isRewardPack(pack);

  function back() {
    if (router.canGoBack()) router.back();
    else router.replace(detail ? '/rewards' : '/(tabs)/profile');
  }

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]}>
      <View style={styles.top}>
        <Pressable accessibilityRole="button" accessibilityLabel={t.onboarding.back} onPress={back}
          style={[styles.back, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Ionicons name="arrow-back" size={21} color={palette.text} />
        </Pressable>
        <Text accessibilityRole="header" style={[styles.heading, { color: palette.text }]}>{c.title}</Text>
        <View style={[styles.count, { backgroundColor: palette.primarySoft }]}>
          <Ionicons name="gift-outline" size={16} color={palette.primary} />
          <Text accessibilityLiveRegion="polite" style={[styles.number, { color: palette.primary }]}>
            {preferences.unlockedPacks?.length ?? 0}/{REWARD_PACKS.length}
          </Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        {detail ? <PackDetail key={pack} pack={pack} /> : <RewardGallery />}
      </ScrollView>
    </SafeAreaView>
  );
}

function PackDetail({ pack }: { pack: RewardPack }) {
  const { palette, t, state: { preferences }, grantReward, setThemePack, saveError,
    setNotificationSound, previewNotificationSound } = useAppCore();
  const router = useRouter();
  const c = rewardCopy[preferences.language];
  const index = REWARD_PACKS.indexOf(pack);
  const [playing, setPlaying] = useState(false);
  const playTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const request = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [demoFraction, setDemoFraction] = useState(0);
  const colors = themeFor(palette, pack);
  const { earned, required, unlocked } = rewardProgress(preferences, pack);
  const active = preferences.themePack === pack;
  const selectedSound = preferences.notificationSound === pack;
  const web = rewardMode === 'preview';
  const { label, desc } = resolveLocalizedSoundLabels(getSoundPreset(pack), preferences.language);

  useFocusEffect(useCallback(() => {
    setBusy(false);
    return () => {
      request.current?.abort();
      request.current = null;
    };
  }, []));
  useEffect(() => () => {
    if (playTimer.current) clearTimeout(playTimer.current);
  }, []);

  async function watch() {
    if (request.current || unlocked || saveError || rewardMode === 'unavailable') return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setDemoFraction(0);
    setNotice('');
    try {
      const result = web
        ? await demo(controller.signal, setDemoFraction)
        : await showRewardedAd(controller.signal, () => grantReward(pack));
      if (web && result === 'earned') {
        grantReward(pack);
      } else if (result !== 'earned' && request.current === controller) {
        setNotice(result === 'closed' ? c.closed : result === 'consent' ? c.consent : c.failed);
      }
    } catch {
      if (request.current === controller) setNotice(c.failed);
    } finally {
      if (request.current === controller) {
        request.current = null;
        setBusy(false);
      }
    }
  }

  return (
    <>
      <View style={[styles.card, cardShadow(palette), { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.hero}>
          <RewardArt pack={pack} />
          <View style={styles.status}>
            <Ionicons name={unlocked ? 'checkmark-circle' : 'lock-closed'} size={13} color="white" />
            <Text accessibilityLiveRegion="polite" style={styles.statusLabel}>{unlocked ? c.unlocked : c.locked}</Text>
          </View>
        </View>
        <View style={styles.details}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: palette.text }]}>{label}</Text>
            <View style={styles.swatches}>
              {swatches[pack].map((backgroundColor) => (
                <View key={backgroundColor} style={[styles.swatch, {backgroundColor, borderColor: palette.surface}]} />
              ))}
            </View>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel={c.preview} disabled={busy}
            onPress={() => {
              void previewNotificationSound(pack);
              setPlaying(true);
              if (playTimer.current) clearTimeout(playTimer.current);
              playTimer.current = setTimeout(() => setPlaying(false), 750);
            }}
            style={({pressed}) => [styles.sound, { backgroundColor: colors.primarySoft, opacity: pressed ? 0.8 : 1 }]}>
            <View style={[styles.play, { backgroundColor: colors.primary }]}>
              <Ionicons name={playing ? 'volume-high' : 'play'} size={17} color={colors.textOnPrimary}/>
            </View>
            <View style={{flex:1, gap:2}}>
              <Text style={[styles.soundTitle, { color: colors.primary }]}>{c.sound}</Text>
              <Text style={[styles.small, { color: colors.textSecondary }]}>{desc}</Text>
            </View>
            <View style={styles.wave}>
              {wave.map((height, i) => <View key={i} style={{ width: 2, borderRadius: 2,
                height: playing ? wave[wave.length - i - 1] : height, backgroundColor: colors.primary }} />)}
            </View>
          </Pressable>
          {unlocked ? (
            <>
              <Pressable accessibilityRole="button" onPress={() => setThemePack(active ? undefined : pack)}
                style={[styles.button, {backgroundColor: colors.primary}]}>
                <Ionicons name={active ? 'refresh' : 'color-palette-outline'} color={colors.textOnPrimary} size={19} />
                <Text style={[styles.action, {color:colors.textOnPrimary}]}>{active ? c.reset : c.applyTheme}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" disabled={selectedSound}
                onPress={() => setNotificationSound(pack)} style={[styles.button, {backgroundColor: colors.primarySoft}]}>
                <Ionicons name={selectedSound ? 'checkmark-circle' : 'musical-note-outline'} color={colors.primary} size={18} />
                <Text style={[styles.action, {color:colors.primary}]}>{selectedSound ? c.using : c.applySound}</Text>
              </Pressable>
            </>
          ) : rewardMode !== 'unavailable' && (
            <>
              <View style={styles.rewardInfo}>
                <View style={styles.progressHeader}>
                  <RewardTierLabel pack={pack} label={c[rewardTiers[pack]]} palette={palette} />
                  <Text accessibilityLiveRegion="polite" style={[styles.number, { color: palette.text }]}>
                    {c.ads} {earned}/{required}
                  </Text>
                </View>
                <View
                  accessible
                  accessibilityRole="progressbar"
                  accessibilityLabel={c.ads}
                  aria-valuemin={0}
                  aria-valuemax={required}
                  aria-valuenow={earned}
                  style={styles.steps}
                >
                  {Array.from({ length: required }, (_, i) => (
                    <View key={i} style={[
                      styles.step,
                      { backgroundColor: i < earned ? colors.primary : palette.border },
                    ]} />
                  ))}
                </View>
                <Text style={[styles.benefit, { color: palette.textSecondary }]}>
                  {c.benefit(required - earned)}
                </Text>
              </View>
              {busy ? (
                <View style={{gap:5}}>
                  {web ? (
                    <View style={[styles.track, { backgroundColor: colors.primarySoft }]}>
                      <View style={{height:6, backgroundColor:colors.primary, width: `${demoFraction*100}%`}} />
                    </View>
                  ) : <ActivityIndicator accessibilityLabel={c.loading} color={colors.primary} />}
                  <Pressable accessibilityRole="button" onPress={() => request.current?.abort()} style={styles.button}>
                    <Text style={[styles.action, { color: palette.text }]}>{t.profile.cancel}</Text>
                  </Pressable>
                </View>
              ) : (
                <Pressable accessibilityRole="button" disabled={!!saveError} onPress={() => void watch()}
                  style={({pressed}) => [styles.button, {backgroundColor: colors.primary, opacity: pressed || saveError ? 0.68 : 1}]}>
                  <Ionicons name="play-circle-outline" color={colors.textOnPrimary} size={21} />
                  <Text style={[styles.action, {color:colors.textOnPrimary}]}>{web ? c.demo : c.watch}</Text>
                </Pressable>
              )}
              {(web || rewardMode === 'test') && (
                <Text style={[styles.footnote, {color:palette.textMuted}]}>{web ? c.web : c.test}</Text>
              )}
            </>
          )}
          {!!notice && <Text accessibilityRole="alert" style={[styles.benefit, {color:palette.warning}]}>{notice}</Text>}
        </View>
      </View>
      <View style={styles.pager}>
        {[-1, 1].map((step) => {
          const neighbor = REWARD_PACKS[(index + step + REWARD_PACKS.length) % REWARD_PACKS.length];
          const name = resolveLocalizedSoundLabels(getSoundPreset(neighbor), preferences.language).label;
          const previous = step < 0;
          return (
            <Pressable key={neighbor} accessibilityRole="button" disabled={busy}
              accessibilityLabel={`${previous ? c.previous : c.next} · ${name}`}
              style={({ pressed }) => [styles.neighbor, {
                flexDirection: previous ? 'row' : 'row-reverse', backgroundColor: palette.surface,
                borderColor: palette.border, opacity: busy || pressed ? 0.55 : 1,
              }]}
              onPress={() => router.setParams({ pack: neighbor })}>
              <Ionicons name={previous ? 'chevron-back' : 'chevron-forward'} size={16} color={palette.textSecondary} />
              <View style={styles.thumb}><RewardArt pack={neighbor} /></View>
              <Text style={[styles.neighborName, { color: palette.text, textAlign: previous ? 'left' : 'right' }]}>
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  top: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 17, paddingTop: 14, paddingBottom: 12,
    flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { width: 44, height: 44, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  heading: { fontFamily: FONTS.display, fontSize: 21, letterSpacing: -0.7, flex: 1 },
  count: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 22 },
  number: { fontFamily: FONTS.mono, fontSize: 13 },
  page: { maxWidth: 520, width: '100%', alignSelf: 'center', paddingHorizontal: 17, paddingTop: 6, paddingBottom: 30, gap: 18 },
  pager: { flexDirection: 'row', gap: 10 },
  neighbor: { flex: 1, alignItems: 'center', gap: 6, minHeight: 60, borderRadius: 16, padding: 7, borderWidth: 1 },
  thumb: { overflow: 'hidden', borderRadius: 10, width: 40, height: 40 },
  neighborName: { flex: 1, fontFamily: FONTS.bold, fontSize: 12, letterSpacing: -0.3 },
  card: { borderRadius: 22, borderWidth: 1, overflow: 'hidden' },
  hero: { width: '100%', aspectRatio: 2.12, overflow: 'hidden' },
  status: { position: 'absolute', left: 13, top: 13, paddingHorizontal: 10, paddingVertical: 6, borderRadius: RADII.pill,
    flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#0A1B2BCC' },
  statusLabel: { fontFamily: FONTS.bold, color: '#FFF', fontSize: 12 },
  details: { padding: 16, gap: 13 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { flex: 1, fontFamily: FONTS.display, fontSize: 24, letterSpacing: -0.8 },
  swatches: { flexDirection: 'row', paddingLeft: 6 },
  swatch: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, marginLeft: -6 },
  sound: { paddingHorizontal: 12, paddingVertical: 11, borderRadius: RADII.lg, flexDirection: 'row', alignItems: 'center', gap: 10 },
  play: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: 18 },
  soundTitle: { fontFamily: FONTS.bold, fontSize: 14 },
  small: { fontFamily: FONTS.medium, fontSize: 12, lineHeight: 17 },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 2, opacity: 0.8 },
  button: { minHeight: 49, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9 },
  action: { flexShrink: 1, fontFamily: FONTS.bold, fontSize: 15, textAlign: 'center' },
  rewardInfo: { gap: 9 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  steps: { flexDirection: 'row', gap: 5 },
  step: { flex: 1, height: 7, borderRadius: 4 },
  benefit: { fontFamily: FONTS.medium, fontSize: 14, lineHeight: 21, textAlign: 'center' },
  footnote: { fontFamily: FONTS.medium, fontSize: 12, lineHeight: 17, textAlign: 'center' },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
});
