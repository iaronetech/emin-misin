import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useAppCore } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import { REWARD_PACKS } from '../domain/rewardPacks';
import { rewardCopy } from '../i18n/rewardCopy';
import { openAdPrivacyOptions, rewardMode } from '../services/rewardedAd';
import { canOpenRewards } from '../services/rewardedAdFlow';
import { swatches } from '../theme/rewardThemes';
import { RewardArt } from './RewardArt';

export function RewardEntry({ compact = false }: { compact?: boolean }) {
  const { palette, state: { preferences } } = useAppCore();
  const router = useRouter();
  const c = rewardCopy[preferences.language];
  if (!canOpenRewards(rewardMode, preferences.unlockedPacks)) return null;
  const collection = `${preferences.unlockedPacks?.length ?? 0} / ${REWARD_PACKS.length}`;
  const openGallery = () => router.push('/rewards');
  if (compact) {
    const colors = preferences.themePack
      ? swatches[preferences.themePack]
      : [swatches.aurora[1], swatches.lagoon[1], swatches.sunset[2]];
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={c.title}
        accessibilityValue={{ text: collection }}
        onPress={openGallery}
        style={({ pressed }) => [
          styles.shortcut,
          { backgroundColor: pressed ? palette.primarySoftStrong : palette.primarySoft,
            borderColor: palette.primarySoftStrong },
        ]}
      >
        <Ionicons name="color-palette-outline" size={20} color={palette.primary} />
        <Text style={[styles.shortcutTitle, { color: palette.text }]}>{c.title}</Text>
        <View style={styles.swatches}>
          {colors.map((color) => (
            <View key={color} style={[styles.swatch, { backgroundColor: color, borderColor: palette.surface }]} />
          ))}
        </View>
        <Text style={[styles.shortcutCount, { color: palette.textSecondary }]}>{collection}</Text>
        <Ionicons name="chevron-forward" size={16} color={palette.primary} />
      </Pressable>
    );
  }
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={c.title} accessibilityValue={{ text: collection }} onPress={openGallery}
      style={({ pressed }) => [styles.card, cardShadow(palette), {
        backgroundColor: palette.surface, borderColor: palette.border, opacity: pressed ? 0.8 : 1,
      }]}>
      <View style={styles.art}>
        <RewardArt pack={preferences.themePack ?? 'aurora'} />
        <Text style={styles.collection}>{collection}</Text>
      </View>
      <View style={{ flex: 1, gap: 3 }}>
        <Text style={[styles.title, { color: palette.text }]}>{c.title}</Text>
        <Text style={[styles.sub, { color: palette.textSecondary }]}>{c.sub}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
    </Pressable>
  );
}

export function AdPrivacyRow() {
  const { palette, state } = useAppCore();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState(false);
  const request = useRef<AbortController | null>(null);
  useFocusEffect(useCallback(() => {
    setPending(false);
    setNotice(false);
    return () => {
      request.current?.abort();
      request.current = null;
    };
  }, []));

  const c = rewardCopy[state.preferences.language];
  if (rewardMode !== 'live' && rewardMode !== 'test') return null;
  return (
    <View style={{ borderBottomWidth: 1, borderBottomColor: palette.border, paddingBottom: 10 }}>
      <Pressable accessibilityRole="button" disabled={pending} style={styles.privacy}
        onPress={async () => {
          if (request.current) return;
          const controller = new AbortController();
          request.current = controller;
          setPending(true);
          setNotice(false);
          const opened = await openAdPrivacyOptions(controller.signal);
          if (request.current !== controller) return;
          request.current = null;
          setNotice(!opened);
          setPending(false);
        }}>
        <Ionicons name="shield-checkmark-outline" size={17} color={palette.primary} />
        <Text style={{ flex: 1, color: palette.text, fontFamily: FONTS.semibold }}>{c.privacy}</Text>
        <Ionicons name={pending ? 'hourglass-outline' : 'chevron-forward'} size={16} color={palette.textMuted} />
      </Pressable>
      {notice && <Text accessibilityLiveRegion="polite" style={{ color: palette.textSecondary }}>{c.noPrivacy}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  shortcut: {
    flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48,
    paddingVertical: 8, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1,
  },
  shortcutTitle: { flex: 1, fontFamily: FONTS.display, fontSize: 14 },
  shortcutCount: { fontFamily: FONTS.monoBold, fontSize: 11 },
  swatches: { flexDirection: 'row', paddingLeft: 5 },
  swatch: { width: 17, height: 17, borderRadius: 9, borderWidth: 1.5, marginLeft: -5 },
  card: { padding: 12, paddingRight: 15, flexDirection: 'row', gap: 13, alignItems: 'center', borderWidth: 1, borderRadius: RADII.xl },
  art: { width: 74, height: 62, borderRadius: 12, overflow: 'hidden' },
  collection: {
    position: 'absolute', bottom: 4, right: 4, paddingHorizontal: 5, paddingVertical: 2,
    borderRadius: 6, fontFamily: FONTS.monoBold, fontSize: 10, color: '#FFFFFF', backgroundColor: '#0B112DDB',
  },
  title: { fontFamily: FONTS.display, fontSize: 16, letterSpacing: -0.4 },
  sub: { fontFamily: FONTS.medium, fontSize: 12, lineHeight: 17 },
  privacy: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10 },
});
