import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  getLocalizedItemTitle,
  getLocalizedScenarioName,
} from '../domain/logic';
import {
  BUILT_IN_OPTIONAL_CATALOG,
  getShadowedCatalogIdsForScenario,
  matchesSearchQuery,
  resolveEffectiveCritical,
} from '../domain/optionalCatalog';
import { getItemEmoji, getWittyItemSubtitle } from '../domain/wittyCopy';
import {
  isItemRelevantForLanguage,
  resolveLocalizedItemSubtitle,
  resolveLocalizedItemTitle,
  resolveLocalizedPastLabel,
} from '../i18n/localeRegistry';
import { useAppCore } from '../store/AppContext';
import { FONTS, getItemVisualTone, RADII } from '../theme/tokens';
import type {
  ChecklistItem,
  OptionalCatalogItem,
  OptionalCategory,
} from '../types/models';

interface OptionalChecksModalProps {
  visible: boolean;
  onClose: () => void;
}

type FilterKey = 'defaults' | 'all' | OptionalCategory;

export function OptionalChecksModal({
  visible,
  onClose: close,
}: OptionalChecksModalProps) {
  const {
    palette,
    t,
    state,
    activeScenario,
    humorSeed,
    itemHumorBumps,
    toggleScenarioItemEnabled,
    toggleOptionalCatalogItem,
    toggleItemCritical,
    addCustomOptionalItem,
    deleteCustomOptionalItem,
  } = useAppCore();

  const lang = state.preferences.language;
  const [category, setCategory] = useState<FilterKey>('defaults');
  const [searchQuery, setSearchQuery] = useState('');
  const [customInput, setCustomInput] = useState('');

  const onClose = () => {
    setSearchQuery('');
    close();
  };

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  const optionalIds = useMemo(() => {
    const ids = new Set<string>();
    for (const item of BUILT_IN_OPTIONAL_CATALOG) ids.add(item.id);
    for (const item of state.customOptionalItems) ids.add(item.id);
    return ids;
  }, [state.customOptionalItems]);

  // Built-in / scenario items not originating from optional catalog (culturally filtered)
  const defaultScenarioItems = useMemo(
    () =>
      activeScenario.items.filter(
        (it) => !optionalIds.has(it.id) && isItemRelevantForLanguage(it.id, lang)
      ),
    [activeScenario.items, optionalIds, lang]
  );

  const shadowedCatalogIds = useMemo(
    () => getShadowedCatalogIdsForScenario(activeScenario.items),
    [activeScenario.items]
  );

  const allCatalog = useMemo<OptionalCatalogItem[]>(
    () => [
      ...state.customOptionalItems,
      ...BUILT_IN_OPTIONAL_CATALOG.filter(
        (it) =>
          isItemRelevantForLanguage(it.id, lang) && !shadowedCatalogIds.has(it.id)
      ),
    ],
    [state.customOptionalItems, lang, shadowedCatalogIds]
  );

  const totalActiveCount = useMemo(
    () => activeScenario.items.filter((it) => it.enabled).length,
    [activeScenario.items]
  );

  const filteredCatalog = useMemo(() => {
    if (category === 'defaults') return [];
    if (category === 'all') return allCatalog;
    return allCatalog.filter((item) => item.category === category);
  }, [allCatalog, category]);

  const categories: { key: FilterKey; label: string }[] = useMemo(
    () => [
      { key: 'defaults', label: t.optionalChecks.catDefaults },
      { key: 'all', label: t.optionalChecks.catAll },
      { key: 'home-safety', label: t.optionalChecks.catHomeSafety },
      { key: 'home-care', label: t.optionalChecks.catHomeCare },
      { key: 'bag-prep', label: t.optionalChecks.catBagPrep },
      { key: 'self-care', label: t.optionalChecks.catSelfCare },
      { key: 'personal-prep', label: t.optionalChecks.catPersonalPrep },
      { key: 'transport', label: t.optionalChecks.catTransport },
      { key: 'special-events', label: t.optionalChecks.catSpecialEvents },
      { key: 'social-etiquette', label: t.optionalChecks.catSocialEtiquette },
      { key: 'travel-outdoors', label: t.optionalChecks.catTravelOutdoors },
      { key: 'pets-plants', label: t.optionalChecks.catPetsPlants },
      { key: 'night', label: t.optionalChecks.catNight },
      { key: 'sport-family', label: t.optionalChecks.catSportFamily },
      { key: 'custom', label: t.optionalChecks.catCustom },
    ],
    [t.optionalChecks]
  );

  const categoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of categories) map[c.key] = c.label;
    return map;
  }, [categories]);

  const searchMatchingDefaults = useMemo(() => {
    if (!isSearching) return [];
    return defaultScenarioItems.filter((item) =>
      matchesSearchQuery(trimmedQuery, [
        resolveLocalizedItemTitle(item, lang),
        resolveLocalizedItemSubtitle(item, lang),
        resolveLocalizedPastLabel(item, lang),
        item.title,
        item.titleEn,
        getWittyItemSubtitle(item, lang, humorSeed, itemHumorBumps[item.id] ?? 0),
        t.optionalChecks.catDefaults,
      ])
    );
  }, [
    isSearching,
    trimmedQuery,
    defaultScenarioItems,
    lang,
    humorSeed,
    itemHumorBumps,
    t.optionalChecks.catDefaults,
  ]);

  const searchMatchingCatalog = useMemo(() => {
    if (!isSearching) return [];
    return allCatalog.filter((item) =>
      matchesSearchQuery(trimmedQuery, [
        resolveLocalizedItemTitle(item, lang),
        resolveLocalizedItemSubtitle(item, lang),
        resolveLocalizedPastLabel(item, lang),
        item.title,
        item.titleEn,
        getWittyItemSubtitle(item, lang, humorSeed, itemHumorBumps[item.id] ?? 0),
        categoryLabelMap[item.category],
      ])
    );
  }, [
    isSearching,
    trimmedQuery,
    allCatalog,
    lang,
    humorSeed,
    itemHumorBumps,
    categoryLabelMap,
  ]);

  const totalSearchMatches =
    searchMatchingDefaults.length + searchMatchingCatalog.length;

  const trimmedCustom = customInput.trim();
  const addColor = trimmedCustom ? palette.textOnPrimary : palette.textSecondary;

  const handleAddCustom = () => {
    if (!trimmedCustom) return;
    addCustomOptionalItem(trimmedCustom);
    setCustomInput('');
    setCategory('custom');
  };

  const handleAddFromSearch = () => {
    if (!trimmedQuery) return;
    addCustomOptionalItem(trimmedQuery);
    setSearchQuery('');
    setCategory('custom');
  };

  const renderCriticalPill = (itemId: string, isCritical: boolean) => (
    <Pressable
      onPress={(e) => {
        e.stopPropagation?.();
        toggleItemCritical(itemId, !isCritical);
      }}
      hitSlop={6}
      accessibilityRole="switch"
      accessibilityState={{ checked: isCritical }}
      style={({ pressed }) => [
        styles.criticalToggleChip,
        {
          backgroundColor: isCritical ? palette.dangerSoft : palette.surface,
          borderColor: isCritical ? palette.danger : palette.border,
          opacity: pressed ? 0.78 : 1,
        },
      ]}
    >
      <Ionicons
        name={isCritical ? 'flash' : 'flash-outline'}
        size={11}
        color={isCritical ? palette.danger : palette.textMuted}
      />
      <Text
        style={[
          styles.criticalToggleText,
          {
            color: isCritical ? palette.danger : palette.textMuted,
            fontFamily: isCritical ? FONTS.monoBold : FONTS.medium,
          },
        ]}
      >
        {isCritical ? t.optionalChecks.criticalOn : t.optionalChecks.criticalOff}
      </Text>
    </Pressable>
  );

  const renderDefaultRow = (item: ChecklistItem) => {
    const enabled = item.enabled;
    const tone = getItemVisualTone(item.icon, palette.mode);
    return (
      <Pressable
        key={item.id}
        onPress={() =>
          toggleScenarioItemEnabled(activeScenario.id, item.id, !enabled)
        }
        style={[
          styles.itemRow,
          {
            backgroundColor: enabled
              ? palette.primarySoft
              : palette.backgroundSoft,
            borderColor: enabled ? palette.primarySoftStrong : 'transparent',
          },
        ]}
      >
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: enabled ? palette.surface : tone.bg },
          ]}
        >
          <Text style={styles.emojiIcon}>{getItemEmoji(item)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.itemTitle,
              { color: palette.text, fontFamily: FONTS.semibold },
            ]}
          >
            {getLocalizedItemTitle(item, lang)}
          </Text>
          <Text
            style={[
              styles.itemSub,
              { color: palette.textSecondary, fontFamily: FONTS.regular },
            ]}
            numberOfLines={2}
          >
            {state.preferences.notificationTone === 'calm' ? resolveLocalizedItemSubtitle(item, lang) : getWittyItemSubtitle(
              item,
              lang,
              humorSeed,
              itemHumorBumps[item.id] ?? 0
            )}
          </Text>
          <View style={styles.itemMetaRow}>
            {renderCriticalPill(item.id, item.isCritical)}
          </View>
        </View>
        <Switch
          value={enabled}
          onValueChange={(next) =>
            toggleScenarioItemEnabled(activeScenario.id, item.id, next)
          }
          trackColor={{
            false: palette.borderStrong,
            true: palette.primary,
          }}
          thumbColor={enabled ? palette.textOnPrimary : '#FFFFFF'}
        />
      </Pressable>
    );
  };

  const renderCatalogRow = (item: OptionalCatalogItem) => {
    const scenarioMatch = activeScenario.items.find((it) => it.id === item.id);
    const enabled = Boolean(scenarioMatch && scenarioMatch.enabled);
    const effectiveCritical = scenarioMatch
      ? scenarioMatch.isCritical
      : resolveEffectiveCritical(item, state.criticalOverrides);
    const title = resolveLocalizedItemTitle(item, lang);
    const subtitle = state.preferences.notificationTone === 'calm' ? resolveLocalizedItemSubtitle(item, lang) : getWittyItemSubtitle(
      item,
      lang,
      humorSeed,
      itemHumorBumps[item.id] ?? 0
    );
    const tone = getItemVisualTone(item.icon, palette.mode);

    return (
      <Pressable
        key={item.id}
        onPress={() => toggleOptionalCatalogItem(item, !enabled)}
        style={[
          styles.itemRow,
          {
            backgroundColor: enabled
              ? palette.primarySoft
              : palette.backgroundSoft,
            borderColor: enabled ? palette.primarySoftStrong : 'transparent',
          },
        ]}
      >
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: enabled ? palette.surface : tone.bg },
          ]}
        >
          <Text style={styles.emojiIcon}>{getItemEmoji(item)}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.itemTitle,
              { color: palette.text, fontFamily: FONTS.semibold },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.itemSub,
              { color: palette.textSecondary, fontFamily: FONTS.regular },
            ]}
            numberOfLines={2}
          >
            {subtitle}
          </Text>
          <View style={styles.itemMetaRow}>
            {renderCriticalPill(item.id, effectiveCritical)}
            {item.isCustom ? (
              <Text
                style={[
                  styles.customTag,
                  { color: palette.primary, fontFamily: FONTS.bold },
                ]}
              >
                {t.optionalChecks.customBadge}
              </Text>
            ) : null}
          </View>
        </View>

        {item.isCustom ? (
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              deleteCustomOptionalItem(item.id);
            }}
            hitSlop={8}
            style={[styles.trashBtn, { backgroundColor: palette.surface }]}
          >
            <Ionicons name="trash-outline" size={15} color={palette.danger} />
          </Pressable>
        ) : null}

        <Switch
          value={enabled}
          onValueChange={(next) => toggleOptionalCatalogItem(item, next)}
          trackColor={{
            false: palette.borderStrong,
            true: palette.primary,
          }}
          thumbColor={enabled ? palette.textOnPrimary : '#FFFFFF'}
        />
      </Pressable>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View
          style={[
            styles.sheet,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <View style={styles.titleRow}>
                <Text
                  style={[
                    styles.heading,
                    { color: palette.text, fontFamily: FONTS.bold },
                  ]}
                >
                  {t.optionalChecks.modalTitle}
                </Text>
                <View
                  style={[
                    styles.activeBadge,
                    { backgroundColor: palette.primarySoft },
                  ]}
                >
                  <Text
                    style={[
                      styles.activeBadgeText,
                      { color: palette.primary, fontFamily: FONTS.bold },
                    ]}
                  >
                    {t.optionalChecks.activeCount(totalActiveCount)}
                  </Text>
                </View>
              </View>
              <Text
                style={[
                  styles.subtitle,
                  { color: palette.textSecondary, fontFamily: FONTS.regular },
                ]}
              >
                {t.optionalChecks.modalSubtitle(
                  getLocalizedScenarioName(activeScenario, lang)
                )}
              </Text>
            </View>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={20} color={palette.text} />
            </Pressable>
          </View>

          {/* Keyword search bar */}
          <View
            style={[
              styles.searchRow,
              {
                backgroundColor: palette.backgroundSoft,
                borderColor: isSearching ? palette.primary : palette.border,
              },
            ]}
          >
            <Ionicons
              name="search-outline"
              size={18}
              color={isSearching ? palette.primary : palette.textMuted}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={t.optionalChecks.searchPlaceholder}
              placeholderTextColor={palette.textMuted}
              returnKeyType="search"
              autoCorrect={false}
              style={[
                styles.searchInput,
                { color: palette.text, fontFamily: FONTS.medium },
              ]}
            />
            {isSearching ? (
              <Pressable
                onPress={() => setSearchQuery('')}
                hitSlop={8}
                accessibilityLabel={t.optionalChecks.searchClear}
                style={styles.clearBtn}
              >
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={palette.textMuted}
                />
              </Pressable>
            ) : null}
          </View>

          {/* Search summary strip OR Category filter pills */}
          {isSearching ? (
            <View style={styles.searchMetaRow}>
              <Text
                style={[
                  styles.searchMetaText,
                  { color: palette.textSecondary, fontFamily: FONTS.medium },
                ]}
              >
                {t.optionalChecks.searchAllCategories} ·{' '}
                <Text style={{ color: palette.primary, fontFamily: FONTS.bold }}>
                  {t.optionalChecks.searchResultsCount(totalSearchMatches)}
                </Text>
              </Text>
              <Pressable onPress={() => setSearchQuery('')} hitSlop={6}>
                <Text
                  style={[
                    styles.searchClearLink,
                    { color: palette.primary, fontFamily: FONTS.bold },
                  ]}
                >
                  {t.optionalChecks.searchClear}
                </Text>
              </Pressable>
            </View>
          ) : (
            <>
              <View style={styles.catsWrap}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.catsRow}
                  style={styles.catsScroll}
                >
                  {categories.map((cat) => {
                    const active = category === cat.key;
                    return (
                      <Pressable
                        key={cat.key}
                        onPress={() => setCategory(cat.key)}
                        style={[
                          styles.catChip,
                          {
                            backgroundColor: active
                              ? palette.primary
                              : palette.backgroundSoft,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.catChipText,
                            {
                              color: active
                                ? palette.textOnPrimary
                                : palette.textSecondary,
                              fontFamily: active ? FONTS.bold : FONTS.medium,
                            },
                          ]}
                        >
                          {cat.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>

              {/* Dedicated custom item creator inside "Mine / Benimkiler" */}
              {category === 'custom' ? (
                <View
                  style={[
                    styles.addRow,
                    {
                      backgroundColor: palette.backgroundSoft,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <TextInput
                    value={customInput}
                    onChangeText={setCustomInput}
                    onSubmitEditing={handleAddCustom}
                    placeholder={t.optionalChecks.customInputPlaceholder}
                    placeholderTextColor={palette.textMuted}
                    style={[
                      styles.input,
                      { color: palette.text, fontFamily: FONTS.medium },
                    ]}
                  />
                  <Pressable
                    onPress={handleAddCustom}
                    disabled={!trimmedCustom}
                    style={[
                      styles.addBtn,
                      {
                        backgroundColor: trimmedCustom
                          ? palette.primary
                          : palette.surfaceMuted,
                      },
                    ]}
                  >
                    <Ionicons name="add" size={16} color={addColor} />
                    <Text
                      style={[
                        styles.addBtnText,
                        { color: addColor, fontFamily: FONTS.bold },
                      ]}
                    >
                      {t.optionalChecks.customAddBtn}
                    </Text>
                  </Pressable>
                </View>
              ) : null}
            </>
          )}

          {/* Toggleable list (Search results, Defaults, or Optional Catalog) */}
          <ScrollView
            style={styles.listScroll}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {isSearching ? (
              totalSearchMatches === 0 ? (
                <View
                  style={[
                    styles.emptyBox,
                    { backgroundColor: palette.backgroundSoft },
                  ]}
                >
                  <Text
                    style={[
                      styles.emptyText,
                      { color: palette.textSecondary, fontFamily: FONTS.medium },
                    ]}
                  >
                    {t.optionalChecks.searchEmptyTitle(trimmedQuery)}
                  </Text>
                  <Pressable
                    onPress={handleAddFromSearch}
                    style={[
                      styles.searchAddBtn,
                      { backgroundColor: palette.primary },
                    ]}
                  >
                    <Ionicons
                      name="add-circle-outline"
                      size={17}
                      color={palette.textOnPrimary}
                    />
                    <Text
                      style={[
                        styles.searchAddBtnText,
                        { color: palette.textOnPrimary, fontFamily: FONTS.bold },
                      ]}
                      numberOfLines={2}
                    >
                      {t.optionalChecks.searchAddCustomBtn(trimmedQuery)}
                    </Text>
                  </Pressable>
                </View>
              ) : (
                <>
                  {searchMatchingDefaults.map(renderDefaultRow)}
                  {searchMatchingCatalog.map(renderCatalogRow)}
                  <Pressable
                    onPress={handleAddFromSearch}
                    style={[
                      styles.searchAddSubtleBtn,
                      {
                        backgroundColor: palette.primarySoft,
                        borderColor: palette.primarySoftStrong,
                      },
                    ]}
                  >
                    <Ionicons
                      name="add-outline"
                      size={16}
                      color={palette.primary}
                    />
                    <Text
                      style={[
                        styles.searchAddSubtleText,
                        { color: palette.primary, fontFamily: FONTS.semibold },
                      ]}
                      numberOfLines={2}
                    >
                      {t.optionalChecks.searchAddCustomBtn(trimmedQuery)}
                    </Text>
                  </Pressable>
                </>
              )
            ) : category === 'defaults' ? (
              defaultScenarioItems.map(renderDefaultRow)
            ) : filteredCatalog.length === 0 ? (
              <View
                style={[
                  styles.emptyBox,
                  { backgroundColor: palette.backgroundSoft },
                ]}
              >
                <Text
                  style={[
                    styles.emptyText,
                    { color: palette.textMuted, fontFamily: FONTS.regular },
                  ]}
                >
                  {t.optionalChecks.customEmpty}
                </Text>
              </View>
            ) : (
              filteredCatalog.map(renderCatalogRow)
            )}
          </ScrollView>

          <Pressable
            onPress={onClose}
            style={[styles.doneBtn, { backgroundColor: palette.primary }]}
          >
            <Text
              style={[
                styles.doneBtnText,
                { color: palette.textOnPrimary, fontFamily: FONTS.bold },
              ]}
            >
              {t.optionalChecks.doneBtn}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.56)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '88%',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1,
    padding: 18,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    flexShrink: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heading: {
    fontSize: 18,
  },
  activeBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  activeBadgeText: {
    fontSize: 11.5,
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 3,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 13.5,
  },
  clearBtn: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    flexShrink: 0,
  },
  searchMetaText: {
    fontSize: 12,
  },
  searchClearLink: {
    fontSize: 12,
  },
  searchAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: RADII.md,
    marginTop: 12,
    alignSelf: 'stretch',
  },
  searchAddBtnText: {
    fontSize: 13,
    flexShrink: 1,
  },
  searchAddSubtleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    marginTop: 4,
  },
  searchAddSubtleText: {
    fontSize: 12.5,
    flexShrink: 1,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingLeft: 12,
    paddingRight: 5,
    paddingVertical: 5,
    gap: 8,
    flexShrink: 0,
  },
  input: {
    flex: 1,
    height: 38,
    fontSize: 13.5,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: RADII.pill,
  },
  addBtnText: {
    fontSize: 12.5,
  },
  catsWrap: {
    flexShrink: 0,
    height: 40,
    justifyContent: 'center',
  },
  catsScroll: {
    flexGrow: 0,
    flexShrink: 0,
    height: 40,
  },
  catsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 2,
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    flexShrink: 0,
  },
  catChipText: {
    fontSize: 12.5,
  },
  listScroll: {
    flexShrink: 1,
    minHeight: 160,
    maxHeight: 360,
  },
  listContent: {
    gap: 8,
    paddingBottom: 6,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 11,
    gap: 10,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiIcon: {
    fontSize: 19,
    lineHeight: 22,
  },
  itemTitle: {
    fontSize: 14,
  },
  itemSub: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 1,
  },
  itemMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  criticalToggleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  criticalToggleText: {
    fontSize: 10.5,
    letterSpacing: 0.3,
  },
  customTag: {
    fontSize: 11,
  },
  trashBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyBox: {
    borderRadius: RADII.md,
    padding: 18,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  doneBtn: {
    height: 48,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  doneBtnText: {
    fontSize: 15,
  },
});
