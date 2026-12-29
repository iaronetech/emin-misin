import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { RewardPack } from '../domain/rewardPacks';
import { ScenicPanel } from './ScenicPanel';
import { convertTempFromC, toLocaleUpper } from '../i18n/languages';
import { getLocalePack } from '../i18n/localeRegistry';
import { cardShadow, FONTS, RADII, type ThemePalette } from '../theme/tokens';
import type { Language, TemperatureUnit, WeatherForecastSnapshot } from '../types/models';

interface SwissBentoHeaderProps {
  themePack?: RewardPack;
  palette: ThemePalette;
  lang: Language;
  tempUnit?: TemperatureUnit;
  checkedCount: number;
  totalCount: number;
  allChecked: boolean;
  remainingHint: string;
  allDoneLabel: string;
  weatherEnabled: boolean;
  forecast: WeatherForecastSnapshot | null;
  weatherLoading: boolean;
  weatherSuggestionTitle: string | null;
  calmDayHint: string;
  onRefreshWeather: () => void;
  onOpenWeatherSettings: () => void;
  onLocked: () => void;
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function SwissBentoHeader({
  themePack,
  palette,
  lang,
  tempUnit = 'C',
  checkedCount,
  totalCount,
  allChecked,
  remainingHint,
  allDoneLabel,
  weatherEnabled,
  forecast,
  weatherLoading,
  weatherSuggestionTitle,
  calmDayHint,
  onRefreshWeather,
  onOpenWeatherSettings,
  onLocked,
}: SwissBentoHeaderProps) {
  const prevAllChecked = useRef(allChecked);

  useEffect(() => {
    if (allChecked && !prevAllChecked.current && totalCount > 0) {
      onLocked();
    }
    prevAllChecked.current = allChecked;
  }, [allChecked, totalCount, onLocked]);

  const segCount = Math.max(1, Math.min(totalCount || 6, 10));
  const filledSegs =
    totalCount > 0
      ? Math.round((checkedCount / totalCount) * segCount)
      : 0;

  const pack = getLocalePack(lang);
  const statusBg = allChecked ? palette.successSolid : palette.primaryDark;
  const statusEyebrow =
    lang === 'tr'
      ? 'KONTROL DURUMU'
      : lang === 'en'
        ? 'CHECK STATUS'
        : toLocaleUpper(pack.ui.tabs.home, lang);
  const weatherBase = toLocaleUpper(pack.ui.weather.badgeLabel, lang);
  const weatherEyebrow = !weatherEnabled
    ? `${weatherBase} · ${toLocaleUpper(pack.dynamic.medReminderBadge.off, lang)}`
    : forecast?.isSimulated
      ? `${weatherBase} · ${toLocaleUpper(pack.ui.weather.simulatedBadge, lang)}`
      : weatherBase;
  const displayCurrent = forecast ? convertTempFromC(forecast.currentTempC, tempUnit) : null;
  const displayEvening = forecast ? convertTempFromC(forecast.eveningMinC, tempUnit) : null;

  const weatherAction = weatherEnabled ? onRefreshWeather : onOpenWeatherSettings;
  const weatherIcon = forecast && forecast.precipProbabilityMax >= 40
    ? 'umbrella-outline'
    : forecast && forecast.eveningMinC <= 12
      ? 'thermometer-outline'
      : 'partly-sunny-outline';
  const weatherMeta = forecast && forecast.precipProbabilityMax >= 30
    ? `${forecast.precipProbabilityMax}%`
    : `↓${displayEvening}°`;
  const weatherHint = weatherEnabled && forecast
    ? weatherSuggestionTitle ?? calmDayHint
    : weatherEnabled ? pack.ui.weather.refreshBtn : pack.ui.weather.cardTitle;

  const status = (
    <>
      <Text style={[styles.monoEyebrow, { color: '#FFFFFF' }]}>{statusEyebrow}</Text>
      <View style={themePack ? styles.scenicCounter : styles.counterRow}>
        <Text
          style={[styles.bigCounter, themePack && styles.scenicNumber]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {pad2(checkedCount)}/{pad2(totalCount)}
        </Text>
        <Text style={styles.leftSub}>{allChecked ? allDoneLabel : remainingHint}</Text>
      </View>
      <View style={styles.segmentsRow}>
        {Array.from({ length: segCount }, (_, idx) => (
          <View
            key={idx}
            style={[
              styles.segmentBar,
              { backgroundColor: idx < filledSegs ? '#FFFFFF' : 'rgba(255, 255, 255, 0.28)' },
            ]}
          />
        ))}
      </View>
    </>
  );

  if (themePack) {
    return (
      <View style={[styles.scenicCard, cardShadow(palette), { backgroundColor: palette.surface }]}>
        <ScenicPanel pack={themePack} color={statusBg}>{status}</ScenicPanel>
        <Pressable
          accessibilityRole="button"
          onPress={weatherAction}
          style={({ pressed }) => [
            styles.weatherStrip,
            { backgroundColor: pressed ? palette.primarySoft : palette.surface },
          ]}
        >
          <Ionicons name={weatherIcon} size={18} color={palette.primary} />
          <View style={styles.conditions}>
            <Text style={[styles.monoEyebrow, { color: palette.textMuted }]}>{weatherEyebrow}</Text>
            {weatherEnabled && forecast ? (
              <Text style={[styles.tempMeta, { color: palette.text }]}>
                {displayCurrent}°{tempUnit} · {weatherMeta}
              </Text>
            ) : null}
          </View>
          <Text style={[styles.weatherPillText, styles.stripHint, { color: palette.primary }]}>
            {weatherHint}
          </Text>
          {weatherLoading ? (
            <ActivityIndicator size="small" color={palette.primary} />
          ) : (
            <Ionicons
              name={weatherEnabled ? 'refresh-outline' : 'chevron-forward'}
              size={16}
              color={palette.primary}
            />
          )}
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.bentoRow}>
      <View
        style={[
          styles.bentoBox,
          styles.leftBox,
          cardShadow(palette),
          { backgroundColor: statusBg, borderColor: statusBg },
        ]}
      >
        {status}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={weatherAction}
        style={({ pressed }) => [
          styles.bentoBox,
          styles.rightBox,
          cardShadow(palette),
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <View style={styles.rightTopRow}>
          <Text
            style={[styles.monoEyebrow, { color: palette.textMuted }]}
          >
            {weatherEyebrow}
          </Text>
          {weatherLoading ? (
            <ActivityIndicator size="small" color={palette.primary} />
          ) : null}
        </View>

        {weatherEnabled && forecast ? (
          <>
            <View style={styles.tempRow}>
              <Text style={[styles.tempNum, { color: palette.text }]}>
                {displayCurrent}°{tempUnit}
              </Text>
              <Text style={[styles.tempMeta, { color: palette.primary }]}>
                {weatherMeta}
              </Text>
            </View>

            <View
              style={[
                styles.weatherPill,
                {
                  backgroundColor: weatherSuggestionTitle
                    ? palette.primarySoft
                    : palette.backgroundSoft,
                },
              ]}
            >
              <Ionicons
                name={weatherIcon}
                size={11}
                color={
                  weatherSuggestionTitle ? palette.primary : palette.textSecondary
                }
              />
              <Text
                style={[
                  styles.weatherPillText,
                  {
                    color: weatherSuggestionTitle
                      ? palette.primary
                      : palette.textSecondary,
                  },
                ]}
              >
                {weatherHint}
              </Text>
            </View>
          </>
        ) : (
          <>
            <View style={styles.tempRow}>
              <Ionicons
                name={weatherEnabled ? 'cloud-outline' : 'partly-sunny-outline'}
                size={19}
                color={palette.textMuted}
              />
              <Text style={[styles.tempOffText, { color: palette.textMuted }]}>
                {weatherEnabled ? `—°${tempUnit}` : pack.dynamic.medReminderBadge.off}
              </Text>
            </View>
            <View
              style={[
                styles.weatherPill,
                { backgroundColor: palette.primarySoft },
              ]}
            >
              <Ionicons name="refresh-outline" size={12} color={palette.primary} />
              <Text
                style={[styles.weatherPillText, { color: palette.primary }]}
              >
                {weatherHint}
              </Text>
            </View>
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  scenicCard: {
    borderRadius: RADII.lg,
    overflow: 'hidden',
  },
  scenicCounter: {
    gap: 2,
  },
  scenicNumber: {
    fontSize: 27,
    lineHeight: 32,
  },
  weatherStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 7,
  },
  conditions: {
    maxWidth: '45%',
    gap: 2,
  },
  stripHint: {
    textAlign: 'right',
    fontSize: 12,
  },
  bentoRow: {
    flexDirection: 'row',
    gap: 9,
  },
  bentoBox: {
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'space-between',
    minHeight: 84,
  },
  leftBox: {
    flex: 1.2,
  },
  rightBox: {
    flex: 1,
  },
  monoEyebrow: {
    fontFamily: FONTS.monoBold,
    fontSize: 9,
    letterSpacing: 0.8,
    flexShrink: 1,
  },
  counterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 4,
    marginTop: 4,
  },
  bigCounter: {
    fontFamily: FONTS.monoBold,
    fontSize: 22,
    lineHeight: 25,
    letterSpacing: -0.8,
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  segmentsRow: {
    flexDirection: 'row',
    gap: 3.5,
    marginTop: 8,
  },
  segmentBar: {
    flex: 1,
    height: 4.5,
    borderRadius: 2.5,
  },
  leftSub: {
    flexShrink: 1,
    textAlign: 'left',
    fontFamily: FONTS.medium,
    fontSize: 11,
    color: '#FFFFFF',
  },
  rightTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
    marginTop: 3,
  },
  tempNum: {
    fontFamily: FONTS.monoBold,
    fontSize: 22,
    lineHeight: 25,
    letterSpacing: -0.6,
    fontVariant: ['tabular-nums'],
  },
  tempMeta: {
    fontFamily: FONTS.monoBold,
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
  tempOffText: {
    fontFamily: FONTS.monoBold,
    fontSize: 15,
  },
  weatherPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
    paddingHorizontal: 6,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  weatherPillText: {
    flex: 1,
    fontFamily: FONTS.displaySemi,
    fontSize: 11,
  },
});
