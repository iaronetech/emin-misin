import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlueprintRadarVisual } from '../../src/components/BlueprintRadarVisual';
import { PhotoViewerModal } from '../../src/components/PhotoViewerModal';
import { RoutineModal } from '../../src/components/RoutineModal';
import { SoundPickerGrid } from '../../src/components/SoundPickerGrid';
import { WidgetPreviewCard } from '../../src/components/WidgetPreviewCard';
import {
  extractRecentProofPhotos,
  formatLocalDateKey,
  formatTimeHHMM,
  isSessionComplete,
  getLocalizedPastLabel,
} from '../../src/domain/logic';
import {
  computeNextInactiveTriggerDate,
  hasCheckedInToday,
  resolveTrollWeatherContext,
  type TrollContextKind,
} from '../../src/domain/trollNotifications';
import { describeWeatherCode } from '../../src/domain/weatherLogic';
import { formatSunsetHHMM } from '../../src/domain/smartContextLogic';
import { useApp } from '../../src/store/AppContext';
import { cardShadow, FONTS, RADII } from '../../src/theme/tokens';
import type { SmartAlertKind } from '../../src/types/models';

const RADIUS_OPTIONS = [100, 150, 250];
const TROLL_TIME_PRESETS: Array<{ hour: number; minute: number }> = [
  { hour: 10, minute: 30 },
  { hour: 11, minute: 30 },
  { hour: 13, minute: 0 },
  { hour: 16, minute: 0 },
];
type StaySafeSection = 'widget' | 'automation' | 'weather-proofs';

