import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/store/AppContext';
import { FONTS } from '../../src/theme/tokens';

type TabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];

const TAB_META: Record<
  string,
  {
    href: '/(tabs)' | '/(tabs)/history' | '/(tabs)/stay-safe' | '/(tabs)/profile';
    active: keyof typeof Ionicons.glyphMap;
    inactive: keyof typeof Ionicons.glyphMap;
  }
> = {
  index: { href: '/(tabs)', active: 'home', inactive: 'home-outline' },
  history: { href: '/(tabs)/history', active: 'time', inactive: 'time-outline' },
  'stay-safe': {
    href: '/(tabs)/stay-safe',
    active: 'shield-checkmark',
    inactive: 'shield-checkmark-outline',
  },
  profile: { href: '/(tabs)/profile', active: 'person', inactive: 'person-outline' },
};

/**
 * Flush Neo-Swiss architectural bottom navigation bar:
 * crisp 1.5px top divider, pure surface, cobalt active indicator & bold grotesk labels.
 */
function SwissTabBar({ state, descriptors }: TabBarProps) {
  const { palette } = useApp();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        styles.barOuter,
        {
          backgroundColor: palette.tabBar,
          borderTopColor: palette.tabBarBorder,
          paddingBottom: Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 9),
        },
      ]}
    >
      <View style={styles.barRow}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label =
            typeof options.title === 'string' ? options.title : route.name;
          const meta = TAB_META[route.name] ?? {
            href: '/(tabs)' as const,
            active: 'ellipse' as const,
            inactive: 'ellipse-outline' as const,
          };

          const onPress = () => {
            if (!isFocused) {
              router.navigate(meta.href);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              style={styles.tabItem}
            >
              <View
                style={[
                  styles.activeRule,
                  {
                    backgroundColor: isFocused ? palette.primary : 'transparent',
                  },
                ]}
              />
              <Ionicons
                name={isFocused ? meta.active : meta.inactive}
                size={20}
                color={isFocused ? palette.primary : palette.textMuted}
              />
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isFocused ? palette.primary : palette.textMuted,
                    fontFamily: isFocused ? FONTS.display : FONTS.medium,
                  },
                ]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  const { t } = useApp();

  return (
    <Tabs
      tabBar={(props) => <SwissTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: t.tabs.home }} />
      <Tabs.Screen name="history" options={{ title: t.tabs.history }} />
      <Tabs.Screen name="stay-safe" options={{ title: t.tabs.staySafe }} />
      <Tabs.Screen name="profile" options={{ title: t.tabs.profile }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    borderTopWidth: 1.5,
    paddingHorizontal: 8,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 4,
    gap: 3,
    position: 'relative',
  },
  activeRule: {
    position: 'absolute',
    top: -1.5,
    width: 28,
    height: 2.5,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  tabLabel: {
    fontSize: 10.5,
    letterSpacing: -0.1,
  },
});
