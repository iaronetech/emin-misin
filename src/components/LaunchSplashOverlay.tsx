import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { toLocaleUpper } from '../i18n/languages';
import { useApp } from '../store/AppContext';
import { FONTS } from '../theme/tokens';
import { BrandLogo } from './BrandLogo';

interface LaunchSplashOverlayProps {
  onFinished?: () => void;
}

/**
 * Minimalist Neo-Swiss Launch Splash Overlay:
 * Cobalt halo BrandLogo, bold "EMİN MİSİN?" wordmark, subtle blueprint grid,
 * slim progress indicator, and clean "developed by Iarone Tech" footer credit.
 */
export function LaunchSplashOverlay({ onFinished }: LaunchSplashOverlayProps) {
  const { palette, t, state } = useApp();
  const [visible, setVisible] = useState(true);
  const dismissedRef = useRef(false);

  const [containerOpacity] = useState(() => new Animated.Value(1));
  const [logoScale] = useState(() => new Animated.Value(0.9));
  const [logoOpacity] = useState(() => new Animated.Value(0.35));
  const [textTranslateY] = useState(() => new Animated.Value(8));
  const [textOpacity] = useState(() => new Animated.Value(0.25));
  const [barProgress] = useState(() => new Animated.Value(0));

  const useNative = Platform.OS !== 'web';

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    Animated.timing(containerOpacity, {
      toValue: 0,
      duration: 320,
      easing: Easing.out(Easing.quad),
      useNativeDriver: useNative,
    }).start(() => {
      setVisible(false);
      onFinished?.();
    });
  };

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 7,
        tension: 100,
        useNativeDriver: useNative,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: useNative,
      }),
      Animated.sequence([
        Animated.delay(80),
        Animated.parallel([
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 280,
            useNativeDriver: useNative,
          }),
          Animated.timing(textTranslateY, {
            toValue: 0,
            duration: 300,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: useNative,
          }),
        ]),
      ]),
    ]).start();

    Animated.timing(barProgress, {
      toValue: 1,
      duration: 1800,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      dismiss();
    }, 2050);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  const lang = state.preferences.language;
  const gridStroke =
    palette.mode === 'dark'
      ? 'rgba(148, 163, 184, 0.08)'
      : 'rgba(203, 213, 225, 0.45)';

  const barWidth = barProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['8%', '100%'],
  });

  return (
    <Animated.View
      style={[
        styles.overlay,
        {
          backgroundColor: palette.background,
          opacity: containerOpacity,
        },
      ]}
    >
      <Pressable style={styles.pressLayer} onPress={dismiss}>
        {/* Subtle Neo-Swiss architectural blueprint grid */}
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 420 860"
          preserveAspectRatio="xMidYMid slice"
          style={StyleSheet.absoluteFill}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <Line
              key={`v-${i}`}
              x1={i * 28}
              y1={0}
              x2={i * 28}
              y2={860}
              stroke={gridStroke}
              strokeWidth={1}
            />
          ))}
          {Array.from({ length: 32 }).map((_, i) => (
            <Line
              key={`h-${i}`}
              x1={0}
              y1={i * 28}
              x2={420}
              y2={i * 28}
              stroke={gridStroke}
              strokeWidth={1}
            />
          ))}
        </Svg>

        {/* Center Logo & Wordmark */}
        <View style={styles.centerBlock}>
          <Animated.View
            style={[
              styles.logoShadowWrap,
              {
                shadowColor: palette.primary,
                opacity: logoOpacity,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <BrandLogo size={122} showHalo />
          </Animated.View>

          <Animated.View
            style={[
              styles.copyWrap,
              {
                opacity: textOpacity,
                transform: [{ translateY: textTranslateY }],
              },
            ]}
          >
            <Text style={[styles.wordmark, { color: palette.text }]}>
              {toLocaleUpper(t.appName, lang)}
            </Text>
            <Text style={[styles.slogan, { color: palette.primary }]}>
              {t.appTagline}
            </Text>
          </Animated.View>
        </View>

        {/* Bottom Progress & Minimal Developer Credit */}
        <View style={styles.bottomBlock}>
          <View
            style={[
              styles.progressTrack,
              { backgroundColor: palette.borderStrong },
            ]}
          >
            <Animated.View
              style={[
                styles.progressFill,
                {
                  backgroundColor: palette.primary,
                  width: barWidth,
                },
              ]}
            />
          </View>

          <Text style={[styles.devCredit, { color: palette.textMuted }]}>
            developed by{' '}
            <Text style={[styles.devBrand, { color: palette.textSecondary }]}>
              Iarone Tech
            </Text>
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  pressLayer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 64,
    paddingBottom: 38,
    paddingHorizontal: 24,
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  logoShadowWrap: {
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.24,
    shadowRadius: 28,
    elevation: 10,
  },
  copyWrap: {
    alignItems: 'center',
    gap: 5,
  },
  wordmark: {
    fontFamily: FONTS.display,
    fontSize: 28,
    letterSpacing: -0.8,
  },
  slogan: {
    fontFamily: FONTS.displaySemi,
    fontSize: 14,
    letterSpacing: 0.1,
  },
  bottomBlock: {
    alignItems: 'center',
    gap: 14,
  },
  progressTrack: {
    width: 112,
    height: 3.5,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  devCredit: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    letterSpacing: 0.2,
  },
  devBrand: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
});
