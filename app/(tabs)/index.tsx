import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandLogo } from '../../src/components/BrandLogo';
import { CelebrationModal } from '../../src/components/CelebrationModal';
import { MissingChecksModal } from '../../src/components/MissingChecksModal';
import { ChecklistItemCard } from '../../src/components/ChecklistItemCard';
import { EmeraldHeroCard } from '../../src/components/EmeraldHeroCard';
import { ItemEditorModal } from '../../src/components/ItemEditorModal';
import { OptionalChecksModal } from '../../src/components/OptionalChecksModal';
import { PhotoViewerModal } from '../../src/components/PhotoViewerModal';
import { ScenarioModal } from '../../src/components/ScenarioModal';
import { DEFAULT_SCENARIOS, formatLocalDateKey } from '../../src/domain/defaults';
import {
  buildMissedChecks,
  formatMissedTitles,
  formatTimeHHMM,
  isSessionComplete,
  getLocalizedItemTitle,
  getLocalizedPastLabel,
  getLocalizedScenarioName,
} from '../../src/domain/logic';
import { useApp } from '../../src/store/AppContext';
import {
  cardShadow,
  FONTS,
  getItemVisualTone,
  RADII,
  softItemShadow,
} from '../../src/theme/tokens';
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
    weatherItems,
    weatherLoading,
    refreshWeather,
    dismissWeatherSuggestion,
    restoreDismissedWeather,
    selectScenario,
    toggleItemCheck,
    checkAllActiveItems,
    playDoorLocked,
    attachPhotoProof,
    removePhotoProof,
    addItem,
    updateItem,
    toggleScenarioItemEnabled,
    deleteItem,
    moveItem,
    completeDeparture,
    startNewDeparture,
  } = useApp();

  const router = useRouter();
  const lang = state.preferences.language;
  const tone = state.preferences.notificationTone;
  const forecast = state.weather.enabled ? state.weather.snapshot : null;

  const [scenarioModalOpen, setScenarioModalOpen] = useState(false);
  const [optionalModalOpen, setOptionalModalOpen] = useState(false);
  const [itemEditorOpen, setItemEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null);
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

  const visibleBaseItems = useMemo(
    () => activeScenario.items.filter((i) => i.enabled),
    [activeScenario.items]
  );

  const allChecklistItems = useMemo(
    () => [...weatherItems, ...visibleBaseItems],
    [weatherItems, visibleBaseItems]
  );

  const checkedCount = useMemo(
    () =>
      allChecklistItems.filter((it) => Boolean(state.active.entries[it.id])).length,
    [allChecklistItems, state.active.entries]
  );

  const hasDismissedWeatherToday =
    state.weather.enabled &&
    state.weather.dismissedDateKey === formatLocalDateKey() &&
    state.weather.dismissedItemIds.length > 0;

  const sessionComplete = completedSession ? isSessionComplete(completedSession) : false;
  const totalCount = allChecklistItems.length;
  const allChecked = totalCount > 0 && checkedCount === totalCount;

  const bulkIds = allChecklistItems
    .filter((i) => !i.isCritical && !state.active.entries[i.id])
    .map((i) => i.id);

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
    // Built-in default items disable cleanly so user can always restore them in "Özelleştir -> Varsayılanlar"
    if (BUILT_IN_DEFAULT_ITEM_IDS.has(itemId)) {
      toggleScenarioItemEnabled(activeScenario.id, itemId, false);
    } else {
      deleteItem(activeScenario.id, itemId);
    }
  };

  const missing = buildMissedChecks(allChecklistItems, state.active.entries);

  const handleCompleteDeparture = (allowPartial = false) => {
    if (missing.length > 0 && !allowPartial) {
      setMissingPromptOpen(true);
      return;
    }
    setMissingPromptOpen(false);
    const session = completeDeparture();
    if (session && isSessionComplete(session)) {
      setCelebrationCount(session.events.length);
    }
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: palette.background }]}
    >
      <View style={styles.pageShell}>
        {/* EDITORIAL HEADER */}
        <View style={styles.topHeader}>
          <View style={styles.brandGroup}>
            <BrandLogo size={36} />
            <View>
              <Text
                style={[
                  styles.appTitle,
                  { color: palette.primary, fontFamily: FONTS.display },
                ]}
              >
                {t.appName}
              </Text>
              {state.preferences.userName ? (
                <Text
                  style={[
                    styles.greetingMini,
                    { color: palette.textMuted, fontFamily: FONTS.medium },
                  ]}
                >
                  {t.home.greetingNamed(state.preferences.userName)}
                </Text>
              ) : null}
            </View>
          </View>

          <View style={styles.headerActions}>
            {state.weather.enabled && forecast ? (
              <Pressable
                onPress={() => void refreshWeather(true)}
                accessibilityLabel={t.weather.refreshBtn}
                style={[
                  styles.weatherChip,
                  softItemShadow(palette),
                  { backgroundColor: palette.surface },
                ]}
              >
                {weatherLoading ? (
                  <ActivityIndicator size="small" color={palette.primary} />
                ) : (
                  <Ionicons
                    name={
                      forecast.precipProbabilityMax >= 40
                        ? 'rainy'
                        : forecast.eveningMinC <= 12
                          ? 'thermometer'
                          : 'partly-sunny'
                    }
                    size={15}
                    color={
                      forecast.precipProbabilityMax >= 40
                        ? '#2277B4'
                        : palette.primary
                    }
                  />
                )}
                <Text
                  style={[
                    styles.weatherChipTemp,
                    { color: palette.text, fontFamily: FONTS.bold },
                  ]}
                >
                  {forecast.currentTempC}°
                </Text>
                <Text
                  style={[
                    styles.weatherChipSub,
                    { color: palette.textMuted, fontFamily: FONTS.semibold },
                  ]}
                >
                  {forecast.precipProbabilityMax >= 40
                    ? `%${forecast.precipProbabilityMax}`
                    : `↓${forecast.eveningMinC}°`}
                </Text>
              </Pressable>
            ) : null}

            {!completedSession ? (
              <Pressable
                onPress={() => setEditOrderMode((v) => !v)}
                accessibilityLabel={t.home.editItem}
                style={[
                  styles.iconActionBtn,
                  softItemShadow(palette),
                  {
                    backgroundColor: editOrderMode
                      ? palette.primary
                      : palette.surface,
                  },
                ]}
              >
                <Ionicons
                  name={editOrderMode ? 'checkmark' : 'create-outline'}
                  size={17}
                  color={
                    editOrderMode ? palette.textOnPrimary : palette.textSecondary
                  }
                />
              </Pressable>
            ) : null}
          </View>
        </View>

        {/* SCENARIO PILLS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          style={styles.chipsScroll}
        >
          {state.scenarios.map((sc) => {
            const active = sc.id === activeScenario.id;
            return (
              <Pressable
                key={sc.id}
                onPress={() => selectScenario(sc.id)}
                style={[
                  styles.chip,
                  active ? softItemShadow(palette) : null,
                  {
                    backgroundColor: active ? palette.primary : palette.surface,
                  },
                ]}
              >
                <Ionicons
                  name={sc.icon}
                  size={13.5}
                  color={active ? palette.textOnPrimary : palette.textSecondary}
                />
                <Text
                  style={[
                    styles.chipText,
                    {
                      color: active ? palette.textOnPrimary : palette.textSecondary,
                      fontFamily: active ? FONTS.bold : FONTS.medium,
                    },
                  ]}
                >
                  {getLocalizedScenarioName(sc, lang)}
                </Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={() => setScenarioModalOpen(true)}
            accessibilityLabel={t.home.manageScenarios}
            style={[styles.chipAdd, { backgroundColor: palette.surfaceMuted }]}
          >
            <Ionicons name="add" size={17} color={palette.primary} />
          </Pressable>
        </ScrollView>

        {/* MAIN SCROLL AREA */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {completedSession ? (
            /* POST-DEPARTURE REASSURANCE CARD */
            <View
              style={[
                styles.peaceCard,
                cardShadow(palette),
                { backgroundColor: palette.surface },
              ]}
            >
              <View style={styles.peaceTopRow}>
                <View
                  style={[
                    styles.peaceBadge,
                    {
                      backgroundColor: sessionComplete
                        ? palette.successSoft
                        : palette.surfaceMuted,
                    },
                  ]}
                >
                  <Ionicons
                    name={sessionComplete ? 'checkmark-circle' : 'alert-circle-outline'}
                    size={16}
                    color={sessionComplete ? palette.success : palette.textSecondary}
                  />
                  <Text
                    style={[
                      styles.peaceBadgeText,
                      {
                        color: sessionComplete ? palette.success : palette.textSecondary,
                        fontFamily: FONTS.bold,
                      },
                    ]}
                  >
                    {formatTimeHHMM(completedSession.completedAt)}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.peaceScenario,
                    { color: palette.textMuted, fontFamily: FONTS.semibold },
                  ]}
                >
                  {getLocalizedScenarioName(activeScenario, lang)}
                </Text>
              </View>

              <Text
                style={[
                  styles.peaceTitle,
                  { color: palette.primary, fontFamily: FONTS.display },
                ]}
              >
                {sessionComplete ? t.home.peaceTitle : t.home.partialTitle}
              </Text>
              <Text
                style={[
                  styles.peaceSubtitle,
                  { color: palette.textSecondary, fontFamily: FONTS.regular },
                ]}
              >
                {!sessionComplete
                  ? t.home.partialBody(
                      formatTimeHHMM(completedSession.completedAt),
                      completedSession.events.length,
                      formatMissedTitles(completedSession, lang) || '—'
                    )
                  : tone === 'troll'
                  ? t.home.peaceSubtitleTroll(
                      formatTimeHHMM(completedSession.completedAt),
                      completedSession.events.length
                    )
                  : tone === 'friendly'
                    ? t.home.peaceSubtitleFriendly(
                        formatTimeHHMM(completedSession.completedAt),
                        completedSession.events.length
                      )
                    : t.home.peaceSubtitleCalm(
                        formatTimeHHMM(completedSession.completedAt),
                        completedSession.events.length
                      )}
              </Text>

              <View style={styles.peaceList}>
                {completedSession.events.map((ev) => {
                  const tone = getItemVisualTone(ev.icon, palette.mode);
                  return (
                    <View
                      key={ev.id}
                      style={[
                        styles.peaceEventRow,
                        { backgroundColor: palette.backgroundSoft },
                      ]}
                    >
                      <View
                        style={[styles.peaceIconTile, { backgroundColor: tone.bg }]}
                      >
                        <Ionicons name={ev.icon} size={15} color={tone.tint} />
                      </View>
                      <Text
                        style={[
                          styles.peaceEventLabel,
                          { color: palette.text, fontFamily: FONTS.semibold },
                        ]}
                        numberOfLines={1}
                      >
                        {getLocalizedPastLabel(ev, lang)}
                      </Text>
                      {ev.photoUri ? (
                        <Pressable
                          onPress={() =>
                            setViewingPhoto({
                              uri: ev.photoUri!,
                              caption: getLocalizedPastLabel(ev, lang),
                              timestampIso: ev.checkedAt,
                            })
                          }
                          style={styles.miniThumbWrap}
                        >
                          <Image
                            source={{ uri: ev.photoUri }}
                            style={styles.miniThumb}
                          />
                        </Pressable>
                      ) : null}
                      <Text
                        style={[
                          styles.peaceEventTime,
                          { color: palette.textMuted, fontFamily: FONTS.semibold },
                        ]}
                      >
                        {formatTimeHHMM(ev.checkedAt)}
                      </Text>
                    </View>
                  );
                })}
              </View>

              <Text
                style={[
                  styles.peaceQuote,
                  { color: palette.textMuted, fontFamily: FONTS.display },
                ]}
              >
                {sessionComplete ? t.home.peaceQuote : ''}
              </Text>

              <View style={styles.peaceActions}>
                <Pressable
                  onPress={startNewDeparture}
                  style={({ pressed }) => [
                    styles.peacePrimaryBtn,
                    cardShadow(palette),
                    {
                      backgroundColor: palette.primary,
                      opacity: pressed ? 0.92 : 1,
                    },
                  ]}
                >
                  <Ionicons
                    name="refresh-outline"
                    size={18}
                    color={palette.textOnPrimary}
                  />
                  <Text
                    style={[
                      styles.peacePrimaryBtnText,
                      { color: palette.textOnPrimary, fontFamily: FONTS.bold },
                    ]}
                  >
                    {t.home.startNewDeparture}
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => router.push('/(tabs)/history')}
                  style={[
                    styles.peaceSecondaryBtn,
                    { backgroundColor: palette.primarySoft },
                  ]}
                >
                  <Ionicons name="time-outline" size={17} color={palette.primary} />
                  <Text
                    style={[
                      styles.peaceSecondaryBtnText,
                      { color: palette.primary, fontFamily: FONTS.bold },
                    ]}
                  >
                    {t.home.viewHistory}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            /* ACTIVE PRE-DEPARTURE FLOW */
            <>
              {/* SCULPTURAL EMERALD GRADIENT HERO CARD */}
              <EmeraldHeroCard
                palette={palette}
                scenarioLabel={getLocalizedScenarioName(activeScenario, lang)}
                motto={
                  tone === 'troll'
                    ? t.home.subtitleTroll
                    : tone === 'friendly'
                      ? t.home.subtitleFriendly
                      : t.home.subtitleCalm
                }
                checkedCount={checkedCount}
                totalCount={totalCount}
                allChecked={allChecked}
                progressLabel={t.home.progressLabel(checkedCount, totalCount)}
                onLocked={playDoorLocked}
                canCheckAll={bulkIds.length > 0}
                customizeLabel={t.optionalChecks.buttonLabel}
                addLabel={t.home.addItem}
                checkAllLabel={t.home.checkAll}
                onCustomize={() => setOptionalModalOpen(true)}
                onAddItem={() => {
                  setEditingItem(null);
                  setItemEditorOpen(true);
                }}
                onCheckAll={() =>
                  checkAllActiveItems(bulkIds)
                }
              />

              {hasDismissedWeatherToday ? (
                <Pressable
                  onPress={restoreDismissedWeather}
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
                      { color: palette.primary, fontFamily: FONTS.semibold },
                    ]}
                  >
                    {t.weather.restoreDismissed}
                  </Text>
                </Pressable>
              ) : null}

              {/* SPRING-ANIMATED FLOATING CHECKLIST CARDS */}
              {allChecklistItems.length === 0 ? (
                <View
                  style={[
                    styles.emptyBox,
                    softItemShadow(palette),
                    { backgroundColor: palette.surface },
                  ]}
                >
                  <Text
                    style={[
                      styles.emptyText,
                      { color: palette.textMuted, fontFamily: FONTS.medium },
                    ]}
                  >
                    {t.home.emptyScenario}
                  </Text>
                </View>
              ) : (
                <View style={styles.itemsList}>
                  {allChecklistItems.map((item) => {
                    const entry = state.active.entries[item.id];
                    const isWeather = Boolean(item.isWeatherSuggestion);
                    const baseIdx = isWeather
                      ? -1
                      : visibleBaseItems.findIndex((b) => b.id === item.id);

                    return (
                      <ChecklistItemCard
                        key={item.id}
                        item={item}
                        entry={entry}
                        lang={lang}
                        palette={palette}
                        editOrderMode={editOrderMode}
                        canMoveUp={baseIdx > 0}
                        canMoveDown={
                          baseIdx >= 0 && baseIdx < visibleBaseItems.length - 1
                        }
                        smartTagLabel={`${lang === 'en' ? 'Weather' : 'Hava'}${
                          state.homeLocation.latitude == null && forecast
                            ? ` · ${forecast.locationLabel}`
                            : ''
                        }`}
                        addPhotoLabel={t.home.addPhoto}
                        dismissLabel={t.weather.dismissSuggestion}
                        onToggle={() => toggleItemCheck(item.id)}
                        onDismissWeather={() => dismissWeatherSuggestion(item.id)}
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
                        onEdit={() => {
                          setEditingItem(item);
                          setItemEditorOpen(true);
                        }}
                        onRemove={() => handleRemoveItem(item.id)}
                      />
                    );
                  })}
                </View>
              )}
            </>
          )}
        </ScrollView>

        {/* FLOATING STICKY PRIMARY CTA */}
        {!completedSession ? (
          <View
            style={[
              styles.stickyDock,
              { backgroundColor: palette.background },
            ]}
          >
            <Pressable
              onPress={() => handleCompleteDeparture()}
              disabled={checkedCount === 0}
              style={({ pressed }) => [
                styles.readyBtn,
                checkedCount > 0 ? cardShadow(palette) : null,
                {
                  backgroundColor:
                    checkedCount === 0
                      ? palette.surfaceMuted
                      : allChecked
                        ? palette.success
                        : palette.primary,
                  opacity: pressed ? 0.93 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.readyBtnText,
                  {
                    color:
                      checkedCount === 0
                        ? palette.textMuted
                        : palette.textOnPrimary,
                    fontFamily: FONTS.bold,
                  },
                ]}
              >
                {t.home.readyButton}
              </Text>
              <View
                style={[
                  styles.readyCountPill,
                  {
                    backgroundColor:
                      checkedCount === 0
                        ? palette.border
                        : 'rgba(255,255,255,0.2)',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.readyCountText,
                    {
                      color:
                        checkedCount === 0
                          ? palette.textMuted
                          : palette.textOnPrimary,
                      fontFamily: FONTS.bold,
                    },
                  ]}
                >
                  {checkedCount}/{totalCount}
                </Text>
              </View>
              <Ionicons
                name="arrow-forward"
                size={18}
                color={
                  checkedCount === 0 ? palette.textMuted : palette.textOnPrimary
                }
              />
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
              { backgroundColor: palette.surface },
            ]}
          >
            <Text
              style={[
                styles.sheetTitle,
                { color: palette.text, fontFamily: FONTS.bold },
              ]}
            >
              {t.home.photoChoiceTitle}
            </Text>
            <Text
              style={[
                styles.sheetBody,
                { color: palette.textSecondary, fontFamily: FONTS.regular },
              ]}
            >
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
                  style={[
                    styles.sheetBtnText,
                    { color: palette.textOnPrimary, fontFamily: FONTS.bold },
                  ]}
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
                    fontFamily: FONTS.bold,
                  },
                ]}
              >
                {t.home.pickGallery}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setPhotoSheetItem(null)}
              style={[styles.sheetCancel, { backgroundColor: palette.surfaceMuted }]}
            >
              <Text
                style={[
                  styles.sheetCancelText,
                  { color: palette.textSecondary, fontFamily: FONTS.semibold },
                ]}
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

      <ItemEditorModal
        visible={itemEditorOpen}
        editingItem={editingItem}
        onClose={() => setItemEditorOpen(false)}
        onSave={(data) => {
          if (data.id && editingItem) {
            updateItem(activeScenario.id, {
              ...editingItem,
              title: lang === 'en' ? editingItem.title : data.title,
              titleEn: lang === 'en' ? data.title : editingItem.titleEn,
              subtitle: lang === 'en' ? editingItem.subtitle : data.subtitle,
              subtitleEn: lang === 'en' ? data.subtitle : editingItem.subtitleEn,
              pastLabel: lang === 'en' ? editingItem.pastLabel : data.pastLabel,
              pastLabelEn: lang === 'en' ? data.pastLabel : editingItem.pastLabelEn,
              icon: data.icon,
              isCritical: data.isCritical,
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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 6,
    gap: 10,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  appTitle: {
    fontSize: 23,
    lineHeight: 27,
  },
  greetingMini: {
    fontSize: 11.5,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weatherChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 36,
    paddingHorizontal: 11,
    borderRadius: RADII.pill,
  },
  weatherChipTemp: {
    fontSize: 13,
  },
  weatherChipSub: {
    fontSize: 11.5,
  },
  iconActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsScroll: {
    flexGrow: 0,
  },
  chipsRow: {
    paddingHorizontal: 18,
    paddingVertical: 6,
    gap: 7,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.pill,
  },
  chipText: {
    fontSize: 12.5,
  },
  chipAdd: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 20,
    gap: 12,
  },
  restoreWeatherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingHorizontal: 4,
  },
  restoreWeatherText: {
    fontSize: 12,
  },
  itemsList: {
    gap: 9,
  },
  stickyDock: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 6,
  },
  readyBtn: {
    width: '100%',
    height: 52,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  readyBtnText: {
    fontSize: 15.5,
  },
  readyCountPill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  readyCountText: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  emptyBox: {
    borderRadius: RADII.lg,
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
  },
  peaceCard: {
    borderRadius: RADII.xl,
    padding: 22,
    gap: 13,
    marginTop: 2,
  },
  peaceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  peaceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  peaceBadgeText: {
    fontSize: 12.5,
  },
  peaceScenario: {
    fontSize: 12.5,
  },
  peaceTitle: {
    fontSize: 30,
    lineHeight: 36,
  },
  peaceSubtitle: {
    fontSize: 14,
    lineHeight: 21,
  },
  peaceList: {
    gap: 8,
  },
  peaceEventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    paddingHorizontal: 11,
    paddingVertical: 10,
    gap: 10,
  },
  peaceIconTile: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  peaceEventLabel: {
    flex: 1,
    fontSize: 13.5,
  },
  peaceEventTime: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  miniThumbWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    overflow: 'hidden',
  },
  miniThumb: {
    width: '100%',
    height: '100%',
  },
  peaceQuote: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 2,
  },
  peaceActions: {
    gap: 9,
    marginTop: 4,
  },
  peacePrimaryBtn: {
    height: 52,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  peacePrimaryBtnText: {
    fontSize: 15,
  },
  peaceSecondaryBtn: {
    height: 46,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  peaceSecondaryBtnText: {
    fontSize: 14,
  },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.56)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 16,
  },
  actionSheet: {
    width: '100%',
    maxWidth: 400,
    borderRadius: RADII.xl,
    padding: 20,
    gap: 10,
  },
  sheetTitle: {
    fontSize: 17,
  },
  sheetBody: {
    fontSize: 13.5,
    lineHeight: 19,
    marginBottom: 4,
  },
  sheetBtn: {
    height: 48,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sheetBtnText: {
    fontSize: 15,
  },
  sheetCancel: {
    height: 44,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetCancelText: {
    fontSize: 14,
  },
});
