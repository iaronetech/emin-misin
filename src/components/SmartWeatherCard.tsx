import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getLocalizedItemTitle } from '../domain/logic';
import { privacyCopy } from '../i18n/privacy';
import { describeWeatherCode } from '../domain/weatherLogic';
import { convertTempFromC, formatTemperature } from '../i18n/languages';
import { useAppCore, useLiveSignals } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import type { WeatherSuggestionKind } from '../types/models';

export function SmartWeatherCard() {
  const { palette, t, state } = useAppCore();
  const {
    weatherItems,
    weatherLoading,
    refreshWeather,
    setWeatherEnabled,
    simulateWeatherScenario,
  } = useLiveSignals();

  const [showTestTools, setShowTestTools] = useState(false);
  const lang = state.preferences.language;
  const tempUnit = state.preferences.temperatureUnit ?? 'C';
  const forecast = state.weather.snapshot;

  const coldSimLabel =
    tempUnit === 'F'
      ? t.weather.simCold.replace(/8\s?°C/, formatTemperature(8, 'F'))
      : t.weather.simCold;

  const simOptions: { kind: WeatherSuggestionKind; label: string }[] = [
    { kind: 'rain', label: t.weather.simRain },
    { kind: 'cold-evening', label: coldSimLabel },
    { kind: 'wind', label: t.weather.simWind },
    { kind: 'sun', label: t.weather.simSun },
    { kind: 'freeze', label: t.weather.simFreeze },
    { kind: 'storm', label: t.weather.simStorm },
    { kind: 'temp-swing', label: t.weather.simTempSwing },
    { kind: 'pollen', label: t.weather.simPollen },
  ];

  return (
    <View
      style={[
        styles.card,
        cardShadow(palette),
        { backgroundColor: palette.surface, borderColor: palette.border },
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleWrap}>
          <View style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}>
            <Ionicons name="partly-sunny-outline" size={18} color={palette.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: palette.text }]}>
              {t.weather.cardTitle}
            </Text>
            <Text style={[styles.cardDescSmall, { color: palette.textMuted }]}>
              {t.weather.cardSubtitle}
            </Text>
          </View>
        </View>
        <Switch
          value={state.weather.enabled}
          onValueChange={setWeatherEnabled}
          accessibilityLabel={t.weather.cardTitle}
          trackColor={{ false: palette.borderStrong, true: palette.primary }}
          thumbColor={state.weather.enabled ? palette.textOnPrimary : '#FFFFFF'}
        />
      </View>

      <Text style={[styles.details, { color: palette.textSecondary }]}>
        {privacyCopy[lang].weather}
      </Text>
      {state.weather.enabled ? (
        <>
          {forecast ? (
            <View
              style={[
                styles.summaryBox,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                },
              ]}
            >
              <View style={styles.summaryTop}>
                <Text style={[styles.bigTemp, { color: palette.primary }]}>
                  {formatTemperature(forecast.currentTempC, tempUnit)}
                </Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.condText, { color: palette.text }]}>
                    {describeWeatherCode(forecast.weatherCode, lang)} •{' '}
                    {forecast.locationLabel}
                  </Text>
                  <Text style={[styles.details, { color: palette.textMuted }]}>
                    {tempUnit === 'F'
                      ? t.weather
                          .eveningTemp(convertTempFromC(forecast.eveningMinC, 'F'))
                          .replace(/\s?°C/, '°F')
                      : t.weather.eveningTemp(forecast.eveningMinC)}{' '}
                    • {t.weather.rainChance(forecast.precipProbabilityMax)}
                  </Text>
                </View>
                <Pressable
                  onPress={() => void refreshWeather(true)}
                  disabled={weatherLoading}
                  accessibilityRole="button"
                  accessibilityLabel={t.weather.refreshBtn}
                  style={[styles.refreshCircle, { backgroundColor: palette.surface }]}
                >
                  {weatherLoading ? (
                    <ActivityIndicator size="small" color={palette.primary} />
                  ) : (
                    <Ionicons
                      name="refresh-outline"
                      size={16}
                      color={palette.primary}
                    />
                  )}
                </Pressable>
              </View>

              {weatherItems.length > 0 ? (
                <View style={{ gap: 6 }}>
                  {weatherItems.map((wi) => (
                    <View
                      key={wi.id}
                      style={[
                        styles.previewRow,
                        {
                          backgroundColor: palette.surface,
                          borderColor: palette.border,
                        },
                      ]}
                    >
                      <Text style={[styles.previewText, { color: palette.text }]}>
                        {getLocalizedItemTitle(wi, lang)}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={[styles.calmText, { color: palette.textSecondary }]}>
                  {t.weather.calmDayHint}
                </Text>
              )}
            </View>
          ) : weatherLoading ? (
            <ActivityIndicator color={palette.primary} />
          ) : (
            <Pressable accessibilityRole="button" onPress={() => void refreshWeather(true)}>
              <Text style={[styles.details, { color: palette.textSecondary }]}>
                {privacyCopy[lang].unavailable}
              </Text>
              <Text style={[styles.drawerToggleText, { color: palette.primary }]}>
                {t.weather.refreshBtn}
              </Text>
            </Pressable>
          )}

          {__DEV__ && <Pressable
            onPress={() => setShowTestTools((v) => !v)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showTestTools }}
            style={styles.drawerToggle}
          >
            <Text style={[styles.drawerToggleText, { color: palette.primary }]}>
              {t.staySafe.testToolsToggle}
            </Text>
            <Ionicons
              name={showTestTools ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={palette.primary}
            />
          </Pressable>}

          {__DEV__ && showTestTools ? (
            <View style={styles.simGrid}>
              {simOptions.map((opt) => {
                const active =
                  forecast?.isSimulated && forecast.simulationKind === opt.kind;
                return (
                  <Pressable
                    key={opt.kind}
                    onPress={() => simulateWeatherScenario(opt.kind)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: Boolean(active) }}
                    style={[
                      styles.simBtn,
                      {
                        backgroundColor: active
                          ? palette.primary
                          : palette.backgroundSoft,
                        borderColor: active ? palette.primary : palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.simText,
                        { color: active ? palette.textOnPrimary : palette.text },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
              {forecast?.isSimulated ? (
                <Pressable
                  onPress={() => void refreshWeather(true)}
                  accessibilityRole="button"
                  style={[styles.backLiveBtn, { backgroundColor: palette.primarySoft }]}
                >
                  <Text style={[styles.simText, { color: palette.primary }]}>
                    {t.weather.backToLive}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconPill: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: FONTS.displaySemi,
    fontSize: 15,
  },
  cardDescSmall: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 1,
  },
  summaryBox: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bigTemp: {
    fontFamily: FONTS.monoBold,
    fontSize: 24,
    letterSpacing: -0.5,
  },
  condText: {
    fontFamily: FONTS.semibold,
    fontSize: 13,
  },
  details: {
    fontFamily: FONTS.regular,
    fontSize: 11.5,
    marginTop: 1,
  },
  refreshCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewRow: {
    borderRadius: RADII.sm,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  previewText: {
    fontFamily: FONTS.medium,
    fontSize: 12.5,
    lineHeight: 17,
  },
  calmText: {
    fontFamily: FONTS.regular,
    fontSize: 12.5,
    lineHeight: 17,
  },
  drawerToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  drawerToggleText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12.5,
  },
  simGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  simBtn: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  simText: {
    fontFamily: FONTS.semibold,
    fontSize: 12,
  },
  backLiveBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.pill,
  },
});
