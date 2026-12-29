import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getChecklistItems, getLocalizedScenarioName, hasUnsavedChecks } from '../domain/logic';
import { checklistCopy } from '../i18n/checklistCopy';
import { useAppCore } from '../store/AppContext';
import { FONTS, RADII } from '../theme/tokens';
import type { ItemIconName } from '../types/models';

const SCENARIO_ICONS: ItemIconName[] = [
  'home-outline',
  'briefcase-outline',
  'airplane-outline',
  'moon-outline',
  'sparkles-outline',
  'car-outline',
  'medkit-outline',
  'paw-outline',
];

interface ScenarioModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ScenarioModal({ visible, onClose }: ScenarioModalProps) {
  const {
    palette,
    t,
    state,
    activeScenario,
    selectScenario,
    addScenario,
    deleteScenario,
  } = useAppCore();
  const [newName, setNewName] = useState('');
  const [selectedIcon, setSelectedIcon] =
    useState<ItemIconName>('sparkles-outline');
  const [showAddForm, setShowAddForm] = useState(false);

  const lang = state.preferences.language;
  const copy = checklistCopy[lang];
  const trimmedName = newName.trim();
  const addColor = trimmedName ? palette.textOnPrimary : palette.textSecondary;

  const confirmChange = (message: string, action: string, onConfirm: () => void) => {
    if (Platform.OS === 'web') {
      if (window.confirm(message)) onConfirm();
      return;
    }
    Alert.alert(action, message, [
      { text: t.modals.cancel, style: 'cancel' },
      { text: action, style: 'destructive', onPress: onConfirm },
    ]);
  };

  const switchScenario = (change: () => void) => {
    const proceed = () => {
      change();
      onClose();
    };
    if (hasUnsavedChecks(state.active)) {
      confirmChange(copy.discard, copy.switchScenario, proceed);
    } else {
      proceed();
    }
  };

  const handleAdd = () => {
    if (!trimmedName) return;
    switchScenario(() => {
      addScenario(trimmedName, selectedIcon);
      setNewName('');
      setShowAddForm(false);
    });
  };

