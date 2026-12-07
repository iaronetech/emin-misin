import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppCore, useBanner } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import { BrandLogo } from './BrandLogo';

export function InAppNotificationBanner() {
  const { inAppBanner, dismissBanner } = useBanner();
  const { palette, state, t } = useAppCore();
  const insets = useSafeAreaInsets();

  if (!inAppBanner) return null;

  const isTroll = inAppBanner.kind === 'troll';
  const accentBg =
    inAppBanner.kind === 'reassure'
      ? palette.successSoft
      : inAppBanner.kind === 'remind' || isTroll
        ? palette.warningSoft
        : palette.primarySoft;

  const accentColor =
    inAppBanner.kind === 'reassure'
      ? palette.success
      : inAppBanner.kind === 'remind' || isTroll
        ? palette.warning
        : palette.primary;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { top: Math.max(insets.top + 8, 16) }]}
    >
      <Pressable
        onPress={dismissBanner}
        style={[
          styles.card,
          cardShadow(palette),
          {
            backgroundColor: palette.surfaceElevated,
            borderColor: accentColor,
          },
        ]}
      >
        <View style={[styles.iconWrap, { backgroundColor: accentBg }]}>
          <BrandLogo size={34} />
        </View>
        <View style={styles.textWrap}>
          <View style={styles.titleRow}>
            <Text
              style={[
                styles.title,
                { color: palette.text, fontFamily: FONTS.bold },
              ]}
              numberOfLines={1}
            >
              {inAppBanner.title}
            </Text>
            {isTroll ? (
              <Text
                style={[
                  styles.nowTag,
                  { color: accentColor, fontFamily: FONTS.semibold },
                ]}
              >
                {state.preferences.language === 'tr' ? 'şimdi' : '•'}
              </Text>
            ) : null}
          </View>
          <Text
            style={[
              styles.body,
              { color: palette.textSecondary, fontFamily: FONTS.regular },
            ]}
          >
            {inAppBanner.body}
          </Text>
        </View>
        <Pressable
          onPress={dismissBanner}
          accessibilityLabel={t.staySafe.bannerDismiss}
          style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
        >
          <Ionicons name="close" size={18} color={palette.textSecondary} />
        </Pressable>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 14,
    right: 14,
    zIndex: 999,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontSize: 13.5,
    fontWeight: '700',
    flex: 1,
  },
  nowTag: {
    fontSize: 11,
    fontWeight: '600',
  },
  body: {
    fontSize: 12.5,
    lineHeight: 17,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
