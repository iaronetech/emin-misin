import React, { useEffect, useState } from 'react';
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
import { useApp } from '../store/AppContext';
import { RADII } from '../theme/tokens';
import type { ChecklistItem, ItemIconName } from '../types/models';

const ICON_CHOICES: ItemIconName[] = [
  'lock-closed-outline',
  'flame-outline',
  'snow-outline',
  'key-outline',
  'wallet-outline',
  'phone-portrait-outline',
  'flash-outline',
  'water-outline',
  'laptop-outline',
  'headset-outline',
  'card-outline',
  'medkit-outline',
  'umbrella-outline',
  'paw-outline',
  'bulb-outline',
  'car-outline',
  'bus-outline',
  'alarm-outline',
  'fitness-outline',
  'cube-outline',
  'restaurant-outline',
  'videocam-outline',
  'shield-checkmark-outline',
  'checkmark-circle-outline',
];

interface ItemEditorModalProps {
  visible: boolean;
  editingItem: ChecklistItem | null;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    title: string;
    subtitle: string;
    pastLabel: string;
    icon: ItemIconName;
    isCritical: boolean;
  }) => void;
  onDelete?: (itemId: string) => void;
}

export function ItemEditorModal({
  visible,
  editingItem,
  onClose,
  onSave,
  onDelete,
}: ItemEditorModalProps) {
  const { palette, t, state } = useApp();
  const isEn = state.preferences.language === 'en';

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [pastLabel, setPastLabel] = useState('');
  const [icon, setIcon] = useState<ItemIconName>('checkmark-circle-outline');
  const [isCritical, setIsCritical] = useState(false);

  useEffect(() => {
    if (visible) {
      if (editingItem) {
        setTitle(isEn && editingItem.titleEn ? editingItem.titleEn : editingItem.title);
        setSubtitle(
          isEn && editingItem.subtitleEn
            ? editingItem.subtitleEn
            : editingItem.subtitle
        );
        setPastLabel(
          isEn && editingItem.pastLabelEn
            ? editingItem.pastLabelEn
            : editingItem.pastLabel
        );
        setIcon(editingItem.icon);
        setIsCritical(editingItem.isCritical);
      } else {
        setTitle('');
        setSubtitle('');
        setPastLabel('');
        setIcon('checkmark-circle-outline');
        setIsCritical(false);
      }
    }
  }, [visible, editingItem, isEn]);

  const handleSave = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onSave({
      id: editingItem?.id,
      title: cleanTitle,
      subtitle:
        subtitle.trim() ||
        (isEn ? 'One quick check for peace of mind.' : 'İçin rahat olsun diye hızlı kontrol.'),
      pastLabel: pastLabel.trim() || cleanTitle.replace(/\?+$/, ''),
      icon,
      isCritical,
    });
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
              {editingItem ? t.modals.editItemTitle : t.modals.newItemTitle}
            </Text>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={20} color={palette.text} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.itemTitleLabel}
              </Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder={t.modals.itemTitlePlaceholder}
                placeholderTextColor={palette.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: palette.backgroundSoft,
                    borderColor: palette.border,
                    color: palette.text,
                  },
                ]}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.itemSubtitleLabel}
              </Text>
              <TextInput
                value={subtitle}
                onChangeText={setSubtitle}
                placeholder={t.modals.itemSubtitlePlaceholder}
                placeholderTextColor={palette.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: palette.backgroundSoft,
                    borderColor: palette.border,
                    color: palette.text,
                  },
                ]}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.itemPastLabel}
              </Text>
              <TextInput
                value={pastLabel}
                onChangeText={setPastLabel}
                placeholder={t.modals.itemPastPlaceholder}
                placeholderTextColor={palette.textMuted}
                style={[
                  styles.input,
                  {
                    backgroundColor: palette.backgroundSoft,
                    borderColor: palette.border,
                    color: palette.text,
                  },
                ]}
              />
            </View>

            <View
              style={[
                styles.toggleRow,
                { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
              ]}
            >
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={[styles.toggleTitle, { color: palette.text }]}>
                  {t.modals.criticalToggle}
                </Text>
                <Text style={[styles.toggleDesc, { color: palette.textMuted }]}>
                  {t.modals.criticalToggleDesc}
                </Text>
              </View>
              <Switch
                value={isCritical}
                onValueChange={setIsCritical}
                trackColor={{ false: palette.borderStrong, true: palette.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.iconLabel}
              </Text>
              <View style={styles.iconGrid}>
                {ICON_CHOICES.map((ic) => {
                  const selected = icon === ic;
                  return (
                    <Pressable
                      key={ic}
                      onPress={() => setIcon(ic)}
                      style={[
                        styles.iconChoice,
                        {
                          backgroundColor: selected
                            ? palette.primary
                            : palette.backgroundSoft,
                          borderColor: selected ? palette.primary : palette.border,
                        },
                      ]}
                    >
                      <Ionicons
                        name={ic}
                        size={20}
                        color={selected ? palette.textOnPrimary : palette.textSecondary}
                      />
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            {editingItem && onDelete ? (
              <Pressable
                onPress={() => {
                  onDelete(editingItem.id);
                  onClose();
                }}
                style={[styles.deleteBtn, { backgroundColor: palette.dangerSoft }]}
              >
                <Ionicons name="trash-outline" size={18} color={palette.danger} />
                <Text style={[styles.btnText, { color: palette.danger }]}>
                  {t.modals.delete}
                </Text>
              </Pressable>
            ) : null}

            <Pressable
              onPress={handleSave}
              disabled={!title.trim()}
              style={[
                styles.saveBtn,
                {
                  backgroundColor: title.trim() ? palette.primary : palette.borderStrong,
                },
              ]}
            >
              <Text style={[styles.btnText, { color: palette.textOnPrimary }]}>
                {t.modals.save}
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
    maxHeight: '88%',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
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
  body: {
    gap: 14,
    paddingBottom: 16,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    height: 46,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  toggleTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  toggleDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  iconChoice: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 10,
  },
  deleteBtn: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  saveBtn: {
    flex: 1,
    height: 48,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