  const handleDelete = (scenarioId: string, name: string) => {
    const routines = state.routines.filter((routine) => routine.scenarioId === scenarioId);
    const lines = [copy.deleteScenario, name];
    if (routines.length) {
      lines.push('', copy.deleteRoutines, ...routines.map((routine) => '• ' + routine.label));
    }
    confirmChange(lines.join('\n'), t.modals.delete, () => deleteScenario(scenarioId));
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
          <View style={styles.header}>
            <View style={styles.titleCluster}>
              <Text style={[styles.heading, { color: palette.text }]}>
                {t.modals.scenariosTitle}
              </Text>
              <View
                style={[styles.countBadge, { backgroundColor: palette.primarySoft }]}
              >
                <Text style={[styles.countBadgeText, { color: palette.primary }]}>
                  {state.scenarios.length}
                </Text>
              </View>
            </View>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel={t.modals.close}
              style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={20} color={palette.text} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.gridScroll}
            contentContainerStyle={styles.gridWrap}
            showsVerticalScrollIndicator={false}
          >
            {state.scenarios.map((sc) => {
              const isActive = sc.id === activeScenario.id;
              const enabledCount = getChecklistItems(sc, lang).length;
              const scName = getLocalizedScenarioName(sc, lang);

              return (
                <Pressable
                  key={sc.id}
                  onPress={() => {
                    if (isActive) onClose();
                    else switchScenario(() => selectScenario(sc.id));
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  accessibilityLabel={`${scName}, ${t.history.checksCount(enabledCount)}`}
                  style={({ pressed }) => [
                    styles.scenarioTile,
                    {
                      backgroundColor: isActive
                        ? palette.primarySoft
                        : palette.backgroundSoft,
                      borderColor: isActive ? palette.primary : palette.border,
                      opacity: pressed ? 0.84 : 1,
                    },
                  ]}
                >
                  <View style={styles.tileTopRow}>
                    <View
                      style={[
                        styles.iconCircle,
                        {
                          backgroundColor: isActive
                            ? palette.primary
                            : palette.surface,
                        },
                      ]}
                    >
                      <Ionicons
                        name={sc.icon}
                        size={17}
                        color={isActive ? palette.textOnPrimary : palette.primary}
                      />
                    </View>

                    {isActive ? (
                      <View
                        style={[styles.tag, { backgroundColor: palette.primary }]}
                      >
                        <Text
                          style={[styles.tagText, { color: palette.textOnPrimary }]}
                        >
                          {t.modals.activeTag}
                        </Text>
                      </View>
                    ) : !sc.isBuiltIn ? (
                      <Pressable
                        onPress={(e) => {
                          e.stopPropagation?.();
                          handleDelete(sc.id, scName);
                        }}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel={`${t.modals.delete} ${scName}`}
                        style={[
                          styles.trashBtn,
                          { backgroundColor: palette.dangerSoft },
                        ]}
                      >
                        <Ionicons
                          name="trash-outline"
                          size={14}
                          color={palette.danger}
                        />
                      </Pressable>
                    ) : null}
                  </View>

                  <Text
                    style={[styles.scTitle, { color: palette.text }]}
                    numberOfLines={2}
                  >
                    {scName}
                  </Text>
                  <Text style={[styles.scMeta, { color: palette.textMuted }]}>
                    {t.history.checksCount(enabledCount)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {!showAddForm ? (
            <Pressable
              onPress={() => setShowAddForm(true)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.addTriggerBtn,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                  opacity: pressed ? 0.82 : 1,
                },
              ]}
            >
              <Ionicons name="add-circle-outline" size={17} color={palette.primary} />
              <Text style={[styles.addTriggerText, { color: palette.primary }]}>
                {t.modals.addScenario}
              </Text>
            </Pressable>
          ) : (
            <View
              style={[
                styles.addBox,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                },
              ]}
            >
              <TextInput
                value={newName}
                onChangeText={setNewName}
                placeholder={t.modals.newScenarioPlaceholder}
                placeholderTextColor={palette.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    color: palette.text,
                  },
                ]}
              />
              <View style={styles.iconRow}>
                {SCENARIO_ICONS.map((ic) => {
                  const picked = selectedIcon === ic;
                  return (
                    <Pressable
                      key={ic}
                      onPress={() => setSelectedIcon(ic)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: picked }}
                      style={[
                        styles.smallIcon,
                        {
                          backgroundColor: picked
                            ? palette.primary
                            : palette.surface,
                          borderColor: picked ? palette.primary : palette.border,
                        },
                      ]}
                    >
                      <Ionicons
                        name={ic}
                        size={15}
                        color={
                          picked ? palette.textOnPrimary : palette.textSecondary
                        }
                      />
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.addFooterRow}>
                <Pressable
                  onPress={() => {
                    setShowAddForm(false);
                    setNewName('');
                  }}
                  accessibilityRole="button"
                  style={[styles.cancelBtn, { backgroundColor: palette.surface }]}
                >
                  <Text
                    style={[styles.cancelBtnText, { color: palette.textSecondary }]}
                  >
                    {t.modals.cancel}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={handleAdd}
                  disabled={!trimmedName}
                  accessibilityRole="button"
                  style={[
                    styles.addBtn,
                    {
                      backgroundColor: trimmedName
                        ? palette.primary
                        : palette.surfaceMuted,
                    },
                  ]}
                >
                  <Ionicons name="add" size={17} color={addColor} />
                  <Text style={[styles.addBtnText, { color: addColor }]}>
                    {t.modals.addScenario}
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.54)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 500,
    maxHeight: '86%',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1,
    padding: 18,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  titleCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heading: {
    fontFamily: FONTS.display,
    fontSize: 18,
  },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  countBadgeText: {
    fontFamily: FONTS.monoBold,
    fontSize: 11.5,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridScroll: {
    maxHeight: 380,
    flexShrink: 1,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 9,
    paddingBottom: 4,
  },
  scenarioTile: {
    width: '48.5%',
    borderRadius: RADII.md,
    borderWidth: 1.2,
    padding: 11,
    gap: 6,
  },
  tileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scTitle: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
    lineHeight: 17,
    marginTop: 2,
  },
  scMeta: {
    fontFamily: FONTS.mono,
    fontSize: 11,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  tagText: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.3,
  },
  trashBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTriggerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1,
    flexShrink: 0,
  },
  addTriggerText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
  },
  addBox: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 12,
    gap: 10,
    flexShrink: 0,
  },
  input: {
    height: 42,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontFamily: FONTS.regular,
    fontSize: 14,
  },
  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  smallIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addFooterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cancelBtn: {
    height: 42,
    paddingHorizontal: 14,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontFamily: FONTS.semibold,
    fontSize: 13,
  },
  addBtn: {
    flex: 1,
    height: 42,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addBtnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
  },
});
