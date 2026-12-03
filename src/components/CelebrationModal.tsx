import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
              borderColor: palette.border,
            },
          ]}
        >
          <View style={[styles.archHalo, { backgroundColor: palette.primarySoft }]}>
            <BrandLogo size={76} />
          </View>

          <View style={[styles.badge, { backgroundColor: palette.successSoft }]}>
            <Ionicons name="checkmark-circle" size={16} color={palette.success} />
            <Text style={[styles.badgeText, { color: palette.success }]}>
              {t.celebration.badge}
            </Text>
          </View>

          <Text
            style={[
              styles.title,
              { color: palette.primary, fontFamily: FONTS.display },
            ]}
          >
            {t.celebration.title}
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: palette.textSecondary, fontFamily: FONTS.regular },
            ]}
          >
            {subtitleText}
          </Text>

          <View
            style={[
              styles.pill,
              { backgroundColor: palette.surfaceMuted },
            ]}
          >
            <Ionicons name="time-outline" size={16} color={palette.primary} />
            <Text
              style={[
                styles.pillText,
                { color: palette.text, fontFamily: FONTS.semibold },
              ]}
            >
              {t.celebration.itemsConfirmed(checkedCount)}
            </Text>
          </View>

          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.cta,
              cardShadow(palette),
              {
                backgroundColor: palette.primary,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.ctaText,
                { color: palette.textOnPrimary, fontFamily: FONTS.bold },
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
              { color: palette.textMuted, fontFamily: FONTS.display },
            ]}
          >
            {t.celebration.footer}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: RADII.xl,
    borderWidth: 1,
    padding: 28,
    alignItems: 'center',
  },
  archHalo: {
    width: 118,
    height: 118,
    borderRadius: 59,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    fontStyle: 'italic',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 18,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    marginBottom: 22,
  },
  pillText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  cta: {
    width: '100%',
    height: 52,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    fontSize: 13,
  },
});
