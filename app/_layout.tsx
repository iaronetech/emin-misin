import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  Text,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  IBMPlexMono_500Medium,
  IBMPlexMono_600SemiBold,
  IBMPlexMono_700Bold,
} from '@expo-google-fonts/ibm-plex-mono';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { dataCopy } from '../src/i18n/dataCopy';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppErrorBoundary } from '../src/components/AppErrorBoundary';
import { InAppNotificationBanner } from '../src/components/InAppNotificationBanner';
import { LaunchSplashOverlay } from '../src/components/LaunchSplashOverlay';
import { AppProvider, useApp } from '../src/store/AppContext';

// Import geofencing once at root so background TaskManager task registers at launch
import '../src/services/geofencing';

function RootNavigator() {
  const { hydrated, state, palette, saveError, retrySave, t } = useApp();
  const copy = dataCopy[state.preferences.language];
  const conflict = saveError === 'conflict' && Platform.OS === 'web';
  const segments = useSegments();
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const [fontsLoaded, fontError] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
    IBMPlexMono_500Medium,
    IBMPlexMono_600SemiBold,
    IBMPlexMono_700Bold,
  });
  const [fontTimedOut, setFontTimedOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFontTimedOut(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const fontsReady = fontsLoaded || Boolean(fontError) || fontTimedOut;

  useEffect(() => {
    if (!hydrated || !fontsReady) return;
    const inOnboarding = segments[0] === 'onboarding';
    if (!state.preferences.onboardingCompleted && !inOnboarding) {
      router.replace('/onboarding');
    } else if (state.preferences.onboardingCompleted && inOnboarding) {
      router.replace('/(tabs)');
    }
  }, [hydrated, fontsReady, state.preferences.onboardingCompleted, segments, router]);

  const isDesktopWeb = Platform.OS === 'web' && width > 520;

  if (!hydrated || !fontsReady) {
    return (
      <View
        style={[
          styles.loading,
          { backgroundColor: isDesktopWeb ? palette.outerBackdrop : palette.background },
        ]}
      >
        {!hydrated && saveError ? (
          <>
            <Text accessibilityRole="alert" style={[styles.readError, { color: palette.text }]}>
              {t.home.storageErrorTitle}
            </Text>
            <Pressable accessibilityRole="button" style={styles.retry} onPress={retrySave}>
              <Text style={{ color: palette.primary, fontWeight: '700' }}>{copy.retry}</Text>
            </Pressable>
          </>
        ) : (
          <ActivityIndicator size="large" color={palette.primary} />
        )}
      </View>
    );
  }

  const appContent = (
    <View style={[styles.appInner, { backgroundColor: palette.background }]}>
      <StatusBar style={palette.mode === 'dark' ? 'light' : 'dark'} />
      {saveError && (
        <SafeAreaView edges={['top']} style={{ backgroundColor: palette.warningSoft }}>
          <View style={styles.saveWarning}>
            <Text accessibilityRole="alert" accessibilityLiveRegion="assertive"
              style={{ color: palette.text, flex: 1 }}>
              {conflict ? copy.conflict : copy.unsaved}
            </Text>
            <Pressable accessibilityRole="button" style={styles.retry}
              onPress={conflict ? () => window.location.reload() : retrySave}>
              <Text style={{ color: palette.text, fontWeight: '700' }}>
                {conflict ? copy.reload : copy.retry}
              </Text>
            </Pressable>
          </View>
        </SafeAreaView>
      )}
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: palette.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="rewards" />
      </Stack>
      <InAppNotificationBanner />
      <LaunchSplashOverlay />
    </View>
  );

  if (isDesktopWeb) {
    return (
      <View
        style={[
          styles.desktopStage,
          { backgroundColor: palette.outerBackdrop },
        ]}
      >
        <View
          style={[
            styles.phoneCanvas,
            {
              backgroundColor: palette.background,
              borderColor: palette.borderStrong,
              maxHeight: Math.min(height - 32, 860),
              shadowColor: palette.shadowColor,
            },
          ]}
        >
          {appContent}
        </View>
      </View>
    );
  }

  return appContent;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppErrorBoundary>
        <AppProvider>
          <RootNavigator />
        </AppProvider>
      </AppErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  readError: { textAlign: 'center', padding: 16, fontSize: 17 },
  saveWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  retry: { minHeight: 44, justifyContent: 'center', maxWidth: '38%' },
  appInner: {
    flex: 1,
    overflow: 'hidden',
  },
  desktopStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  phoneCanvas: {
    width: 420,
    flex: 1,
    borderRadius: 30,
    borderWidth: 1.5,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.14,
    shadowRadius: 38,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
