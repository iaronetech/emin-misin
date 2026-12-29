import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { toLocaleUpper } from '../i18n/languages';
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import { BrandLogo } from './BrandLogo';

interface CelebrationModalProps {
  visible: boolean;
  checkedCount: number;
  onClose: () => void;
}

export function CelebrationModal({
  visible,
  checkedCount,
  onClose,
}: CelebrationModalProps) {
  const { palette, t, state } = useApp();
  const tone = state.preferences.notificationTone;
  const subtitleText =
    tone === 'troll'
      ? t.celebration.subtitleTroll
      : tone === 'friendly'
        ? t.celebration.subtitleFriendly
        : t.celebration.subtitleCalm;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            cardShadow(palette),
            {
              backgroundColor: palette.surface,
              borderColor: palette.borderStrong,
            },
          ]}
        >
          {/* Signal emerald Bento top banner */}
          <View style={[styles.topBand, { backgroundColor: palette.successSolid }]}>
            <View style={styles.bandRow}>
              <View style={styles.badge}>
                <Ionicons name="checkmark-circle" size={14} color="#FFFFFF" />
                <Text style={styles.badgeText}>
                  {toLocaleUpper(t.celebration.badge, state.preferences.language)}
                </Text>
              </View>
              <BrandLogo size={36} />
            </View>

            <Text style={styles.title}>{t.celebration.title}</Text>
            <Text style={styles.subtitle}>{subtitleText}</Text>
          </View>

          <View style={styles.body}>
            <View
              style={[
                styles.metricBox,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                },
              ]}
            >
              <Ionicons name="time-outline" size={16} color={palette.primary} />
              <Text
                style={[
                  styles.pillText,
                  { color: palette.text, fontFamily: FONTS.mono },
                ]}
              >
                {t.celebration.itemsConfirmed(checkedCount)}
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.cta,
                {
                  backgroundColor: palette.primary,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.ctaText,
                  { color: palette.textOnPrimary, fontFamily: FONTS.display },
                ]}
              >
                {t.celebration.cta}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color={palette.textOnPrimary}
              />
            </Pressable>

            <Text
              style={[
                styles.footer,
                { color: palette.textMuted, fontFamily: FONTS.medium },
              ]}
            >
              {t.celebration.footer}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  topBand: {
    padding: 22,
    gap: 8,
  },
  bandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0,0,0,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontFamily: FONTS.monoBold,
    fontSize: 10,
    letterSpacing: 0.7,
  },
  title: {
    color: '#FFFFFF',
    fontFamily: FONTS.display,
    fontSize: 25,
    letterSpacing: -0.6,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontFamily: FONTS.regular,
    fontSize: 13.5,
    lineHeight: 19,
  },
  body: {
    padding: 20,
    gap: 14,
    alignItems: 'center',
  },
  metricBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: RADII.md,
    borderWidth: 1.5,
  },
  pillText: {
    fontSize: 12.5,
  },
  cta: {
    width: '100%',
    height: 48,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 15,
  },
  footer: {
    fontSize: 12,
    textAlign: 'center',
  },
});
