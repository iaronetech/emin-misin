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
  getLocalizedItemSubtitle,
  getLocalizedItemTitle,
  getLocalizedScenarioName,
} from '../domain/logic';
import {
  BUILT_IN_OPTIONAL_CATALOG,
  isCatalogItemEnabledInScenario,
} from '../domain/optionalCatalog';
import { useApp } from '../store/AppContext';
import { FONTS, getItemVisualTone, RADII } from '../theme/tokens';
import type { OptionalCatalogItem, OptionalCategory } from '../types/models';

interface OptionalChecksModalProps {
  visible: boolean;
  onClose: () => void;
}

type FilterKey = 'defaults' | 'all' | OptionalCategory;

export function OptionalChecksModal({
  visible,
  onClose,
}: OptionalChecksModalProps) {
  const {
    palette,
    t,
    state,
    activeScenario,
    toggleScenarioItemEnabled,
    toggleOptionalCatalogItem,
    addCustomOptionalItem,
    deleteCustomOptionalItem,
  } = useApp();

  const lang = state.preferences.language;
  const [category, setCategory] = useState<FilterKey>('defaults');
  const [customInput, setCustomInput] = useState('');

  const optionalIds = useMemo(() => {
    const ids = new Set<string>();
    for (const item of BUILT_IN_OPTIONAL_CATALOG) ids.add(item.id);
    for (const item of state.customOptionalItems) ids.add(item.id);
    return ids;
  }, [state.customOptionalItems]);

  // Built-in / scenario items not originating from optional catalog
  const defaultScenarioItems = useMemo(
    () => activeScenario.items.filter((it) => !optionalIds.has(it.id)),
    [activeScenario.items, optionalIds]
  );

  const allCatalog = useMemo<OptionalCatalogItem[]>(
    () => [...state.customOptionalItems, ...BUILT_IN_OPTIONAL_CATALOG],
    [state.customOptionalItems]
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

  const categories: { key: FilterKey; label: string }[] = [
    { key: 'defaults', label: t.optionalChecks.catDefaults },
    { key: 'all', label: t.optionalChecks.catAll },
    { key: 'self-care', label: t.optionalChecks.catSelfCare },
    { key: 'pets-plants', label: t.optionalChecks.catPetsPlants },
    { key: 'home-care', label: t.optionalChecks.catHomeCare },
    { key: 'bag-prep', label: t.optionalChecks.catBagPrep },
    { key: 'custom', label: t.optionalChecks.catCustom },
  ];

  const handleAddCustom = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    addCustomOptionalItem(trimmed);
    setCustomInput('');
    setCategory('custom');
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

          {/* Quick custom optional item creator */}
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
              style={[styles.input, { color: palette.text, fontFamily: FONTS.medium }]}
            />
            <Pressable
              onPress={handleAddCustom}
              disabled={!customInput.trim()}
              style={[
                styles.addBtn,
                {
                  backgroundColor: customInput.trim()
                    ? palette.primary
                    : palette.borderStrong,
                },
              ]}
            >
              <Ionicons name="add" size={16} color={palette.textOnPrimary} />
              <Text
                style={[
                  styles.addBtnText,
                  { color: palette.textOnPrimary, fontFamily: FONTS.bold },
                ]}
              >
                {t.optionalChecks.customAddBtn}
              </Text>
            </Pressable>
          </View>

          {/* Category filter pills */}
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

          {/* Toggleable list (Defaults or Optional Catalog) */}
          <ScrollView
            style={styles.listScroll}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {category === 'defaults' ? (
              defaultScenarioItems.map((item) => {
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
                        { backgroundColor: enabled ? palette.primary : tone.bg },
                      ]}
                    >
                      <Ionicons
                        name={item.icon}
                        size={18}
                        color={enabled ? palette.textOnPrimary : tone.tint}
                      />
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
                        numberOfLines={1}
                      >
                        {getLocalizedItemSubtitle(item, lang)}
                      </Text>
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
                      thumbColor="#FFFFFF"
                    />
                  </Pressable>
                );
              })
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
              filteredCatalog.map((item) => {
                const enabled = isCatalogItemEnabledInScenario(
                  activeScenario,
                  item.id
                );
                const title = lang === 'en' && item.titleEn ? item.titleEn : item.title;
                const subtitle =
                  lang === 'en' && item.subtitleEn ? item.subtitleEn : item.subtitle;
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
                        { backgroundColor: enabled ? palette.primary : tone.bg },
                      ]}
                    >
                      <Ionicons
                        name={item.icon}
                        size={18}
                        color={enabled ? palette.textOnPrimary : tone.tint}
                      />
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

                    {item.isCustom ? (
                      <Pressable
                        onPress={() => deleteCustomOptionalItem(item.id)}
                        hitSlop={8}
                        style={[
                          styles.trashBtn,
                          { backgroundColor: palette.surface },
                        ]}
                      >
                        <Ionicons
                          name="trash-outline"
                          size={15}
                          color={palette.danger}
                        />
                      </Pressable>
                    ) : null}

                    <Switch
                      value={enabled}
                      onValueChange={(next) =>
                        toggleOptionalCatalogItem(item, next)
                      }
                      trackColor={{
                        false: palette.borderStrong,
                        true: palette.primary,
                      }}
                      thumbColor="#FFFFFF"
                    />
                  </Pressable>
                );
              })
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
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingLeft: 12,
    paddingRight: 5,
    paddingVertical: 5,
    gap: 8,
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
  catsScroll: {
    flexGrow: 0,
  },
  catsRow: {
    gap: 7,
    paddingVertical: 2,
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADII.pill,
  },
  catChipText: {
    fontSize: 12.5,
  },
  listScroll: {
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
  itemTitle: {
    fontSize: 14,
  },
  itemSub: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 1,
  },
  customTag: {
    fontSize: 11,
    marginTop: 3,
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
  },
  doneBtnText: {
    fontSize: 15,
  },
});