export default function StaySafeScreen() {
  const {
    palette,
    t,
    state,
    completedSession,
    weatherItems,
    weatherLoading,
    refreshWeather,
    setWeatherEnabled,
    simulateWeatherScenario,
    smartAlertItems,
    batteryStatus,
    simulatedSmartAlert,
    setSmartAlertsEnabled,
    simulateSmartAlert,
    setHomeLocationCurrent,
    toggleHomeRadar,
    setHomeRadius,
    simulateGeofenceExit,
    simulateGeofenceEnter,
    addRoutine,
    toggleRoutine,
    deleteRoutine,
    setTrollRemindersEnabled,
    setTrollReminderTime,
    triggerTrollNotificationNow,
  } = useApp();

  const lang = state.preferences.language;
  const safeNow = completedSession ? isSessionComplete(completedSession) : false;
  const forecast = state.weather.snapshot;
  const [activeSection, setActiveSection] = useState<StaySafeSection>('automation');
  const [showRadarTestTools, setShowRadarTestTools] = useState(false);
  const [showWeatherTestTools, setShowWeatherTestTools] = useState(false);
  const [showSmartTestTools, setShowSmartTestTools] = useState(false);
  const [routineModalOpen, setRoutineModalOpen] = useState(false);
  const [capturingLocation, setCapturingLocation] = useState(false);
  const [viewingPhoto, setViewingPhoto] = useState<{
    uri: string;
    caption: string;
    timestampIso: string;
  } | null>(null);

  const recentProofs = useMemo(
    () => extractRecentProofPhotos(state.sessions, 10),
    [state.sessions]
  );

  const trollStatusText = useMemo(() => {
    const now = new Date();
    const checkedToday = hasCheckedInToday(state.sessions, now);
    const hhmm = `${String(state.trollReminders.triggerHour).padStart(2, '0')}:${String(
      state.trollReminders.triggerMinute
    ).padStart(2, '0')}`;
    if (checkedToday) {
      return { checkedToday: true, text: t.troll.statusCheckedToday(hhmm) };
    }
    const nextDate = computeNextInactiveTriggerDate(
      state.sessions,
      state.trollReminders.triggerHour,
      state.trollReminders.triggerMinute,
      now
    );
    const isToday = formatLocalDateKey(nextDate) === formatLocalDateKey(now);
    if (!isToday) {
      return { checkedToday: false, text: t.troll.statusTomorrow(hhmm) };
    }
    const ctx = resolveTrollWeatherContext(state.weather.enabled ? forecast : null);
    const weatherLabel =
      ctx === 'rain'
        ? t.troll.weatherTagRain
        : ctx === 'cold-evening'
          ? t.troll.weatherTagCold
          : ctx === 'wind'
            ? t.troll.weatherTagWind
            : ctx === 'sun'
              ? t.troll.weatherTagSun
              : t.troll.weatherTagGeneral;
    return {
      checkedToday: false,
      text: t.troll.statusWaitingToday(hhmm, weatherLabel),
    };
  }, [
    state.sessions,
    state.trollReminders.triggerHour,
    state.trollReminders.triggerMinute,
    state.weather.enabled,
    forecast,
    t.troll,
  ]);

  const formatWeekdays = (days: number[]): string => {
    const sorted = [...days].sort((a, b) => a - b);
    if (sorted.length === 7) return t.staySafe.everyDay;
    if (sorted.join(',') === '1,2,3,4,5') return t.staySafe.weekdaysLabel;
    if (sorted.join(',') === '6,7') return t.staySafe.weekendsLabel;
    return sorted.map((d) => t.weekdaysShort[d - 1]).join(', ');
  };

  const showRadarError = (denied?: boolean) => {
    const title = denied ? t.staySafe.locationDeniedTitle : t.staySafe.radarOffTitle;
    const body = denied ? t.staySafe.locationDeniedBody : t.staySafe.locationFailedBody;
    if (Platform.OS === 'web') window.alert(`${title}\n${body}`);
    else Alert.alert(title, body);
  };

  const handleSetHomeLocation = async () => {
    setCapturingLocation(true);
    try {
      const res = await setHomeLocationCurrent();
      if (!res.ok) showRadarError(res.denied);
    } finally {
      setCapturingLocation(false);
    }
  };

  const handleToggleRadar = async (next: boolean) => {
    const res = await toggleHomeRadar(next);
    if (res.notificationsDenied) {
      Alert.alert(t.staySafe.notifDeniedTitle, t.staySafe.notifDeniedBody);
    } else if (!res.ok) {
      showRadarError(res.denied);
    }
  };

  const lastEvent = state.homeLocation.lastEvent;
  const lastOutcomeText =
    lastEvent?.outcome === 'reassured'
      ? t.staySafe.outcomeReassured
      : lastEvent?.outcome === 'reset'
        ? t.staySafe.outcomeReset
        : t.staySafe.outcomeReminded;

  const segments: {
    id: StaySafeSection;
    label: string;
    icon: 'phone-portrait-outline' | 'navigate-outline' | 'partly-sunny-outline';
  }[] = [
    { id: 'automation', label: t.staySafe.segAuto, icon: 'navigate-outline' },
    { id: 'widget', label: t.staySafe.segWidget, icon: 'phone-portrait-outline' },
    {
      id: 'weather-proofs',
      label: t.staySafe.segWeatherProof,
      icon: 'partly-sunny-outline',
    },
  ];

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: palette.background }]}
    >
      <View style={styles.pageShell}>
        {/* Compact Neo-Swiss Header + Status Badge */}
        <View style={styles.headerBlock}>
          <View style={styles.headerRow}>
            <Text
              style={[
                styles.title,
                { color: palette.text, fontFamily: FONTS.display },
              ]}
            >
              {t.staySafe.title.toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
            </Text>

            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: safeNow
                    ? palette.accentSoft
                    : state.homeLocation.enabled
                      ? palette.primarySoftStrong
                      : palette.surface,
                  borderColor: safeNow
                    ? palette.success
                    : state.homeLocation.enabled
                      ? palette.primary
                      : palette.border,
                },
              ]}
            >
              <Ionicons
                name={safeNow ? 'checkmark-circle' : 'shield-outline'}
                size={13}
                color={
                  safeNow
                    ? palette.success
                    : state.homeLocation.enabled
                      ? palette.primary
                      : palette.textMuted
                }
              />
              <Text
                style={[
                  styles.statusPillText,
                  {
                    color: safeNow
                      ? palette.success
                      : state.homeLocation.enabled
                        ? palette.primary
                        : palette.textSecondary,
                  },
                ]}
              >
                {completedSession && !safeNow
                  ? t.home.missingTitle.toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')
                  : completedSession
                    ? `${formatTimeHHMM(completedSession.completedAt)} ✓`
                    : state.homeLocation.enabled
                      ? lang === 'en'
                        ? 'RADAR ON'
                        : 'RADAR AÇIK'
                      : t.staySafe.statusPending.toLocaleUpperCase(
                          lang === 'tr' ? 'tr-TR' : 'en-US'
                        )}
              </Text>
            </View>
          </View>

          {/* Clean 3-Section Segmented Control — eliminates endless scrolling */}
          <View
            style={[
              styles.segmentedBar,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            {segments.map((seg) => {
              const active = activeSection === seg.id;
              return (
                <Pressable
                  key={seg.id}
                  onPress={() => setActiveSection(seg.id)}
                  style={[
                    styles.segBtn,
                    active && { backgroundColor: palette.primary },
                  ]}
                >
                  <Ionicons
                    name={seg.icon}
                    size={14}
                    color={active ? palette.textOnPrimary : palette.textSecondary}
                  />
                  <Text
                    style={[
                      styles.segText,
                      {
                        color: active
                          ? palette.textOnPrimary
                          : palette.textSecondary,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {seg.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* SECTION 1: WIDGET */}
          {activeSection === 'widget' ? <WidgetPreviewCard /> : null}

          {/* SECTION 2: AUTOMATION (Mom-Proverb Troll Alerts + Home Radar + Scheduled Routines) */}
          {activeSection === 'automation' ? (
            <View style={styles.sectionStack}>
              {/* HOME RADAR CARD */}
              <View
                style={[
                  styles.card,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <BlueprintRadarVisual
                  palette={palette}
                  lang={lang}
                  enabled={state.homeLocation.enabled}
                  latitude={state.homeLocation.latitude}
                  longitude={state.homeLocation.longitude}
                  radiusMeters={state.homeLocation.radiusMeters}
                  safeNow={safeNow}
                />

                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <View
                      style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}
                    >
                      <Ionicons name="navigate-outline" size={18} color={palette.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.cardTitle, { color: palette.text }]}>
                        {t.staySafe.radarTitle}
                      </Text>
                      <Text
                        style={[
                          styles.radarState,
                          {
                            color: state.homeLocation.enabled
                              ? palette.success
                              : palette.textMuted,
                          },
                        ]}
                      >
                        {state.homeLocation.enabled
                          ? t.staySafe.radarActive
                          : t.staySafe.radarInactive}
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={state.homeLocation.enabled}
                    onValueChange={(val) => void handleToggleRadar(val)}
                    trackColor={{ false: palette.borderStrong, true: palette.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <Text style={[styles.cardDesc, { color: palette.textSecondary }]}>
                  {t.staySafe.radarDesc}
                </Text>

                <View
                  style={[
                    styles.locationRow,
                    {
                      backgroundColor: palette.backgroundSoft,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <Ionicons
                    name="location-outline"
                    size={17}
                    color={
                      state.homeLocation.latitude != null
                        ? palette.primary
                        : palette.textMuted
                    }
                  />
                  <Text
                    style={[styles.locationText, { color: palette.text }]}
                    numberOfLines={1}
                  >
                    {state.homeLocation.latitude != null &&
                    state.homeLocation.longitude != null
                      ? t.staySafe.locationSaved(
                          state.homeLocation.latitude.toFixed(4),
                          state.homeLocation.longitude.toFixed(4)
                        )
                      : t.staySafe.locationNotSet}
                  </Text>
                  <Pressable
                    onPress={() => void handleSetHomeLocation()}
                    disabled={capturingLocation}
                    style={[
                      styles.inlineActionPill,
                      { backgroundColor: palette.primarySoft },
                    ]}
                  >
                    <Text
                      style={[
                        styles.inlineActionText,
                        { color: palette.primary },
                      ]}
                    >
                      {state.homeLocation.latitude != null
                        ? t.staySafe.updateLocation
                        : t.staySafe.setCurrentLocation}
                    </Text>
                  </Pressable>
                </View>

                {/* Radius selector */}
                <View style={styles.radiusRow}>
                  {RADIUS_OPTIONS.map((r) => {
                    const active = state.homeLocation.radiusMeters === r;
                    return (
                      <Pressable
                        key={r}
                        onPress={() => setHomeRadius(r)}
                        style={[
                          styles.radiusPill,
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
                            styles.radiusText,
                            {
                              color: active
                                ? palette.textOnPrimary
                                : palette.textSecondary,
                            },
                          ]}
                        >
                          {r} m
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {/* Collapsible Test Tools Drawer */}
                <Pressable
                  onPress={() => setShowRadarTestTools((v) => !v)}
                  style={styles.drawerToggle}
                >
                  <Text style={[styles.drawerToggleText, { color: palette.primary }]}>
                    {t.staySafe.testToolsToggle}
                  </Text>
                  <Ionicons
                    name={showRadarTestTools ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={palette.primary}
                  />
                </Pressable>

                {showRadarTestTools ? (
                  <View
                    style={[
                      styles.simBox,
                      {
                        backgroundColor: palette.backgroundSoft,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <View style={styles.simBtnsRow}>
                      <Pressable
                        onPress={() => void simulateGeofenceExit()}
                        style={[styles.simBtn, { backgroundColor: palette.primary }]}
                      >
                        <Ionicons
                          name="walk-outline"
                          size={15}
                          color={palette.textOnPrimary}
                        />
                        <Text
                          style={[styles.simBtnText, { color: palette.textOnPrimary }]}
                        >
                          {t.staySafe.simulateExit}
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={simulateGeofenceEnter}
                        style={[
                          styles.simBtn,
                          {
                            backgroundColor: palette.surface,
                            borderWidth: 1,
                            borderColor: palette.borderStrong,
                          },
                        ]}
                      >
                        <Ionicons name="home-outline" size={15} color={palette.primary} />
                        <Text style={[styles.simBtnText, { color: palette.primary }]}>
                          {t.staySafe.simulateEnter}
                        </Text>
                      </Pressable>
                    </View>
                    {lastEvent ? (
                      <Text style={[styles.lastEventText, { color: palette.primary }]}>
                        {t.staySafe.lastRadarEvent(
                          lastEvent.type,
                          formatTimeHHMM(lastEvent.at),
                          lastOutcomeText
                        )}
                      </Text>
                    ) : null}
                  </View>
                ) : null}
              </View>

              {/* SCHEDULED ROUTINES CARD */}
              <View
                style={[
                  styles.card,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <View
                      style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}
                    >
                      <Ionicons
                        name="notifications-outline"
                        size={18}
                        color={palette.primary}
                      />
                    </View>
                    <Text style={[styles.cardTitle, { color: palette.text }]}>
                      {t.staySafe.routinesTitle}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => setRoutineModalOpen(true)}
                    style={[styles.addSmallBtn, { backgroundColor: palette.primary }]}
                  >
                    <Ionicons name="add" size={16} color={palette.textOnPrimary} />
                    <Text
                      style={[styles.addSmallBtnText, { color: palette.textOnPrimary }]}
                    >
                      {t.staySafe.addRoutine}
                    </Text>
                  </Pressable>
                </View>

                {state.routines.length === 0 ? (
                  <Text style={[styles.emptyInline, { color: palette.textMuted }]}>
                    {t.staySafe.noRoutines}
                  </Text>
                ) : (
                  <View style={{ gap: 8 }}>
                    {state.routines.map((rt) => (
                      <View
                        key={rt.id}
                        style={[
                          styles.routineRow,
                          {
                            backgroundColor: palette.backgroundSoft,
                            borderColor: palette.border,
                          },
                        ]}
                      >
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.routineTime, { color: palette.primary }]}>
                            {String(rt.hour).padStart(2, '0')}:
                            {String(rt.minute).padStart(2, '0')}
                          </Text>
                          <Text style={[styles.routineLabel, { color: palette.text }]}>
                            {rt.label}
                          </Text>
                          <Text style={[styles.routineDays, { color: palette.textMuted }]}>
                            {formatWeekdays(rt.weekdays)}
                          </Text>
                        </View>

                        <Pressable
                          onPress={() => deleteRoutine(rt.id)}
                          hitSlop={8}
                          style={[styles.trashBtn, { backgroundColor: palette.surface }]}
                        >
                          <Ionicons
                            name="trash-outline"
                            size={15}
                            color={palette.textMuted}
                          />
                        </Pressable>

                        <Switch
                          value={rt.enabled}
                          onValueChange={() => {
                            void toggleRoutine(rt.id).then((ok) => {
                              if (!ok && !rt.enabled) {
                                Alert.alert(
                                  t.staySafe.notifDeniedTitle,
                                  t.staySafe.notifDeniedBody
                                );
                              }
                            });
                          }}
                          trackColor={{
                            false: palette.borderStrong,
                            true: palette.primary,
                          }}
                          thumbColor="#FFFFFF"
                        />
                      </View>
                    ))}
                  </View>
                )}
              </View>

              {/* MOM-PROVERB & TROLL WEATHER NOTIFICATIONS CARD */}
              <View
                style={[
                  styles.card,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <View
                      style={[styles.iconPill, { backgroundColor: palette.warningSoft }]}
                    >
                      <Ionicons
                        name="chatbubble-ellipses-outline"
                        size={18}
                        color={palette.warning}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.cardTitle,
                          { color: palette.text, fontFamily: FONTS.bold },
                        ]}
                      >
                        {t.troll.cardTitle}
                      </Text>
                      <Text
                        style={[
                          styles.cardDescSmall,
                          { color: palette.textMuted, fontFamily: FONTS.medium },
                        ]}
                      >
                        {t.troll.cardSubtitle}
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={state.trollReminders.enabled}
                    onValueChange={(val) => {
                      void setTrollRemindersEnabled(val).then((ok) => {
                        if (!ok && val) {
                          Alert.alert(
                            t.staySafe.notifDeniedTitle,
                            t.staySafe.notifDeniedBody
                          );
                        }
                      });
                    }}
                    trackColor={{ false: palette.borderStrong, true: palette.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <Text
                  style={[
                    styles.cardDesc,
                    { color: palette.textSecondary, fontFamily: FONTS.regular },
                  ]}
                >
                  {t.troll.cardDesc}
                </Text>

                {state.trollReminders.enabled ? (
                  <>
                    {/* Live smart status pill */}
                    <View
                      style={[
                        styles.trollStatusPill,
                        {
                          backgroundColor: trollStatusText.checkedToday
                            ? palette.successSoft
                            : palette.warningSoft,
                          borderColor: trollStatusText.checkedToday
                            ? palette.success
                            : palette.warning,
                        },
                      ]}
                    >
                      <Ionicons
                        name={
                          trollStatusText.checkedToday
                            ? 'checkmark-circle-outline'
                            : 'time-outline'
                        }
                        size={15}
                        color={
                          trollStatusText.checkedToday
                            ? palette.success
                            : palette.warning
                        }
                      />
                      <Text
                        style={[
                          styles.trollStatusText,
                          {
                            color: trollStatusText.checkedToday
                              ? palette.success
                              : palette.warning,
                            fontFamily: FONTS.semibold,
                          },
                        ]}
                      >
                        {trollStatusText.text}
                      </Text>
                    </View>

                    {/* Trigger hour presets */}
                    <View style={styles.trollTimeBlock}>
                      <Text
                        style={[
                          styles.trollTimeLabel,
                          { color: palette.textMuted, fontFamily: FONTS.semibold },
                        ]}
                      >
                        {t.troll.timeLabel}
                      </Text>
                      <View style={styles.radiusRow}>
                        {TROLL_TIME_PRESETS.map((preset) => {
                          const active =
                            state.trollReminders.triggerHour === preset.hour &&
                            state.trollReminders.triggerMinute === preset.minute;
                          const label = `${String(preset.hour).padStart(2, '0')}:${String(
                            preset.minute
                          ).padStart(2, '0')}`;
                          return (
                            <Pressable
                              key={label}
                              onPress={() =>
                                setTrollReminderTime(preset.hour, preset.minute)
                              }
                              style={[
                                styles.radiusPill,
                                {
                                  backgroundColor: active
                                    ? palette.primary
                                    : palette.backgroundSoft,
                                  borderColor: active
                                    ? palette.primary
                                    : palette.border,
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.radiusText,
                                  {
                                    color: active
                                      ? palette.textOnPrimary
                                      : palette.textSecondary,
                                    fontFamily: FONTS.bold,
                                  },
                                ]}
                              >
                                {label}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </View>
                    </View>
                  </>
                ) : null}

                {/* Compact Notification Sound Selector (Tap to Preview & Select) */}
                <SoundPickerGrid variant="compact" />

                {/* Instant live tester: random button + 5 context chips */}
                <Pressable
                  onPress={() => void triggerTrollNotificationNow()}
                  style={({ pressed }) => [
                    styles.trollRandomBtn,
                    {
                      backgroundColor: palette.primary,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}
                >
                  <Ionicons
                    name="sparkles-outline"
                    size={16}
                    color={palette.textOnPrimary}
                  />
                  <Text
                    style={[
                      styles.trollRandomBtnText,
                      { color: palette.textOnPrimary, fontFamily: FONTS.bold },
                    ]}
                  >
                    {t.troll.testRandomBtn}
                  </Text>
                </Pressable>

                <View style={styles.trollChipsWrap}>
                  {(
                    [
                      { ctx: 'rain', label: t.troll.ctxRain },
                      { ctx: 'cold-evening', label: t.troll.ctxCold },
                      { ctx: 'wind', label: t.troll.ctxWind },
                      { ctx: 'sun', label: t.troll.ctxSun },
                      { ctx: 'inactive', label: t.troll.ctxGeneral },
                    ] as Array<{ ctx: TrollContextKind; label: string }>
                  ).map((item) => (
                    <Pressable
                      key={item.ctx}
                      onPress={() => void triggerTrollNotificationNow(item.ctx)}
                      style={({ pressed }) => [
                        styles.trollCtxChip,
                        {
                          backgroundColor: palette.backgroundSoft,
                          borderColor: palette.border,
                          opacity: pressed ? 0.78 : 1,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.trollCtxChipText,
                          { color: palette.text, fontFamily: FONTS.semibold },
                        ]}
                      >
                        {item.label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ) : null}

          {/* SECTION 3: SMART WEATHER & PHOTO PROOFS */}
          {activeSection === 'weather-proofs' ? (
            <View style={styles.sectionStack}>
              {/* SMART WEATHER CARD */}
              <View
                style={[
                  styles.card,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <View
                      style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}
                    >
                      <Ionicons
                        name="partly-sunny-outline"
                        size={18}
                        color={palette.primary}
                      />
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
                    trackColor={{ false: palette.borderStrong, true: palette.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                {state.weather.enabled ? (
                  <>
                    {forecast ? (
                      <View
                        style={[
                          styles.weatherSummaryBox,
                          {
                            backgroundColor: palette.backgroundSoft,
                            borderColor: palette.border,
                          },
                        ]}
                      >
                        <View style={styles.weatherSummaryTop}>
                          <Text style={[styles.weatherBigTemp, { color: palette.primary }]}>
                            {forecast.currentTempC}°C
                          </Text>
                          <View style={{ flex: 1 }}>
                            <Text style={[styles.weatherCondText, { color: palette.text }]}>
                              {describeWeatherCode(forecast.weatherCode, lang)} •{' '}
                              {forecast.locationLabel}
                            </Text>
                            <Text style={[styles.weatherDetails, { color: palette.textMuted }]}>
                              {t.weather.eveningTemp(forecast.eveningMinC)} •{' '}
                              {t.weather.rainChance(forecast.precipProbabilityMax)}
                            </Text>
                          </View>
                          <Pressable
                            onPress={() => void refreshWeather(true)}
                            disabled={weatherLoading}
                            style={[
                              styles.refreshCircle,
                              { backgroundColor: palette.surface },
                            ]}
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
                                  styles.weatherPreviewRow,
                                  {
                                    backgroundColor: palette.surface,
                                    borderColor: palette.border,
                                  },
                                ]}
                              >
                                <Text
                                  style={[
                                    styles.weatherPreviewText,
                                    { color: palette.text },
                                  ]}
                                >
                                  {lang === 'en' && wi.titleEn ? wi.titleEn : wi.title}
                                </Text>
                              </View>
                            ))}
                          </View>
                        ) : (
                          <Text
                            style={[
                              styles.calmWeatherText,
                              { color: palette.textSecondary },
                            ]}
                          >
                            {t.weather.calmDayHint}
                          </Text>
                        )}
                      </View>
                    ) : null}

                    {/* Collapsible Weather Test Scenarios */}
                    <Pressable
                      onPress={() => setShowWeatherTestTools((v) => !v)}
                      style={styles.drawerToggle}
                    >
                      <Text style={[styles.drawerToggleText, { color: palette.primary }]}>
                        {t.staySafe.testToolsToggle}
                      </Text>
                      <Ionicons
                        name={showWeatherTestTools ? 'chevron-up' : 'chevron-down'}
                        size={16}
                        color={palette.primary}
                      />
                    </Pressable>

                    {showWeatherTestTools ? (
                      <View style={styles.weatherSimGrid}>
                        {(
                          [
                            { kind: 'rain', label: t.weather.simRain },
                            { kind: 'cold-evening', label: t.weather.simCold },
                            { kind: 'wind', label: t.weather.simWind },
                            { kind: 'sun', label: t.weather.simSun },
                            {
                              kind: 'freeze',
                              label: lang === 'en' ? '🥶 Freeze' : '🥶 Don',
                            },
                            {
                              kind: 'storm',
                              label: lang === 'en' ? '⛈️ Storm' : '⛈️ Fırtına',
                            },
                            {
                              kind: 'temp-swing',
                              label: lang === 'en' ? '🧅 Temp Swing' : '🧅 Isı Farkı',
                            },
                            {
                              kind: 'pollen',
                              label: lang === 'en' ? '🌾 Pollen' : '🌾 Polen / Toz',
                            },
                          ] as const
                        ).map((opt) => {
                          const active =
                            forecast?.isSimulated &&
                            forecast.simulationKind === opt.kind;
                          return (
                            <Pressable
                              key={opt.kind}
                              onPress={() => simulateWeatherScenario(opt.kind)}
                              style={[
                                styles.weatherSimBtn,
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
                                  styles.weatherSimText,
                                  {
                                    color: active
                                      ? palette.textOnPrimary
                                      : palette.text,
                                  },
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
                            style={[
                              styles.backLiveBtn,
                              { backgroundColor: palette.primarySoft },
                            ]}
                          >
                            <Text
                              style={[
                                styles.weatherSimText,
                                { color: palette.primary },
                              ]}
                            >
                              {t.weather.backToLive}
                            </Text>
                          </Pressable>
                        ) : null}
                      </View>
                    ) : null}
                  </>
                ) : null}
              </View>

              {/* LIVE SMART CONTEXT ALERTS CARD */}
              <View
                style={[
                  styles.card,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <View
                      style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}
                    >
                      <Ionicons
                        name="sparkles-outline"
                        size={18}
                        color={palette.primary}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.cardTitle, { color: palette.text }]}>
                        {lang === 'en'
                          ? 'Live Smart Worries'
                          : 'Canlı Akıllı Kaygılar'}
                      </Text>
                      <Text style={[styles.cardDescSmall, { color: palette.textMuted }]}>
                        {lang === 'en'
                          ? 'Battery, sunset, Sunday prep, month-end bills & parking memory'
                          : 'Pil, gün batımı, Pazar kalkanı, ay sonu fatura ve park hafızası'}
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={state.smartAlerts?.enabled ?? true}
                    onValueChange={setSmartAlertsEnabled}
                    trackColor={{ false: palette.borderStrong, true: palette.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                {state.smartAlerts?.enabled ?? true ? (
                  <>
                    <View
                      style={[
                        styles.weatherSummaryBox,
                        {
                          backgroundColor: palette.backgroundSoft,
                          borderColor: palette.border,
                        },
                      ]}
                    >
                      <Text
                        style={[styles.weatherDetails, { color: palette.textSecondary }]}
                      >
                        {`🔋 ${
                          batteryStatus.levelPercent !== null
                            ? `%${batteryStatus.levelPercent}${
                                batteryStatus.isCharging ? ' ⚡' : ''
                              }`
                            : lang === 'en'
                              ? 'Live on phone'
                              : 'Cihazda canlı'
                        }`}
                        {formatSunsetHHMM(forecast?.sunsetIso)
                          ? `  •  🌆 ${formatSunsetHHMM(forecast?.sunsetIso)}`
                          : ''}
                        {`  •  ✨ ${smartAlertItems.length} ${
                          lang === 'en' ? 'active' : 'aktif'
                        }`}
                      </Text>

                      {smartAlertItems.length > 0 ? (
                        <View style={{ gap: 6 }}>
                          {smartAlertItems.map((si) => (
                            <View
                              key={si.id}
                              style={[
                                styles.weatherPreviewRow,
                                {
                                  backgroundColor: palette.surface,
                                  borderColor: palette.border,
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.weatherPreviewText,
                                  { color: palette.text },
                                ]}
                              >
                                {lang === 'en' && si.titleEn ? si.titleEn : si.title}
                              </Text>
                            </View>
                          ))}
                        </View>
                      ) : (
                        <Text
                          style={[
                            styles.calmWeatherText,
                            { color: palette.textSecondary },
                          ]}
                        >
                          {lang === 'en'
                            ? 'All quiet right now — smart cards appear automatically when a live trigger fires.'
                            : 'Şu an sakin — canlı bir sinyal tetiklenince akıllı kaygı otomatik belirir.'}
                        </Text>
                      )}
                    </View>

                    <Pressable
                      onPress={() => setShowSmartTestTools((v) => !v)}
                      style={styles.drawerToggle}
                    >
                      <Text style={[styles.drawerToggleText, { color: palette.primary }]}>
                        {lang === 'en'
                          ? 'Preview live smart triggers'
                          : 'Canlı tetikleyicileri dene'}
                      </Text>
                      <Ionicons
                        name={showSmartTestTools ? 'chevron-up' : 'chevron-down'}
                        size={16}
                        color={palette.primary}
                      />
                    </Pressable>

                    {showSmartTestTools ? (
                      <View style={styles.weatherSimGrid}>
                        {(
                          [
                            {
                              kind: 'battery-low',
                              label: lang === 'en' ? '🔋 Low Battery' : '🔋 Düşük Pil',
                            },
                            {
                              kind: 'sunset-approaching',
                              label: lang === 'en' ? '🌆 Sunset' : '🌆 Gün Batımı',
                            },
                            {
                              kind: 'sunday-evening',
                              label: lang === 'en' ? '📅 Sunday Eve' : '📅 Pazar Akşamı',
                            },
                            {
                              kind: 'month-end-bills',
                              label: lang === 'en' ? '💸 Month-End' : '💸 Ay Sonu Fatura',
                            },
                            {
                              kind: 'late-night',
                              label: lang === 'en' ? '🌙 Late Night' : '🌙 Gece Geç',
                            },
                            {
                              kind: 'stale-parking',
                              label: lang === 'en' ? '🅿️ Old Park' : '🅿️ Dünkü Park',
                            },
                            {
                              kind: 'tomorrow-rain',
                              label: lang === 'en' ? '🥾 Tomorrow Rain' : '🥾 Yarın Yağış',
                            },
                          ] as Array<{ kind: SmartAlertKind; label: string }>
                        ).map((opt) => {
                          const active = simulatedSmartAlert === opt.kind;
                          return (
                            <Pressable
                              key={opt.kind}
                              onPress={() =>
                                simulateSmartAlert(active ? null : opt.kind)
                              }
                              style={[
                                styles.weatherSimBtn,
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
                                  styles.weatherSimText,
                                  {
                                    color: active
                                      ? palette.textOnPrimary
                                      : palette.text,
                                  },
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
                            style={[
                              styles.backLiveBtn,
                              { backgroundColor: palette.primarySoft },
                            ]}
                          >
                            <Text
                              style={[
                                styles.weatherSimText,
                                { color: palette.primary },
                              ]}
                            >
                              {t.weather.backToLive}
                            </Text>
                          </Pressable>
                        ) : null}
                      </View>
                    ) : null}
                  </>
                ) : null}
              </View>

              {/* RECENT PHOTO PROOFS GALLERY */}
              <View
                style={[
                  styles.card,
                  cardShadow(palette),
                  { backgroundColor: palette.surface, borderColor: palette.border },
                ]}
              >
                <View style={styles.cardTitleWrap}>
                  <View
                    style={[styles.iconPill, { backgroundColor: palette.primarySoft }]}
                  >
                    <Ionicons name="camera-outline" size={18} color={palette.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cardTitle, { color: palette.text }]}>
                      {t.staySafe.recentProofsTitle}
                    </Text>
                    <Text style={[styles.cardDescSmall, { color: palette.textMuted }]}>
                      {t.staySafe.recentProofsDesc}
                    </Text>
                  </View>
                </View>

                {recentProofs.length === 0 ? (
                  <View
                    style={[
                      styles.emptyProofBox,
                      {
                        backgroundColor: palette.backgroundSoft,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Text style={[styles.emptyInline, { color: palette.textMuted }]}>
                      {t.staySafe.noProofs}
                    </Text>
                  </View>
                ) : (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ gap: 10 }}
                  >
                    {recentProofs.map((item) => (
                      <Pressable
                        key={item.id}
                        onPress={() =>
                          setViewingPhoto({
                            uri: item.event.photoUri!,
                            caption: getLocalizedPastLabel(item.event, lang),
                            timestampIso: item.event.checkedAt,
                          })
                        }
                        style={[
                          styles.proofCard,
                          {
                            backgroundColor: palette.backgroundSoft,
                            borderColor: palette.border,
                          },
                        ]}
                      >
                        <Image
                          source={{ uri: item.event.photoUri }}
                          style={styles.proofImg}
                        />
                        <View style={styles.proofMeta}>
                          <Text
                            style={[styles.proofLabel, { color: palette.text }]}
                            numberOfLines={1}
                          >
                            {getLocalizedPastLabel(item.event, lang)}
                          </Text>
                          <Text style={[styles.proofTime, { color: palette.textMuted }]}>
                            {formatTimeHHMM(item.event.checkedAt)}
                          </Text>
                        </View>
                      </Pressable>
                    ))}
                  </ScrollView>
                )}
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>

      <RoutineModal
        visible={routineModalOpen}
        onClose={() => setRoutineModalOpen(false)}
        onSave={(data) => {
          void addRoutine(data).then((ok) => {
            if (!ok) {
              Alert.alert(t.staySafe.notifDeniedTitle, t.staySafe.notifDeniedBody);
            }
          });
        }}
      />

      <PhotoViewerModal
        visible={Boolean(viewingPhoto)}
        uri={viewingPhoto?.uri ?? null}
        caption={viewingPhoto?.caption}
        timestampIso={viewingPhoto?.timestampIso}
        onClose={() => setViewingPhoto(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  pageShell: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  headerBlock: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 10,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  title: {
    fontSize: 22,
    letterSpacing: -0.6,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.sm,
    borderWidth: 1.5,
  },
  statusPillText: {
    fontFamily: FONTS.monoBold,
    fontSize: 10,
    letterSpacing: 0.4,
  },
  segmentedBar: {
    flexDirection: 'row',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    padding: 3.5,
    gap: 4,
  },
  segBtn: {
    flex: 1,
    height: 36,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 6,
  },
  segText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
  },
  sectionStack: {
    gap: 12,
  },
  card: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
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
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  radarState: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 1,
  },
  cardDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
  cardDescSmall: {
    fontSize: 12,
    marginTop: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingLeft: 11,
    paddingRight: 6,
    paddingVertical: 6,
  },
  locationText: {
    fontSize: 12.5,
    fontWeight: '600',
    flex: 1,
  },
  inlineActionPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  inlineActionText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  radiusRow: {
    flexDirection: 'row',
    gap: 8,
  },
  radiusPill: {
    flex: 1,
    height: 34,
    borderRadius: RADII.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radiusText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  drawerToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 4,
  },
  drawerToggleText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  simBox: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 10,
    gap: 8,
  },
  simBtnsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  simBtn: {
    flex: 1,
    height: 38,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 8,
  },
  simBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  lastEventText: {
    fontSize: 11.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  addSmallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADII.sm,
  },
  addSmallBtnText: {
    fontFamily: FONTS.display,
    fontSize: 12,
  },
  routineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    padding: 12,
    gap: 10,
  },
  routineTime: {
    fontFamily: FONTS.monoBold,
    fontSize: 18,
    letterSpacing: -0.5,
    fontVariant: ['tabular-nums'],
  },
  routineLabel: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
  },
  routineDays: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    marginTop: 2,
  },
  trashBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherSummaryBox: {
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 10,
  },
  weatherSummaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  weatherBigTemp: {
    fontFamily: FONTS.monoBold,
    fontSize: 26,
    letterSpacing: -0.8,
    fontVariant: ['tabular-nums'],
  },
  weatherCondText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  weatherDetails: {
    fontSize: 12,
    marginTop: 1,
  },
  refreshCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherPreviewRow: {
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  weatherPreviewText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  calmWeatherText: {
    fontSize: 12.5,
  },
  weatherSimGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  weatherSimBtn: {
    flexGrow: 1,
    minWidth: '45%',
    height: 36,
    borderRadius: RADII.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  backLiveBtn: {
    width: '100%',
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherSimText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  emptyInline: {
    fontSize: 13,
    lineHeight: 19,
  },
  emptyProofBox: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 14,
  },
  proofCard: {
    width: 128,
    borderRadius: RADII.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  proofImg: {
    width: '100%',
    height: 92,
    backgroundColor: '#122422',
  },
  proofMeta: {
    padding: 8,
    gap: 2,
  },
  proofLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  proofTime: {
    fontSize: 11,
  },
  trollStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  trollStatusText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
  },
  trollTimeBlock: {
    gap: 6,
  },
  trollTimeLabel: {
    fontSize: 11.5,
  },
  trollRandomBtn: {
    height: 44,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 16,
  },
  trollRandomBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  trollChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  trollCtxChip: {
    height: 34,
    borderRadius: RADII.pill,
    borderWidth: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trollCtxChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
