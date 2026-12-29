import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { REWARD_PACKS, rewardProgress, rewardTiers, type RewardPack } from '../domain/rewardPacks';
import { getSoundPreset } from '../domain/soundCatalog';
import { resolveLocalizedSoundLabels } from '../i18n/localeRegistry';
import { rewardCopy } from '../i18n/rewardCopy';
import { useAppCore } from '../store/AppContext';
import { cardShadow, FONTS, type ThemePalette } from '../theme/tokens';
import { RewardArt } from './RewardArt';

const tierIcons = { standard: 'leaf-outline', special: 'sparkles', legendary: 'diamond' } as const;

export function RewardTierLabel({ pack, label, palette }: {
  pack: RewardPack;
  label: string;
  palette: ThemePalette;
}) {
  const tier = rewardTiers[pack];
  const color = tier === 'legendary' ? palette.warning : tier === 'special' ? palette.primary : palette.textSecondary;
  return (
    <View style={styles.tier}>
      <Ionicons name={tierIcons[tier]} color={color} size={12} />
      <Text style={[styles.tierLabel, { color }]}>{label}</Text>
    </View>
  );
}

const columns = 3;
const rows = Array.from({ length: Math.ceil(REWARD_PACKS.length / columns) },
  (_, i) => REWARD_PACKS.slice(i * columns, (i + 1) * columns));

export function RewardGallery() {
  const { state: { preferences }, palette } = useAppCore();
  const router = useRouter();
  const c = rewardCopy[preferences.language];
  return (
    <View style={styles.gallery}>
      <Text style={[styles.hint, { color: palette.textSecondary }]}>{c.pick}</Text>
      {rows.map((row) => (
        <View key={row[0]} style={styles.row}>
          {row.map((id) => {
            const { label } = resolveLocalizedSoundLabels(getSoundPreset(id), preferences.language);
            const { earned, required, unlocked: owned } = rewardProgress(preferences, id);
            const tier = c[rewardTiers[id]];
            const active = preferences.themePack === id;
            const selectedSound = preferences.notificationSound === id;
            return (
              <Pressable
                key={id}
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityValue={{ text: owned
                  ? `${tier} · ${c.unlocked}`
                  : `${tier} · ${c.locked} · ${c.ads} ${earned}/${required}` }}
                accessibilityState={{ selected: active }}
                onPress={() => router.push({ pathname: '/rewards', params: { pack: id } })}
                style={({ pressed }) => [
                  styles.tile, cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: active ? palette.primary : palette.border,
                    opacity: pressed ? 0.78 : 1 },
                ]}
              >
                <View style={styles.scene}>
                  <RewardArt pack={id} />
                  <View style={[styles.badge, owned && { backgroundColor: palette.primaryDark }]}>
                    <Ionicons name={owned ? 'checkmark' : 'lock-closed'} size={owned ? 15 : 11} color="#FFF" />
                    {!owned && <Text style={styles.count}>{earned}/{required}</Text>}
                  </View>
                  {(active || selectedSound) && (
                    <View style={styles.applied}>
                      {active && <Ionicons name="color-palette" size={14} color="#FFF" />}
                      {selectedSound && <Ionicons name="musical-note" size={14} color="#FFF" />}
                    </View>
                  )}
                </View>
                <View style={styles.caption}>
                  <Text style={[styles.label, { color: active ? palette.primary : palette.text }]}>{label}</Text>
                  <RewardTierLabel pack={id} label={tier} palette={palette} />
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  gallery: { gap: 12 },
  hint: { fontFamily: FONTS.medium, fontSize: 14, lineHeight: 20, marginBottom: 4 },
  row: { flexDirection: 'row', gap: 9 },
  tile: { flex: 1, minWidth: 0, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  scene: { width: '100%', aspectRatio: 1.25, overflow: 'hidden' },
  badge: { position: 'absolute', bottom: 6, right: 6, minHeight: 23, borderRadius: 12,
    flexDirection: 'row', gap: 4, paddingHorizontal: 6, alignItems: 'center', backgroundColor: '#0B112DDB' },
  count: { fontFamily: FONTS.monoBold, fontSize: 11, color: '#FFFFFF' },
  applied: { position: 'absolute', bottom: 6, left: 6, height: 23, borderRadius: 12, paddingHorizontal: 5,
    flexDirection: 'row', gap: 3, alignItems: 'center', backgroundColor: '#0B112DC9' },
  caption: { flex: 1, minHeight: 50, gap: 3, justifyContent: 'center', paddingHorizontal: 3, paddingVertical: 6 },
  tier: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 4, flexShrink: 1 },
  tierLabel: { fontFamily: FONTS.bold, flexShrink: 1, fontSize: 11 },
  label: { textAlign: 'center', fontFamily: FONTS.bold, fontSize: 12, letterSpacing: -0.3, lineHeight: 16 },
});
