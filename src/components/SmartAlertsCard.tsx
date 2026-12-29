import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getLocalizedItemTitle } from '../domain/logic';
import { formatSunsetHHMM } from '../domain/smartContextLogic';
import { useAppCore, useLiveSignals } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import type { SmartAlertKind } from '../types/models';

export function SmartAlertsCard() {
  const { palette, t, state } = useAppCore();
  const {
    smartAlertItems,
    batteryStatus,
    simulatedSmartAlert,
    setSmartAlertsEnabled,
    simulateSmartAlert,
  } = useLiveSignals();

  const [showTestTools, setShowTestTools] = useState(false);
  const lang = state.preferences.language;
  const forecast = state.weather.enabled ? state.weather.snapshot : null;
  const enabled = state.smartAlerts?.enabled ?? true;
  const sunsetHHMM = formatSunsetHHMM(forecast?.sunsetIso);

  const simOptions: { kind: SmartAlertKind; label: string }[] = [
    { kind: 'battery-low', label: t.smartAlerts.simBattery },
    { kind: 'sunset-approaching', label: t.smartAlerts.simSunset },
    { kind: 'sunday-evening', label: t.smartAlerts.simSunday },
    { kind: 'month-end-bills', label: t.smartAlerts.simMonthEnd },
    { kind: 'late-night', label: t.smartAlerts.simLateNight },
    { kind: 'stale-parking', label: t.smartAlerts.simStaleParking },
    { kind: 'tomorrow-rain', label: t.smartAlerts.simTomorrowRain },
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
            <Ionicons name="sparkles-outline" size={18} color={palette.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: palette.text }]}>
              {t.smartAlerts.cardTitle}
            </Text>
            <Text style={[styles.cardDescSmall, { color: palette.textMuted }]}>
              {t.smartAlerts.cardSubtitle}
            </Text>
          </View>
        </View>
        <Switch
          value={enabled}
          onValueChange={setSmartAlertsEnabled}
          accessibilityLabel={t.smartAlerts.cardTitle}
          trackColor={{ false: palette.borderStrong, true: palette.primary }}
          thumbColor={enabled ? palette.textOnPrimary : '#FFFFFF'}
        />
      </View>

      {enabled ? (
        <>
          <View
            style={[
              styles.summaryBox,
              {
                backgroundColor: palette.backgroundSoft,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[styles.signalLine, { color: palette.textSecondary }]}>
              {`🔋 ${
                batteryStatus.levelPercent !== null
                  ? `%${batteryStatus.levelPercent}${
                      batteryStatus.isCharging ? ' ⚡' : ''
                    }`
                  : t.smartAlerts.liveOnPhone
              }`}
              {sunsetHHMM ? `  •  🌆 ${sunsetHHMM}` : ''}
              {`  •  ✨ ${smartAlertItems.length} ${t.smartAlerts.activeUnit}`}
            </Text>

            {smartAlertItems.length > 0 ? (
              <View style={{ gap: 6 }}>
                {smartAlertItems.map((si) => (
                  <View
                    key={si.id}
                    style={[
                      styles.previewRow,
                      {
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Text style={[styles.previewText, { color: palette.text }]}>
                      {getLocalizedItemTitle(si, lang)}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={[styles.calmText, { color: palette.textSecondary }]}>
                {t.smartAlerts.calmHint}
              </Text>
            )}
          </View>

          {__DEV__ && <Pressable
            onPress={() => setShowTestTools((v) => !v)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showTestTools }}
            style={styles.drawerToggle}
          >
            <Text style={[styles.drawerToggleText, { color: palette.primary }]}>
              {t.smartAlerts.previewToggle}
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
                const active = simulatedSmartAlert === opt.kind;
                return (
                  <Pressable
                    key={opt.kind}
                    onPress={() => simulateSmartAlert(active ? null : opt.kind)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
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
              {simulatedSmartAlert ? (
                <Pressable
                  onPress={() => simulateSmartAlert(null)}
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
  signalLine: {
    fontFamily: FONTS.mono,
    fontSize: 11.5,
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
