import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandLogo } from '../../src/components/BrandLogo';
import { RewardEntry } from '../../src/components/RewardEntry';
import { CelebrationModal } from '../../src/components/CelebrationModal';
import { ChecklistItemCard } from '../../src/components/ChecklistItemCard';
import { ItemCountdownModal } from '../../src/components/ItemCountdownModal';
import { ItemEditorModal } from '../../src/components/ItemEditorModal';
import { ItemReminderModal } from '../../src/components/ItemReminderModal';
import { MissingChecksModal } from '../../src/components/MissingChecksModal';
import { OptionalChecksModal } from '../../src/components/OptionalChecksModal';
import { PhotoViewerModal } from '../../src/components/PhotoViewerModal';
import { QuickCheckInModal } from '../../src/components/QuickCheckInModal';
import { ScenarioModal } from '../../src/components/ScenarioModal';
import { ScenicPanel } from '../../src/components/ScenicPanel';
import { SwissBentoHeader } from '../../src/components/SwissBentoHeader';
import { DEFAULT_SCENARIOS, formatLocalDateKey } from '../../src/domain/defaults';
import {
  buildMissedChecks,
  formatMissedTitles,
  formatTimeHHMM,
  getChecklistItems,
  getLocalizedItemTitle,
  getLocalizedPastLabel,
  getLocalizedScenarioName,
  isSessionComplete,
} from '../../src/domain/logic';
import {
  getItemEmoji,
  getWittyItemSubtitle,
  pickWittyPeaceSubtitle,
} from '../../src/domain/wittyCopy';
import { partitionDynamicAlerts } from '../../src/domain/smartContextLogic';
import { isQuickMessageItem } from '../../src/domain/smartFeaturesLogic';
import { toLocaleUpper } from '../../src/i18n/languages';
import { getLocalePack } from '../../src/i18n/localeRegistry';
import { checklistCopy } from '../../src/i18n/checklistCopy';
import { openLocationInMaps } from '../../src/services/parkingLocation';
import { useApp } from '../../src/store/AppContext';
import { cardShadow, FONTS, RADII } from '../../src/theme/tokens';
import type { ChecklistItem } from '../../src/types/models';

const BUILT_IN_DEFAULT_ITEM_IDS = new Set(
  DEFAULT_SCENARIOS.flatMap((sc) => sc.items.map((it) => it.id))
);

