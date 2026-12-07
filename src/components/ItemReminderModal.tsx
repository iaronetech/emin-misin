import React, { useEffect, useMemo, useState } from 'react';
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
  computeNextReminderDate,
  createDefaultItemReminder,
  DAILY_TIME_PRESETS,
  INTERVAL_HOUR_PRESETS,
  MEDICATION_ITEM_ID,
  normalizeTimeHHMM,
} from '../domain/itemReminderLogic';
import { formatTimeHHMM } from '../domain/logic';
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import type { ItemReminderConfig, ItemReminderMode } from '../types/models';

interface ItemReminderModalProps {
  visible: boolean;
  itemId: string | null;
  itemTitle?: string;
  onClose: () => void;
}

export function ItemReminderModal({
  visible,
  itemId,
  itemTitle,
  onClose,
}: ItemReminderModalProps) {
  const { palette, state, saveItemReminder, triggerItemReminderPreview } = useApp();
  const lang = state.preferences.language;
  const en = lang === 'en';
  const targetId = itemId ?? MEDICATION_ITEM_ID;

  const existing = state.itemReminders?.[targetId];

  const [enabled, setEnabled] = useState(true);
  const [mode, setMode] = useState<ItemReminderMode>('interval');
  const [intervalHours, setIntervalHours] = useState(8);
  const [dailyTimes, setDailyTimes] = useState<string[]>(['09:00', '21:00']);
  const [customTimeInput, setCustomTimeInput] = useState('');
  const [customTimeError, setCustomTimeError] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!visible) return;
    const base = existing ?? createDefaultItemReminder(targetId);
    // When opening for the first time, default switch to ON so saving activates in 1 tap
    setEnabled(existing ? base.enabled : true);
    setMode(base.mode);
    setIntervalHours(base.intervalHours || 8);
    setDailyTimes(
      base.dailyTimes.length > 0 ? [...base.dailyTimes].sort() : ['09:00', '21:00']
    );
    setNote(base.note ?? '');
    setCustomTimeInput('');
    setCustomTimeError(false);
  }, [visible, targetId, existing]);

  const draftConfig = useMemo<ItemReminderConfig>(
    () => ({
      itemId: targetId,
      enabled,
      mode,
      intervalHours,
      dailyTimes: [...dailyTimes].sort(),
      note: note.trim(),
    }),
    [targetId, enabled, mode, intervalHours, dailyTimes, note]
  );

  const nextPreviewDate = useMemo(
    () => (enabled ? computeNextReminderDate(draftConfig) : null),
    [draftConfig, enabled]
  );

  const toggleDailyTime = (timeStr: string) => {
    setDailyTimes((prev) => {
      if (prev.includes(timeStr)) {
        if (prev.length <= 1) return prev; // Keep at least 1 time when in daily mode
        return prev.filter((t) => t !== timeStr);
      }
      return [...prev, timeStr].sort();
    });
  };

  const handleAddCustomTime = () => {
    const normalized = normalizeTimeHHMM(customTimeInput);
    if (!normalized) {
      setCustomTimeError(true);
      return;
    }
    setCustomTimeError(false);
    setDailyTimes((prev) =>
      prev.includes(normalized) ? prev : [...prev, normalized].sort()
    );
    setCustomTimeInput('');
  };

  const handleSave = async () => {
    await saveItemReminder(draftConfig);
    onClose();
  };

  const handleTest = async () => {
    await triggerItemReminderPreview(draftConfig);
  };

  const allTimeOptions = useMemo(() => {
    const set = new Set<string>([...DAILY_TIME_PRESETS, ...dailyTimes]);
    return Array.from(set).sort();
  }, [dailyTimes]);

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
            cardShadow(palette),
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.eyebrow, { color: palette.primary }]}>
                {en ? 'MEDICATION REMINDER' : 'SAATLİK İLAÇ HATIRLATICISI'}
              </Text>
              <Text style={[styles.title, { color: palette.text }]} numberOfLines={2}>
                {itemTitle ?? (en ? 'Did you take your medicine?' : 'İlacını içtin mi?')} 💊
              </Text>
            </View>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={19} color={palette.text} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.bodyScroll}
            contentContainerStyle={styles.bodyContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Master toggle row */}
            <View
              style={[
                styles.toggleRow,
                {
                  backgroundColor: enabled
                    ? palette.primarySoft
                    : palette.backgroundSoft,
                  borderColor: enabled ? palette.primarySoftStrong : palette.border,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.toggleTitle, { color: palette.text }]}>
                  {en ? 'Reminder active' : 'Hatırlatma aktif'}
                </Text>
                <Text style={[styles.toggleSub, { color: palette.textSecondary }]}>
                  {enabled && nextPreviewDate
                    ? en
                      ? `Next ping around ${formatTimeHHMM(nextPreviewDate.toISOString())}`
                      : `Sonraki dürtme: ~${formatTimeHHMM(nextPreviewDate.toISOString())}`
                    : en
                      ? 'Paused — turn on to get dose alerts'
                      : 'Kapalı — bildirim almak için aç'}
                </Text>
              </View>
              <Switch
                value={enabled}
                onValueChange={setEnabled}
                trackColor={{ false: palette.borderStrong, true: palette.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Segmented Mode Picker */}
            <View
              style={[
                styles.modeBar,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                },
              ]}
            >
              {(
                [
                  {
                    key: 'interval' as const,
                    label: en ? 'Every X hours' : 'Saatlik aralık',
                    icon: 'repeat-outline' as const,
                  },
                  {
                    key: 'daily' as const,
                    label: en ? 'Specific times' : 'Belirli saatler',
                    icon: 'alarm-outline' as const,
                  },
                ]
              ).map((tab) => {
                const active = mode === tab.key;
                return (
                  <Pressable
                    key={tab.key}
                    onPress={() => setMode(tab.key)}
                    style={[
                      styles.modeBtn,
                      active && { backgroundColor: palette.primary },
                    ]}
                  >
                    <Ionicons
                      name={tab.icon}
                      size={14}
                      color={active ? palette.textOnPrimary : palette.textSecondary}
                    />
                    <Text
                      style={[
                        styles.modeBtnText,
                        {
                          color: active
                            ? palette.textOnPrimary
                            : palette.textSecondary,
                        },
                      ]}
                    >
                      {tab.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {mode === 'interval' ? (
              <View style={styles.section}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {en ? 'REPEAT EVERY' : 'KAÇ SAATTE BİR HATIRLATILSIN?'}
                </Text>
                <View style={styles.chipsWrap}>
                  {INTERVAL_HOUR_PRESETS.map((hrs) => {
                    const active = intervalHours === hrs;
                    return (
                      <Pressable
                        key={hrs}
                        onPress={() => setIntervalHours(hrs)}
                        style={[
                          styles.choiceChip,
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
                            styles.choiceChipText,
                            {
                              color: active
                                ? palette.textOnPrimary
                                : palette.text,
                            },
                          ]}
                        >
                          {en ? `${hrs}h` : `${hrs} saat`}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
                <Text style={[styles.helperHint, { color: palette.textSecondary }]}>
                  {en
                    ? `Repeats automatically every ${intervalHours} hour${intervalHours === 1 ? '' : 's'} with a quick dose reminder.`
                    : `Her ${intervalHours} saatte bir otomatik bildirimle seni dürter.`}
                </Text>
              </View>
            ) : (
              <View style={styles.section}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {en ? 'DAILY DOSE TIMES' : 'GÜNLÜK HATIRLATMA SAATLERİ'}
                </Text>
                <View style={styles.chipsWrap}>
                  {allTimeOptions.map((timeStr) => {
                    const active = dailyTimes.includes(timeStr);
                    return (
                      <Pressable
                        key={timeStr}
                        onPress={() => toggleDailyTime(timeStr)}
                        style={[
                          styles.choiceChip,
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
                            styles.choiceChipMono,
                            {
                              color: active
                                ? palette.textOnPrimary
                                : palette.text,
                            },
                          ]}
                        >
                          {timeStr}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {/* Custom HH:MM adder */}
                <View
                  style={[
                    styles.customTimeRow,
                    {
                      backgroundColor: palette.backgroundSoft,
                      borderColor: customTimeError ? palette.danger : palette.border,
                    },
                  ]}
                >
                  <TextInput
                    value={customTimeInput}
                    onChangeText={(txt) => {
                      setCustomTimeInput(txt);
                      if (customTimeError) setCustomTimeError(false);
                    }}
                    onSubmitEditing={handleAddCustomTime}
                    placeholder={en ? 'Custom time (e.g. 15:30)' : 'Özel saat (örn. 15:30)'}
                    placeholderTextColor={palette.textMuted}
                    keyboardType="numbers-and-punctuation"
                    maxLength={5}
                    style={[styles.customTimeInput, { color: palette.text }]}
                  />
                  <Pressable
                    onPress={handleAddCustomTime}
                    style={[styles.customTimeBtn, { backgroundColor: palette.primary }]}
                  >
                    <Text
                      style={[
                        styles.customTimeBtnText,
                        { color: palette.textOnPrimary },
                      ]}
                    >
                      + {en ? 'Add' : 'Ekle'}
                    </Text>
                  </Pressable>
                </View>
                {customTimeError ? (
                  <Text style={[styles.errorHint, { color: palette.danger }]}>
                    {en
                      ? 'Use 24h format like 08:30 or 21:00.'
                      : 'Lütfen 08:30 veya 21:00 gibi 24 saat formatında yaz.'}
                  </Text>
                ) : null}
              </View>
            )}

            {/* Optional medicine/vitamin name */}
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                {en ? 'MEDICINE / VITAMIN NAME (OPTIONAL)' : 'İLAÇ / VİTAMİN ADI (İSTEĞE BAĞLI)'}
              </Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder={en ? 'e.g. Vitamin D, Antibiotic...' : 'Örn. Vitamin D, Antibiyotik...'}
                placeholderTextColor={palette.textMuted}
                maxLength={32}
                style={[
                  styles.noteInput,
                  {
                    backgroundColor: palette.backgroundSoft,
                    borderColor: palette.border,
                    color: palette.text,
                  },
                ]}
              />
            </View>
          </ScrollView>

          {/* Footer actions */}
          <View style={styles.footerRow}>
            <Pressable
              onPress={() => void handleTest()}
              style={({ pressed }) => [
                styles.testBtn,
                {
                  backgroundColor: palette.primarySoft,
                  borderColor: palette.primarySoftStrong,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Ionicons name="notifications-outline" size={16} color={palette.primary} />
              <Text style={[styles.testBtnText, { color: palette.primary }]}>
                {en ? 'Test' : 'Test et'}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => void handleSave()}
              style={({ pressed }) => [
                styles.saveBtn,
                {
                  backgroundColor: palette.primary,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <Ionicons name="checkmark" size={17} color={palette.textOnPrimary} />
              <Text style={[styles.saveBtnText, { color: palette.textOnPrimary }]}>
                {en ? 'Save reminder' : 'Hatırlatmayı kaydet'}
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
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '86%',
    borderTopLeftRadius: RADII.xl,
    borderTopRightRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 18,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    flexShrink: 0,
  },
  eyebrow: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.8,
  },
  title: {
    fontFamily: FONTS.display,
    fontSize: 19,
    marginTop: 2,
    letterSpacing: -0.4,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyScroll: {
    flexShrink: 1,
  },
  bodyContent: {
    gap: 14,
    paddingBottom: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
  },
  toggleTitle: {
    fontFamily: FONTS.displaySemi,
    fontSize: 14.5,
  },
  toggleSub: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    marginTop: 2,
  },
  modeBar: {
    flexDirection: 'row',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    padding: 3,
    gap: 4,
  },
  modeBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 36,
    borderRadius: RADII.sm,
  },
  modeBtnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12.5,
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  choiceChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1.5,
  },
  choiceChipText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13,
  },
  choiceChipMono: {
    fontFamily: FONTS.monoBold,
    fontSize: 12.5,
    fontVariant: ['tabular-nums'],
  },
  helperHint: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  customTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingLeft: 12,
    paddingRight: 5,
    height: 44,
    gap: 8,
  },
  customTimeInput: {
    flex: 1,
    height: 38,
    fontFamily: FONTS.medium,
    fontSize: 13.5,
  },
  customTimeBtn: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customTimeBtnText: {
    fontFamily: FONTS.display,
    fontSize: 12.5,
  },
  errorHint: {
    fontFamily: FONTS.medium,
    fontSize: 11.5,
  },
  noteInput: {
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    fontFamily: FONTS.medium,
    fontSize: 13.5,
  },
  footerRow: {
    flexDirection: 'row',
    gap: 9,
    flexShrink: 0,
    paddingTop: 2,
  },
  testBtn: {
    height: 46,
    paddingHorizontal: 15,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  testBtnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13.5,
  },
  saveBtn: {
    flex: 1,
    height: 46,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  saveBtnText: {
    fontFamily: FONTS.display,
    fontSize: 14,
  },
});
