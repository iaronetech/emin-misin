import React, { useEffect, useState } from 'react';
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

interface RoutineModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: {
    label: string;
    hour: number;
    minute: number;
    weekdays: number[];
    scenarioId: string;
  }) => void;
}

export function RoutineModal({ visible, onClose, onSave }: RoutineModalProps) {
  const { palette, t, state, activeScenario } = useApp();
  const lang = state.preferences.language;

  const [label, setLabel] = useState('');
  const [hour, setHour] = useState(8);
  const [minute, setMinute] = useState(15);
  const [weekdays, setWeekdays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [scenarioId, setScenarioId] = useState(activeScenario.id);

  useEffect(() => {
    if (visible) {
      setLabel('');
      setHour(8);
      setMinute(15);
      setWeekdays([1, 2, 3, 4, 5]);
      setScenarioId(activeScenario.id);
    }
  }, [visible, activeScenario.id]);

  const toggleDay = (day: number) => {
    setWeekdays((prev) =>
      prev.includes(day)
        ? prev.length > 1
          ? prev.filter((d) => d !== day)
          : prev
        : [...prev, day].sort((a, b) => a - b)
    );
  };

  const stepHour = (delta: number) => setHour((h) => (h + delta + 24) % 24);
  const stepMinute = (delta: number) => setMinute((m) => (m + delta + 60) % 60);

  const handleSave = () => {
    const cleanLabel =
      label.trim() ||
      (lang === 'en' ? 'Morning Departure' : 'Sabah Çıkışı');
    onSave({
      label: cleanLabel,
      hour,
      minute,
      weekdays,
      scenarioId,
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
              {t.modals.newRoutineTitle}
            </Text>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={20} color={palette.text} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.body}>
            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.routineLabelInput}
              </Text>
              <TextInput
                value={label}
                onChangeText={setLabel}
                placeholder={t.modals.routineLabelPlaceholder}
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

            {/* Time Stepper */}
            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.routineTimeLabel}
              </Text>
              <View
                style={[
                  styles.timeBox,
                  { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
                ]}
              >
                <View style={styles.stepperCol}>
                  <Pressable
                    onPress={() => stepHour(1)}
                    style={[styles.stepBtn, { backgroundColor: palette.surface }]}
                  >
                    <Ionicons name="chevron-up" size={20} color={palette.primary} />
                  </Pressable>
                  <Text style={[styles.timeDigits, { color: palette.text }]}>
                    {String(hour).padStart(2, '0')}
                  </Text>
                  <Pressable
                    onPress={() => stepHour(-1)}
                    style={[styles.stepBtn, { backgroundColor: palette.surface }]}
                  >
                    <Ionicons name="chevron-down" size={20} color={palette.primary} />
                  </Pressable>
                </View>

                <Text style={[styles.timeColon, { color: palette.primary }]}>:</Text>

                <View style={styles.stepperCol}>
                  <Pressable
                    onPress={() => stepMinute(5)}
                    style={[styles.stepBtn, { backgroundColor: palette.surface }]}
                  >
                    <Ionicons name="chevron-up" size={20} color={palette.primary} />
                  </Pressable>
                  <Text style={[styles.timeDigits, { color: palette.text }]}>
                    {String(minute).padStart(2, '0')}
                  </Text>
                  <Pressable
                    onPress={() => stepMinute(-5)}
                    style={[styles.stepBtn, { backgroundColor: palette.surface }]}
                  >
                    <Ionicons name="chevron-down" size={20} color={palette.primary} />
                  </Pressable>
                </View>
              </View>
            </View>

            {/* Weekdays */}
            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.routineDaysLabel}
              </Text>
              <View style={styles.daysRow}>
                {[1, 2, 3, 4, 5, 6, 7].map((day, idx) => {
                  const active = weekdays.includes(day);
                  return (
                    <Pressable
                      key={day}
                      onPress={() => toggleDay(day)}
                      style={[
                        styles.dayPill,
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
                          styles.dayText,
                          {
                            color: active
                              ? palette.textOnPrimary
                              : palette.textSecondary,
                          },
                        ]}
                      >
                        {t.weekdaysShort[idx]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Linked scenario */}
            <View style={styles.field}>
              <Text style={[styles.label, { color: palette.textSecondary }]}>
                {t.modals.routineScenarioLabel}
              </Text>
              <View style={styles.scenarioChips}>
                {state.scenarios.map((sc) => {
                  const picked = sc.id === scenarioId;
                  return (
                    <Pressable
                      key={sc.id}
                      onPress={() => setScenarioId(sc.id)}
                      style={[
                        styles.scChip,
                        {
                          backgroundColor: picked
                            ? palette.primarySoft
                            : palette.backgroundSoft,
                          borderColor: picked ? palette.primary : palette.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.scChipText,
                          { color: picked ? palette.primary : palette.textSecondary },
                        ]}
                      >
                        {getLocalizedScenarioName(sc, lang)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <Pressable
            onPress={handleSave}
            style={[styles.saveBtn, { backgroundColor: palette.primary }]}
          >
            <Text style={[styles.saveText, { color: palette.textOnPrimary }]}>
              {t.modals.save}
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
  body: {
    gap: 16,
    paddingBottom: 10,
  },
  field: {
    gap: 8,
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
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADII.lg,
    borderWidth: 1,
    paddingVertical: 14,
    gap: 16,
  },
  stepperCol: {
    alignItems: 'center',
    gap: 8,
  },
  stepBtn: {
    width: 44,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeDigits: {
    fontSize: 32,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  timeColon: {
    fontSize: 28,
    fontWeight: '700',
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  dayPill: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '700',
  },
  scenarioChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  scChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  scChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  saveBtn: {
    height: 48,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