export default function HomeScreen() {
  const {
    palette,
    t,
    state,
    activeScenario,
    completedSession,
    humorSeed,
    itemHumorBumps,
    shuffleJokes,
    weatherItems,
    weatherLoading,
    refreshWeather,
    dismissWeatherSuggestion,
    restoreDismissedWeather,
    smartAlertItems,
    dismissSmartAlert,
    restoreDismissedSmartAlerts,
    toggleItemCheck,
    captureLocationForItem,
    checkAllActiveItems,
    playDoorLocked,
    attachPhotoProof,
    removePhotoProof,
    addItem,
    updateItem,
    toggleScenarioItemEnabled,
    toggleItemCritical,
    deleteItem,
    moveItem,
    completeDeparture,
    startNewDeparture,
  } = useApp();

  const router = useRouter();
  const lang = state.preferences.language;
  const themePack = state.preferences.themePack;
  const tempUnit = state.preferences.temperatureUnit ?? 'C';
  const pack = getLocalePack(lang);
  const misc = pack.dynamic.misc;
  const tone = state.preferences.notificationTone;
  const radarActive = Platform.OS !== 'web' && state.homeLocation.enabled;
  const forecast = state.weather.enabled ? state.weather.snapshot : null;

  const [scenarioModalOpen, setScenarioModalOpen] = useState(false);
  const [optionalModalOpen, setOptionalModalOpen] = useState(false);
  const [itemEditorOpen, setItemEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null);
  const [reminderModalItem, setReminderModalItem] = useState<ChecklistItem | null>(
    null
  );
  const [countdownModalItem, setCountdownModalItem] =
    useState<ChecklistItem | null>(null);
  const [quickMessageItem, setQuickMessageItem] = useState<ChecklistItem | null>(
    null
  );
  const [rushMode, setRushMode] = useState(false);
  const [showAllDynamic, setShowAllDynamic] = useState(false);
  const [countdownNowMs, setCountdownNowMs] = useState(() => Date.now());
  const [celebrationCount, setCelebrationCount] = useState<number | null>(null);
  const [missingPromptOpen, setMissingPromptOpen] = useState(false);
  const [photoSheetItem, setPhotoSheetItem] = useState<ChecklistItem | null>(null);
  const [viewingPhoto, setViewingPhoto] = useState<{
    uri: string;
    caption: string;
    timestampIso?: string;
    itemId?: string;
  } | null>(null);
  const [editOrderMode, setEditOrderMode] = useState(false);

  const animateLayout = () => {
    if (Platform.OS !== 'web') {
      if (
        Platform.OS === 'android' &&
        UIManager.setLayoutAnimationEnabledExperimental
      ) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
  };

  const visibleBaseItems = useMemo(
    () => getChecklistItems(activeScenario, lang),
    [activeScenario, lang]
  );

  const dynamicPartition = useMemo(() => {
    const criticalCount = [...weatherItems, ...smartAlertItems].filter((it) => it.isCritical).length;
    return partitionDynamicAlerts(weatherItems, smartAlertItems, Math.max(2, criticalCount));
  }, [weatherItems, smartAlertItems]);

  const allChecklistItems = useMemo(
    () => getChecklistItems(activeScenario, lang, [
      ...dynamicPartition.visible, ...dynamicPartition.overflow,
    ]),
    [activeScenario, lang, dynamicPartition]
  );

  const activeCountdownCount = Object.keys(state.itemCountdowns ?? {}).length;
  useEffect(() => {
    if (activeCountdownCount === 0) return;
    const id = setInterval(() => setCountdownNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [activeCountdownCount]);

  const criticalItems = useMemo(
    () => allChecklistItems.filter((it) => it.isCritical),
    [allChecklistItems]
  );

  const displayedChecklistItems = useMemo(() => {
    if (rushMode && criticalItems.length > 0) return criticalItems;
    if (showAllDynamic || !dynamicPartition.overflow.length) return allChecklistItems;
    return [...dynamicPartition.visible, ...visibleBaseItems];
  }, [rushMode, criticalItems, showAllDynamic, dynamicPartition, allChecklistItems, visibleBaseItems]);

  const checkedCount = useMemo(
    () =>
      allChecklistItems.filter((it) => Boolean(state.active.entries[it.id])).length,
    [allChecklistItems, state.active.entries]
  );

  const todayKey = formatLocalDateKey();
  const hasDismissedWeatherToday =
    (state.weather.enabled &&
      state.weather.dismissedDateKey === todayKey &&
      state.weather.dismissedItemIds.length > 0) ||
    ((state.smartAlerts?.enabled ?? true) &&
      state.smartAlerts?.dismissedDateKey === todayKey &&
      (state.smartAlerts?.dismissedItemIds.length ?? 0) > 0);

  const sessionComplete = completedSession ? isSessionComplete(completedSession) : false;
  const totalCount = allChecklistItems.length;
  const remainingCount = Math.max(0, totalCount - checkedCount);
  const allChecked = totalCount > 0 && checkedCount === totalCount;

  const bulkIds = displayedChecklistItems
    .filter((i) => !i.isCritical && !isQuickMessageItem(i) && !state.active.entries[i.id])
    .map((i) => i.id);

  const topWeatherSuggestionTitle = useMemo(() => {
    if (weatherItems.length === 0) return null;
    return getLocalizedItemTitle(weatherItems[0], lang);
  }, [weatherItems, lang]);

  const completedPhotoCount = useMemo(() => {
    if (!completedSession) return 0;
    return completedSession.events.filter((ev) => Boolean(ev.photoUri)).length;
  }, [completedSession]);

  const savePhoto = async (itemId: string, uri: string) => {
    try {
      await attachPhotoProof(itemId, uri);
    } catch {
      if (Platform.OS === 'web') window.alert(t.home.photoFailedBody);
      else Alert.alert(t.home.photoFailedTitle, t.home.photoFailedBody);
    }
  };

  const handleCapturePhoto = async (item: ChecklistItem, mode: 'camera' | 'library') => {
    setPhotoSheetItem(null);

    try {
      if (mode === 'camera' && Platform.OS !== 'web') {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(t.home.cameraDeniedTitle, t.home.cameraDeniedBody);
          return;
        }
        const res = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          quality: 0.7,
        });
        if (!res.canceled && res.assets[0]?.uri) {
          await savePhoto(item.id, res.assets[0].uri);
        }
        return;
      }

      if (Platform.OS !== 'web') {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(t.home.cameraDeniedTitle, t.home.cameraDeniedBody);
          return;
        }
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });
      if (!res.canceled && res.assets[0]?.uri) {
        await savePhoto(item.id, res.assets[0].uri);
      }
    } catch {
      // User dismissed or camera unavailable
    }
  };

  const handleRemoveItem = (itemId: string) => {
    if (BUILT_IN_DEFAULT_ITEM_IDS.has(itemId)) {
      toggleScenarioItemEnabled(activeScenario.id, itemId, false);
    } else {
      deleteItem(activeScenario.id, itemId);
    }
  };

  const missing = buildMissedChecks(allChecklistItems, state.active.entries);

  const handleCompleteDeparture = (allowPartial = false) => {
    if (missing.length > 0 && !allowPartial) {
      setShowAllDynamic(true);
      setRushMode(false);
      setMissingPromptOpen(true);
      return;
    }
    setMissingPromptOpen(false);
    const session = completeDeparture();
    if (session && isSessionComplete(session)) {
      setCelebrationCount(session.events.length);
    }
  };

  const appWordmark = toLocaleUpper(t.appName, lang);
  const recordTag = `${toLocaleUpper(t.tabs.history, lang)} #${Math.max(1, state.sessions.length)}`;
  const completedTime = completedSession ? formatTimeHHMM(completedSession.completedAt) : '';
  const summaryTitle = sessionComplete ? t.home.peaceTitle : t.home.partialTitle;
  const summaryColor = sessionComplete
    ? palette.successSolid
    : themePack ? palette.primaryDark : palette.mode === 'dark' ? '#1E293B' : '#0F172A';

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: palette.background }]}
    >
      <View style={styles.pageShell}>
        {/* NEO-SWISS TOP HEADER */}
        <View style={styles.topHeader}>
          <View style={styles.brandRow}>
            <BrandLogo size={32} />
            <View style={styles.brandBlock}>
              <Text style={[styles.appTitle, { color: palette.text }]}>
                {appWordmark}
              </Text>
              <Text
                style={[styles.greetingMini, { color: palette.textMuted }]}
                numberOfLines={1}
              >
                {state.preferences.userName
                  ? t.home.greetingNamed(state.preferences.userName)
                  : t.appTagline}
              </Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            {completedSession ? (
              <View
                style={[
                  styles.verifiedBadge,
                  {
                    backgroundColor: sessionComplete
                      ? palette.accentSoft
                      : palette.warningSoft,
                    borderColor: sessionComplete
                      ? palette.mode === 'dark'
                        ? 'rgba(16,185,129,0.35)'
                        : '#A7F3D0'
                      : palette.warning,
                  },
                ]}
              >
                <Ionicons
                  name={sessionComplete ? 'checkmark' : 'alert-circle-outline'}
                  size={13}
                  color={sessionComplete ? palette.success : palette.warning}
                />
                <Text
                  style={[
                    styles.verifiedBadgeText,
                    { color: sessionComplete ? palette.success : palette.warning },
                  ]}
                >
                  {sessionComplete
                    ? toLocaleUpper(t.staySafe.statusSafe, lang)
                    : toLocaleUpper(t.home.partialTitle, lang)}
                </Text>
              </View>
            ) : (
              <>
                <Pressable
                  onPress={() => setScenarioModalOpen(true)}
                  accessibilityLabel={t.home.manageScenarios}
                  style={({ pressed }) => [
                    styles.scenarioBtn,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.borderStrong,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <Text
                    style={[styles.scenarioBtnText, { color: palette.text }]}
                    numberOfLines={1}
                  >
                    {getLocalizedScenarioName(activeScenario, lang)}
                  </Text>
                  <Ionicons
                    name="chevron-down"
                    size={13}
                    color={palette.textSecondary}
                  />
                </Pressable>

                <Pressable
                  onPress={() => setEditOrderMode((v) => !v)}
                  accessibilityLabel={t.home.editItem}
                  style={[
                    styles.iconSquareBtn,
                    {
                      backgroundColor: editOrderMode
                        ? palette.primary
                        : palette.surface,
                      borderColor: editOrderMode
                        ? palette.primary
                        : palette.borderStrong,
                    },
                  ]}
                >
                  <Ionicons
                    name={editOrderMode ? 'checkmark' : 'create-outline'}
                    size={16}
                    color={
                      editOrderMode ? palette.textOnPrimary : palette.textSecondary
                    }
                  />
                </Pressable>
              </>
            )}
          </View>
        </View>

        {/* MAIN SCROLL AREA */}
        <ScrollView
          key={completedSession?.id ?? activeScenario.id}
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {completedSession ? (
            /* POST-DEPARTURE NEO-SWISS VERIFICATION FLOW */
            <View style={styles.completedStack}>
              <View
                style={[
                  styles.peaceBanner,
                  cardShadow(palette),
                  themePack
                    ? [styles.scenicSummary, { backgroundColor: palette.surface }]
                    : { backgroundColor: summaryColor },
                ]}
              >
                {themePack ? (
                  <ScenicPanel pack={themePack} color={summaryColor}>
                    <Text style={styles.peaceRecordTag}>{recordTag}</Text>
                    <Text style={styles.scenicTime}>{completedTime}</Text>
                    <Text style={styles.scenicTitle}>{summaryTitle}</Text>
                  </ScenicPanel>
                ) : (
                  <>
                    <View style={styles.peaceTopRow}>
                      <Text style={styles.peaceRecordTag}>{recordTag}</Text>
                      <View style={styles.peaceTimeChip}>
                        <Text style={styles.peaceTimeChipText}>{completedTime}</Text>
                      </View>
                    </View>
                    <Text style={styles.peaceTitle}>{summaryTitle}</Text>
                  </>
                )}

                <Text
                  style={[
                    styles.peaceSubtitle,
                    themePack && { padding: 14, color: palette.textSecondary },
                  ]}
                >
                  {!sessionComplete
                    ? t.home.partialBody(
                        completedTime,
                        completedSession.events.length,
                        formatMissedTitles(completedSession, lang) || '—'
                      )
                    : tone === 'calm'
                      ? t.home.peaceSubtitleCalm(
                          completedTime,
                          completedSession.events.length
                        )
                      : pickWittyPeaceSubtitle(
                          lang,
                          completedTime,
                          completedSession.events.length,
                          humorSeed
                        )}
                </Text>
              </View>

              {/* Unified Verified Checklist Table */}
              <View
                style={[
                  styles.tableCard,
                  cardShadow(palette),
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                {completedSession.events.map((ev, idx) => (
                  <View
                    key={ev.id}
                    style={[
                      styles.verifiedRow,
                      {
                        backgroundColor: palette.successSoft,
                        borderBottomWidth:
                          idx < completedSession.events.length - 1 ? 1 : 0,
                        borderBottomColor: palette.border,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.verifiedCheckBox,
                        { backgroundColor: palette.success },
                      ]}
                    >
                      <Ionicons name="checkmark" size={14} color={palette.textOnPrimary} />
                    </View>

                    <Text
                      style={[styles.verifiedLabel, { color: palette.text }]}
                      numberOfLines={1}
                    >
                      {getLocalizedPastLabel(ev, lang)} {getItemEmoji(ev)}
                    </Text>

                    {ev.location ? (
                      <Pressable
                        onPress={() => void openLocationInMaps(ev.location!, lang)}
                        style={[
                          styles.mapMiniPill,
                          {
                            backgroundColor: palette.primarySoft,
                            borderColor: palette.primarySoftStrong,
                          },
                        ]}
                      >
                        <Ionicons name="location" size={11} color={palette.primary} />
                        <Text
                          style={[styles.mapMiniPillText, { color: palette.primary }]}
                        >
                          {misc.openMap}
                        </Text>
                      </Pressable>
                    ) : null}

                    {ev.photoUri ? (
                      <Pressable
                        onPress={() =>
                          setViewingPhoto({
                            uri: ev.photoUri!,
                            caption: getLocalizedPastLabel(ev, lang),
                            timestampIso: ev.checkedAt,
                          })
                        }
                        style={[
                          styles.miniThumbWrap,
                          { borderColor: palette.borderStrong },
                        ]}
                      >
                        <Image
                          source={{ uri: ev.photoUri }}
                          style={styles.miniThumb}
                        />
                      </Pressable>
                    ) : null}

                    <Text
                      style={[
                        styles.verifiedTime,
                        { color: palette.success },
                      ]}
                    >
                      {formatTimeHHMM(ev.checkedAt)}
                    </Text>
                  </View>
                ))}
              </View>

              {/* 2-Column Mini Bento Summary Footer */}
              <View style={styles.miniBentoRow}>
                <Pressable
                  onPress={() => router.push('/(tabs)/stay-safe')}
                  style={[
                    styles.miniBentoBox,
                    cardShadow(palette),
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.miniBentoEyebrow, { color: palette.textMuted }]}
                  >
                    {toLocaleUpper(misc.homeRadarEyebrow, lang)}
                  </Text>
                  <Text
                    style={[
                      styles.miniBentoVal,
                      {
                        color: radarActive
                          ? palette.success
                          : palette.textSecondary,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {radarActive
                      ? misc.radarActive(state.homeLocation.radiusMeters)
                      : misc.radarOff}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => router.push('/(tabs)/history')}
                  style={[
                    styles.miniBentoBox,
                    cardShadow(palette),
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.miniBentoEyebrow, { color: palette.textMuted }]}
                  >
                    {toLocaleUpper(misc.photoProofEyebrow, lang)}
                  </Text>
                  <Text
                    style={[styles.miniBentoVal, { color: palette.text }]}
                    numberOfLines={1}
                  >
                    {completedPhotoCount > 0
                      ? misc.photosSaved(completedPhotoCount)
                      : t.home.viewHistory}
                  </Text>
                </Pressable>
              </View>

              {/* Primary Cobalt CTA */}
              <Pressable
                onPress={startNewDeparture}
                style={({ pressed }) => [
                  styles.newDepartureBtn,
                  cardShadow(palette),
                  {
                    backgroundColor: palette.primary,
                    opacity: pressed ? 0.92 : 1,
                  },
                ]}
              >
                <Ionicons
                  name="refresh-outline"
                  size={17}
                  color={palette.textOnPrimary}
                />
                <Text
                  style={[
                    styles.newDepartureBtnText,
                    { color: palette.textOnPrimary },
                  ]}
                >
                  {t.home.startNewDeparture}
                </Text>
              </Pressable>

              {sessionComplete && <RewardEntry />}
            </View>
          ) : (
            /* ACTIVE PRE-DEPARTURE BENTO FLOW */
            <View style={styles.activeStack}>
              <SwissBentoHeader
                themePack={themePack}
                palette={palette}
                lang={lang}
                tempUnit={tempUnit}
                checkedCount={checkedCount}
                totalCount={totalCount}
                allChecked={allChecked}
                remainingHint={t.home.readyHint(remainingCount)}
                allDoneLabel={misc.allDoneLabel}
                weatherEnabled={state.weather.enabled}
                forecast={forecast}
                weatherLoading={weatherLoading}
                weatherSuggestionTitle={topWeatherSuggestionTitle}
                calmDayHint={
                  forecast && !forecast.isFallbackLocation
                    ? forecast.locationLabel
                    : t.weather.calmDayHint
                }
                onRefreshWeather={() => void refreshWeather(true)}
                onOpenWeatherSettings={() => router.push({
                  pathname: '/(tabs)/stay-safe',
                  params: { section: 'weather-proofs' },
                })}
                onLocked={playDoorLocked}
              />

              <RewardEntry compact />

              {/* STRUCTURED SECTION HEADER + INLINE ACTIONS */}
              <View style={styles.sectionBar}>
                <Text
                  style={[styles.sectionEyebrow, { color: palette.textMuted }]}
                >
                  {toLocaleUpper(
                    lang === 'tr'
                      ? 'KAYGI BERTARAF LİSTESİ'
                      : lang === 'en'
                        ? 'WORRY-BUSTER LIST'
                        : getLocalizedScenarioName(activeScenario, lang),
                    lang
                  )}
                </Text>

                <View style={styles.sectionActions}>
                  {criticalItems.length > 0 ? (
                    <Pressable
                      onPress={() => {
                        animateLayout();
                        setRushMode((v) => !v);
                      }}
                      hitSlop={6}
                      accessibilityRole="switch"
                      accessibilityState={{ checked: rushMode }}
                      accessibilityLabel={misc.rushBanner(criticalItems.length)}
                      style={({ pressed }) => [
                        styles.shuffleChipBtn,
                        {
                          backgroundColor: rushMode
                            ? palette.danger
                            : palette.surface,
                          borderColor: rushMode ? palette.danger : palette.border,
                          opacity: pressed ? 0.72 : 1,
                        },
                      ]}
                    >
                      <Ionicons
                        name={rushMode ? 'flash' : 'flash-outline'}
                        size={13}
                        color={rushMode ? palette.textOnPrimary : palette.warning}
                      />
                    </Pressable>
                  ) : null}

                  {tone !== 'calm' && (
                    <Pressable
                      onPress={shuffleJokes}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={checklistCopy[lang].shuffle}
                      style={({ pressed }) => [
                        styles.shuffleChipBtn,
                        {
                          backgroundColor: palette.surface,
                          borderColor: palette.border,
                          opacity: pressed ? 0.72 : 1,
                        },
                      ]}
                    >
                      <Ionicons name="shuffle-outline" size={13} color={palette.primary} />
                    </Pressable>
                  )}

                  <Pressable
                    onPress={() => setOptionalModalOpen(true)}
                    hitSlop={6}
                    accessibilityRole="button"
                    accessibilityLabel={t.optionalChecks.modalTitle}
                    style={[
                      styles.inlineActionChip,
                      {
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name="options-outline"
                      size={12}
                      color={palette.textSecondary}
                    />
                    <Text
                      style={[
                        styles.inlineActionText,
                        { color: palette.textSecondary },
                      ]}
                    >
                      {t.optionalChecks.buttonLabel}
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      setEditingItem(null);
                      setItemEditorOpen(true);
                    }}
                    hitSlop={6}
                    accessibilityRole="button"
                    accessibilityLabel={t.home.addItem}
                  >
                    <Text
                      style={[
                        styles.addInlineLink,
                        { color: palette.primary },
                      ]}
                    >
                      + {t.home.addItem}
                    </Text>
                  </Pressable>
                </View>
              </View>

              {hasDismissedWeatherToday ? (
                <Pressable
                  onPress={() => {
                    restoreDismissedWeather();
                    restoreDismissedSmartAlerts();
                  }}
                  style={styles.restoreWeatherRow}
                >
                  <Ionicons
                    name="partly-sunny-outline"
                    size={13}
                    color={palette.primary}
                  />
                  <Text
                    style={[
                      styles.restoreWeatherText,
                      { color: palette.primary },
                    ]}
                  >
                    {t.weather.restoreDismissed}
                  </Text>
                </Pressable>
              ) : null}

              {dynamicPartition.overflow.length > 0 && !rushMode ? (
                <Pressable
                  onPress={() => {
                    animateLayout();
                    setShowAllDynamic((v) => !v);
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: showAllDynamic }}
                  style={({ pressed }) => [
                    styles.moreDynamicBtn,
                    {
                      backgroundColor: palette.primarySoft,
                      borderColor: palette.primarySoftStrong,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                >
                  <Ionicons
                    name="sparkles-outline"
                    size={13}
                    color={palette.primary}
                  />
                  <Text
                    style={[
                      styles.moreDynamicText,
                      { color: palette.primary },
                    ]}
                  >
                    {showAllDynamic
                      ? t.smartAlerts.hideExtraBtn
                      : t.smartAlerts.moreAlertsBtn(
                          dynamicPartition.overflow.length
                        )}
                  </Text>
                  <Ionicons
                    name={showAllDynamic ? 'chevron-up' : 'chevron-down'}
                    size={13}
                    color={palette.primary}
                  />
                </Pressable>
              ) : null}

              {rushMode && criticalItems.length > 0 ? (
                <View
                  style={[
                    styles.rushBanner,
                    {
                      backgroundColor: palette.dangerSoft,
                      borderColor: palette.danger,
                    },
                  ]}
                >
                  <Ionicons name="flash" size={14} color={palette.danger} />
                  <Text style={[styles.rushBannerText, { color: palette.danger }]}>
                    {misc.rushBanner(criticalItems.length)}
                  </Text>
                  <Pressable onPress={() => setRushMode(false)} hitSlop={6}>
                    <Text style={[styles.rushBannerReset, { color: palette.danger }]}>
                      {misc.showAll}
                    </Text>
                  </Pressable>
                </View>
              ) : null}

              {/* UNIFIED BENTO CHECKLIST TABLE */}
              {displayedChecklistItems.length === 0 ? (
                <View
                  style={[
                    styles.emptyBox,
                    cardShadow(palette),
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.emptyText, { color: palette.textMuted }]}
                  >
                    {t.home.emptyScenario}
                  </Text>
                </View>
              ) : (
                <View
                  style={[
                    styles.tableCard,
                    cardShadow(palette),
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  {displayedChecklistItems.map((item, index) => {
                    const entry = state.active.entries[item.id];
                    const isWeather = Boolean(item.isWeatherSuggestion);
                    const isSmart = Boolean(item.isSmartAlert);
                    const isDynamic = isWeather || isSmart;
                    const baseIdx = isDynamic
                      ? -1
                      : visibleBaseItems.findIndex((b) => b.id === item.id);

                    return (
                      <ChecklistItemCard
                        key={item.id}
                        item={item}
                        entry={entry}
                        reminder={state.itemReminders?.[item.id]}
                        countdown={state.itemCountdowns?.[item.id]}
                        countdownNowMs={countdownNowMs}
                        staleParkingLocation={
                          item.id === 'smart-stale-parking'
                            ? state.lastParkedLocation ?? null
                            : null
                        }
                        lang={lang}
                        palette={palette}
                        subtitleOverride={tone === 'calm' ? undefined : getWittyItemSubtitle(
                          item,
                          lang,
                          humorSeed,
                          itemHumorBumps[item.id] ?? 0
                        )}
                        editOrderMode={editOrderMode}
                        canMoveUp={baseIdx > 0}
                        canMoveDown={
                          baseIdx >= 0 && baseIdx < visibleBaseItems.length - 1
                        }
                        isLast={index === displayedChecklistItems.length - 1}
                        smartTagLabel={
                          isSmart
                            ? t.smartAlerts.badgeLabel
                            : t.weather.badgeLabel
                        }
                        criticalLabel={t.home.criticalBadge}
                        addPhotoLabel={t.home.addPhoto}
                        dismissLabel={t.weather.dismissSuggestion}
                        onToggle={() => toggleItemCheck(item.id)}
                        onRetryLocation={() => void captureLocationForItem(item.id)}
                        onOpenReminder={() => setReminderModalItem(item)}
                        onOpenCountdown={() => setCountdownModalItem(item)}
                        onOpenQuickMessage={() => setQuickMessageItem(item)}
                        onDismissWeather={() => {
                          animateLayout();
                          if (isSmart) dismissSmartAlert(item.id);
                          else dismissWeatherSuggestion(item.id);
                        }}
                        onOpenPhotoPicker={() => setPhotoSheetItem(item)}
                        onViewPhoto={() => {
                          if (!entry?.photoUri) return;
                          setViewingPhoto({
                            uri: entry.photoUri,
                            caption: getLocalizedItemTitle(item, lang),
                            timestampIso: entry.checkedAt,
                            itemId: item.id,
                          });
                        }}
                        onMoveUp={() => moveItem(activeScenario.id, item.id, 'up')}
                        onMoveDown={() => moveItem(activeScenario.id, item.id, 'down')}
                        onToggleCritical={
                          isDynamic
                            ? undefined
                            : () => toggleItemCritical(item.id, !item.isCritical)
                        }
                        onEdit={() => {
                          setEditingItem(item);
                          setItemEditorOpen(true);
                        }}
                        onRemove={() => handleRemoveItem(item.id)}
                      />
                    );
                  })}

                  {bulkIds.length > 0 && !editOrderMode ? (
                    <Pressable
                      onPress={() => checkAllActiveItems(bulkIds)}
                      style={({ pressed }) => [
                        styles.bulkFooterRow,
                        {
                          backgroundColor: palette.backgroundSoft,
                          borderTopColor: palette.border,
                          opacity: pressed ? 0.85 : 1,
                        },
                      ]}
                    >
                      <Ionicons
                        name="checkmark-done-outline"
                        size={14}
                        color={palette.primary}
                      />
                      <Text
                        style={[styles.bulkFooterText, { color: palette.primary }]}
                      >
                        {t.home.checkAll}
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              )}
            </View>
          )}
        </ScrollView>

        {/* PRECISION NEO-SWISS CTA DOCK */}
        {!completedSession ? (
          <View
            style={[
              styles.stickyDock,
              { backgroundColor: palette.background },
            ]}
          >
            <Pressable
              accessibilityRole="button"
              onPress={() => handleCompleteDeparture()}
              disabled={checkedCount === 0}
              style={({ pressed }) => [
                styles.readyBtn,
                checkedCount > 0 ? cardShadow(palette) : null,
                {
                  backgroundColor:
                    checkedCount === 0
                      ? palette.surfaceMuted
                      : palette.mode === 'dark'
                        ? palette.surfaceElevated
                        : '#0F172A',
                  borderColor:
                    checkedCount === 0
                      ? palette.border
                      : palette.mode === 'dark'
                        ? palette.borderStrong
                        : '#0F172A',
                  opacity: pressed ? 0.92 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.readyBtnText,
                  {
                    color: checkedCount === 0 ? palette.textSecondary : '#FFFFFF',
                  },
                ]}
              >
                {checkedCount === 0 ? t.home.readyHint(remainingCount) : t.home.readyButton}
              </Text>

              <View
                style={[
                  styles.confirmPill,
                  {
                    backgroundColor:
                      checkedCount === 0
                        ? palette.border
                        : allChecked
                          ? palette.success
                          : palette.primary,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.confirmPillText,
                    {
                      color:
                        checkedCount === 0 ? palette.textSecondary : palette.textOnPrimary,
                    },
                  ]}
                >
                  {toLocaleUpper(
                    lang === 'tr'
                      ? 'ONAYLA'
                      : lang === 'en'
                        ? 'CONFIRM'
                        : t.modals.save,
                    lang
                  )}{' '}
                  →
                </Text>
              </View>
            </Pressable>
          </View>
        ) : null}
      </View>

      {/* Photo picker sheet */}
      <Modal
        visible={Boolean(photoSheetItem)}
        transparent
        animationType="fade"
        onRequestClose={() => setPhotoSheetItem(null)}
      >
        <Pressable
          style={styles.sheetBackdrop}
          onPress={() => setPhotoSheetItem(null)}
        >
          <View
            style={[
              styles.actionSheet,
              cardShadow(palette),
              {
                backgroundColor: palette.surface,
                borderColor: palette.borderStrong,
              },
            ]}
          >
            <Text style={[styles.sheetTitle, { color: palette.text }]}>
              {t.home.photoChoiceTitle}
            </Text>
            <Text style={[styles.sheetBody, { color: palette.textSecondary }]}>
              {t.home.photoChoiceBody}
            </Text>

            {Platform.OS !== 'web' ? (
              <Pressable
                onPress={() =>
                  photoSheetItem && void handleCapturePhoto(photoSheetItem, 'camera')
                }
                style={[styles.sheetBtn, { backgroundColor: palette.primary }]}
              >
                <Ionicons
                  name="camera-outline"
                  size={19}
                  color={palette.textOnPrimary}
                />
                <Text
                  style={[styles.sheetBtnText, { color: palette.textOnPrimary }]}
                >
                  {t.home.takePhoto}
                </Text>
              </Pressable>
            ) : null}

            <Pressable
              onPress={() =>
                photoSheetItem && void handleCapturePhoto(photoSheetItem, 'library')
              }
              style={[
                styles.sheetBtn,
                {
                  backgroundColor:
                    Platform.OS === 'web' ? palette.primary : palette.primarySoft,
                },
              ]}
            >
              <Ionicons
                name="images-outline"
                size={19}
                color={Platform.OS === 'web' ? palette.textOnPrimary : palette.primary}
              />
              <Text
                style={[
                  styles.sheetBtnText,
                  {
                    color:
                      Platform.OS === 'web' ? palette.textOnPrimary : palette.primary,
                  },
                ]}
              >
                {t.home.pickGallery}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setPhotoSheetItem(null)}
              style={[
                styles.sheetCancel,
                {
                  backgroundColor: palette.surfaceMuted,
                  borderColor: palette.border,
                },
              ]}
            >
              <Text
                style={[styles.sheetCancelText, { color: palette.textSecondary }]}
              >
                {t.home.cancel}
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      <MissingChecksModal
        visible={missingPromptOpen}
        missed={missing}
        onBack={() => setMissingPromptOpen(false)}
        onSave={() => handleCompleteDeparture(true)}
      />

      <CelebrationModal
        visible={celebrationCount !== null}
        checkedCount={celebrationCount ?? 0}
        onClose={() => setCelebrationCount(null)}
      />

      <ScenarioModal
        visible={scenarioModalOpen}
        onClose={() => setScenarioModalOpen(false)}
      />

      <OptionalChecksModal
        visible={optionalModalOpen}
        onClose={() => setOptionalModalOpen(false)}
      />

      <ItemReminderModal
        visible={Boolean(reminderModalItem)}
        itemId={reminderModalItem?.id ?? null}
        itemTitle={
          reminderModalItem
            ? getLocalizedItemTitle(reminderModalItem, lang)
            : undefined
        }
        onClose={() => setReminderModalItem(null)}
      />

      <ItemCountdownModal
        visible={Boolean(countdownModalItem)}
        itemId={countdownModalItem?.id ?? null}
        itemTitle={
          countdownModalItem
            ? getLocalizedItemTitle(countdownModalItem, lang)
            : undefined
        }
        onClose={() => setCountdownModalItem(null)}
      />

      {quickMessageItem && (
        <QuickCheckInModal
          itemId={quickMessageItem.id}
          onClose={() => setQuickMessageItem(null)}
        />
      )}

      <ItemEditorModal
        visible={itemEditorOpen}
        editingItem={editingItem}
        onClose={() => setItemEditorOpen(false)}
        onSave={(data) => {
          if (data.id && editingItem) {
            updateItem(activeScenario.id, {
              ...editingItem,
              title: data.title,
              titleEn: lang === 'en' ? data.title : editingItem.titleEn,
              subtitle: data.subtitle,
              subtitleEn: lang === 'en' ? data.subtitle : editingItem.subtitleEn,
              pastLabel: data.pastLabel,
              pastLabelEn: lang === 'en' ? data.pastLabel : editingItem.pastLabelEn,
              icon: data.icon,
              isCritical: data.isCritical,
              isUserEdited: true,
            });
          } else {
            addItem(activeScenario.id, {
              title: data.title,
              subtitle: data.subtitle,
              pastLabel: data.pastLabel,
              icon: data.icon,
              isCritical: data.isCritical,
            });
          }
        }}
        onDelete={(itemId) => handleRemoveItem(itemId)}
      />

      <PhotoViewerModal
        visible={Boolean(viewingPhoto)}
        uri={viewingPhoto?.uri ?? null}
        caption={viewingPhoto?.caption}
        timestampIso={viewingPhoto?.timestampIso}
        onClose={() => setViewingPhoto(null)}
        onRemove={
          viewingPhoto?.itemId
            ? () => {
                const id = viewingPhoto.itemId!;
                setViewingPhoto(null);
                void removePhotoProof(id);
              }
            : undefined
        }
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
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    gap: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flex: 1,
  },
  brandBlock: {
    flex: 1,
  },
  appTitle: {
    fontFamily: FONTS.display,
    fontSize: 19.5,
    lineHeight: 23,
    letterSpacing: -0.65,
  },
  greetingMini: {
    fontFamily: FONTS.medium,
    fontSize: 11,
    marginTop: 2,
  },
  headerActions: {
    maxWidth: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  scenarioBtn: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 34,
    paddingHorizontal: 7,
    borderRadius: 10,
    borderWidth: 1.5,
    maxWidth: 155,
  },
  scenarioBtnText: {
    flexShrink: 1,
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
  iconSquareBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadge: {
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  verifiedBadgeText: {
    flexShrink: 1,
    fontFamily: FONTS.monoBold,
    fontSize: 10.5,
    letterSpacing: 0.4,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 2,
    paddingBottom: 20,
  },
  activeStack: {
    gap: 12,
  },
  sectionBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    marginTop: 2,
    gap: 6,
  },
  sectionEyebrow: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.45,
    maxWidth: '100%',
  },
  sectionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexWrap: 'wrap',
    maxWidth: '100%',
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  shuffleChipBtn: {
    width: 32,
    height: 32,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineActionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3.5,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
    borderWidth: 1,
  },
  inlineActionText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 10.5,
  },
  addInlineLink: {
    fontFamily: FONTS.display,
    fontSize: 11,
  },
  restoreWeatherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  restoreWeatherText: {
    fontFamily: FONTS.semibold,
    fontSize: 12,
  },
  moreDynamicBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  moreDynamicText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
  rushBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  rushBannerText: {
    flex: 1,
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
  rushBannerReset: {
    fontFamily: FONTS.display,
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  tableCard: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  bulkFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  bulkFooterText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
  emptyBox: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: FONTS.medium,
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
  },
  stickyDock: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
  },
  readyBtn: {
    minHeight: 52,
    paddingVertical: 7,
    gap: 8,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingLeft: 18,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  readyBtnText: {
    flex: 1,
    fontFamily: FONTS.display,
    fontSize: 14.5,
    letterSpacing: -0.2,
  },
  confirmPill: {
    maxWidth: '50%',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 9,
  },
  confirmPillText: {
    fontFamily: FONTS.monoBold,
    fontSize: 11,
    letterSpacing: 0.5,
  },
  /* Completed Bento View */
  completedStack: {
    gap: 12,
  },
  peaceBanner: {
    borderRadius: RADII.xl,
    padding: 18,
    gap: 8,
  },
  scenicSummary: {
    padding: 0,
    gap: 0,
    overflow: 'hidden',
  },
  scenicTime: {
    fontFamily: FONTS.monoBold,
    fontSize: 23,
    color: '#FFFFFF',
  },
  scenicTitle: {
    fontFamily: FONTS.display,
    fontSize: 15,
    lineHeight: 19,
    color: '#FFFFFF',
  },
  peaceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  peaceRecordTag: {
    fontFamily: FONTS.monoBold,
    fontSize: 10,
    letterSpacing: 0.9,
    color: 'rgba(255,255,255,0.88)',
  },
  peaceTimeChip: {
    backgroundColor: 'rgba(0,0,0,0.14)',
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  peaceTimeChipText: {
    fontFamily: FONTS.monoBold,
    fontSize: 12,
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  peaceTitle: {
    fontFamily: FONTS.display,
    fontSize: 25,
    lineHeight: 30,
    letterSpacing: -0.6,
    color: '#FFFFFF',
    marginTop: 2,
  },
  peaceSubtitle: {
    fontFamily: FONTS.regular,
    fontSize: 12.5,
    lineHeight: 18,
    color: 'rgba(255,255,255,0.9)',
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
    gap: 11,
  },
  verifiedCheckBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedLabel: {
    flex: 1,
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
  },
  miniThumbWrap: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    overflow: 'hidden',
  },
  miniThumb: {
    width: '100%',
    height: '100%',
  },
  mapMiniPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  mapMiniPillText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 10.5,
  },
  verifiedTime: {
    fontFamily: FONTS.mono,
    fontSize: 11.5,
    fontVariant: ['tabular-nums'],
  },
  miniBentoRow: {
    flexDirection: 'row',
    gap: 10,
  },
  miniBentoBox: {
    flex: 1,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
    padding: 12,
    gap: 4,
  },
  miniBentoEyebrow: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  miniBentoVal: {
    fontFamily: FONTS.display,
    fontSize: 13,
  },
  newDepartureBtn: {
    height: 50,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 2,
  },
  newDepartureBtnText: {
    fontFamily: FONTS.display,
    fontSize: 14.5,
  },
  /* Photo Sheet */
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  actionSheet: {
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 20,
    gap: 10,
  },
  sheetTitle: {
    fontFamily: FONTS.display,
    fontSize: 18,
    letterSpacing: -0.3,
  },
  sheetBody: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 4,
  },
  sheetBtn: {
    height: 48,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sheetBtnText: {
    fontFamily: FONTS.display,
    fontSize: 14.5,
  },
  sheetCancel: {
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  sheetCancelText: {
    fontFamily: FONTS.semibold,
    fontSize: 13.5,
  },
});
