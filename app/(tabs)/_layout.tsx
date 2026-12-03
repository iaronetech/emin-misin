import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../src/store/AppContext';
import { cardShadow, FONTS, RADII } from '../../src/theme/tokens';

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

function FloatingTabBar({ state, descriptors }: TabBarProps) {
  const { palette } = useApp();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        styles.barOuter,
        {
          backgroundColor: palette.background,
          paddingBottom: Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 10),
        },
      ]}
    >
      <View
        style={[
          styles.barPill,
          cardShadow(palette),
          {
            backgroundColor: palette.tabBar,
            borderColor: palette.tabBarBorder,
          },
        ]}
      >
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
              style={[
                styles.tabItem,
                isFocused && { backgroundColor: palette.primarySoft },
              ]}
            >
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
                    fontFamily: isFocused ? FONTS.bold : FONTS.medium,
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
      tabBar={(props) => <FloatingTabBar {...props} />}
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
    paddingHorizontal: 14,
    paddingTop: 6,
  },
  barPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.xl,
    borderWidth: 1,
    padding: 5,
    gap: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: RADII.lg,
    gap: 3,
  },
  tabLabel: {
    fontSize: 10.5,
  },
});
