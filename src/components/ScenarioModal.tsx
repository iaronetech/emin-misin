import React, { useState } from 'react';
import {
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
import { getLocalizedScenarioName } from '../domain/logic';
import { useApp } from '../store/AppContext';
import { RADII } from '../theme/tokens';
import type { ItemIconName } from '../types/models';

const SCENARIO_ICONS: ItemIconName[] = [
  'home-outline',
  'briefcase-outline',
  'airplane-outline',
  'moon-outline',
  'shield-checkmark-outline',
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
  } = useApp();
  const [newName, setNewName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState<ItemIconName>('shield-checkmark-outline');

  const handleAdd = () => {
    if (!newName.trim()) return;
    addScenario(newName.trim(), selectedIcon);
    setNewName('');
    onClose();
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
            <Text style={[styles.heading, { color: palette.text }]}>
              {t.modals.scenariosTitle}
            </Text>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={20} color={palette.text} />
            </Pressable>
          </View>

          <ScrollView style={{ maxHeight: 300 }} contentContainerStyle={{ gap: 10 }}>
            {state.scenarios.map((sc) => {
              const isActive = sc.id === activeScenario.id;
              const enabledCount = sc.items.filter((i) => i.enabled).length;
              return (
                <Pressable
                  key={sc.id}
                  onPress={() => {
                    selectScenario(sc.id);
                    onClose();
                  }}
                  style={[
                    styles.scenarioRow,
                    {
                      backgroundColor: isActive
                        ? palette.primarySoft
                        : palette.backgroundSoft,
                      borderColor: isActive ? palette.primary : palette.border,
                    },
                  ]}
                >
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
                      size={18}
                      color={isActive ? palette.textOnPrimary : palette.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.scTitle, { color: palette.text }]}>
                      {getLocalizedScenarioName(sc, state.preferences.language)}
                    </Text>
                    <Text style={[styles.scMeta, { color: palette.textMuted }]}>
                      {t.history.checksCount(enabledCount)}
                      {sc.isBuiltIn ? ` • ${t.modals.builtInTag}` : ''}
                    </Text>
                  </View>
                  {isActive ? (
                    <View style={[styles.tag, { backgroundColor: palette.primary }]}>
                      <Text style={[styles.tagText, { color: palette.textOnPrimary }]}>
                        {t.modals.activeTag}
                      </Text>
                    </View>
                  ) : !sc.isBuiltIn ? (
                    <Pressable
                      onPress={() => deleteScenario(sc.id)}
                      hitSlop={8}
                      style={[styles.trashBtn, { backgroundColor: palette.dangerSoft }]}
                    >
                      <Ionicons name="trash-outline" size={16} color={palette.danger} />
                    </Pressable>
                  ) : null}
                </Pressable>
              );
            })}
          </ScrollView>

          <View
            style={[
              styles.addBox,
              { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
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
                    style={[
                      styles.smallIcon,
                      {
                        backgroundColor: picked ? palette.primary : palette.surface,
                        borderColor: picked ? palette.primary : palette.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name={ic}
                      size={16}
                      color={picked ? palette.textOnPrimary : palette.textSecondary}
                    />
                  </Pressable>
                );
              })}
            </View>
            <Pressable
              onPress={handleAdd}
              disabled={!newName.trim()}
              style={[
                styles.addBtn,
                {
                  backgroundColor: newName.trim()
                    ? palette.primary
                    : palette.borderStrong,
                },
              ]}
            >
              <Ionicons name="add" size={18} color={palette.textOnPrimary} />
              <Text style={[styles.addBtnText, { color: palette.textOnPrimary }]}>
                {t.modals.addScenario}
              </Text>
            </Pressable>
          </View>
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
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scenarioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: RADII.md,
    borderWidth: 1.2,
    gap: 12,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  scMeta: {
    fontSize: 12,
    marginTop: 2,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  tagText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  trashBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBox: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  input: {
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14.5,
  },
  iconRow: {
    flexDirection: 'row',
    gap: 8,
  },
  smallIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    height: 44,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
  },
});
