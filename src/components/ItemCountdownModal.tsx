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
import {
  COUNTDOWN_MINUTE_PRESETS,
  formatCountdownRemaining,
  getRemainingCountdownMs,
} from '../domain/smartFeaturesLogic';
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';

interface ItemCountdownModalProps {
  visible: boolean;
  itemId: string | null;
  itemTitle?: string;
  onClose: () => void;
}

export function ItemCountdownModal({
  visible,
  itemId,
  itemTitle,
  onClose,
}: ItemCountdownModalProps) {
  const { palette, state, startItemCountdown, cancelItemCountdown } = useApp();
  const lang = state.preferences.language;
  const en = lang === 'en';

  const existing = itemId ? state.itemCountdowns?.[itemId] : undefined;
  const [minutes, setMinutes] = useState(30);
  const [customMin, setCustomMin] = useState('');
  const [label, setLabel] = useState('');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!visible) return;
    setMinutes(existing?.durationMinutes ?? 30);
    setLabel(existing?.label ?? '');
    setCustomMin('');
    setNowMs(Date.now());
  }, [visible, existing?.durationMinutes, existing?.label]);

  useEffect(() => {
    if (!visible || !existing) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [visible, existing]);

  const remainingMs = getRemainingCountdownMs(existing, nowMs);
  const isRunning = Boolean(existing && remainingMs > 0);

  const effectiveMinutes = (() => {
    const parsed = Number(customMin.trim());
    if (customMin.trim() && Number.isFinite(parsed) && parsed >= 1 && parsed <= 720) {
      return Math.round(parsed);
    }
    return minutes;
  })();

  const handleStart = async () => {
    if (!itemId) return;
    const finalLabel =
      label.trim() ||
      itemTitle ||
      (en ? 'Appliance timer' : 'Cihaz sayacı');
    await startItemCountdown(itemId, effectiveMinutes, finalLabel);
    onClose();
  };

  const handleCancel = () => {
    if (!itemId) return;
    cancelItemCountdown(itemId);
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
            cardShadow(palette),
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.eyebrow, { color: palette.primary }]}>
                {en ? 'APPLIANCE COUNTDOWN' : 'GERİ SAYIM SAYACI'}
              </Text>
              <Text style={[styles.title, { color: palette.text }]} numberOfLines={2}>
                {itemTitle ?? (en ? 'Set countdown' : 'Sayaç kur')} ⏳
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
            {isRunning && existing ? (
              <View
                style={[
                  styles.activeBox,
                  {
                    backgroundColor: palette.primarySoft,
                    borderColor: palette.primarySoftStrong,
                  },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.activeLabel, { color: palette.primary }]}>
                    {en ? 'RUNNING NOW' : 'ŞU AN GERİ SAYIYOR'}
                  </Text>
                  <Text style={[styles.activeClock, { color: palette.text }]}>
                    {formatCountdownRemaining(remainingMs, lang)}
                  </Text>
                  <Text style={[styles.activeSub, { color: palette.textSecondary }]}>
                    {existing.label}
                  </Text>
                </View>
                <Pressable
                  onPress={handleCancel}
                  style={[styles.stopBtn, { backgroundColor: palette.dangerSoft }]}
                >
                  <Ionicons name="stop" size={14} color={palette.danger} />
                  <Text style={[styles.stopBtnText, { color: palette.danger }]}>
                    {en ? 'Stop' : 'Durdur'}
                  </Text>
                </Pressable>
              </View>
            ) : null}

            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                {en ? 'DURATION (MINUTES)' : 'KAÇ DAKİKA SONRA HABER VEREYİM?'}
              </Text>
              <View style={styles.chipsWrap}>
                {COUNTDOWN_MINUTE_PRESETS.map((m) => {
                  const active = !customMin.trim() && minutes === m;
                  return (
                    <Pressable
                      key={m}
                      onPress={() => {
                        setMinutes(m);
                        setCustomMin('');
                      }}
                      style={[
                        styles.chip,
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
                          styles.chipText,
                          { color: active ? palette.textOnPrimary : palette.text },
                        ]}
                      >
                        {en ? `${m} min` : `${m} dk`}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.inputRow}>
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {en ? 'CUSTOM MINUTES' : 'ÖZEL SÜRE (DK)'}
                </Text>
                <TextInput
                  value={customMin}
                  onChangeText={setCustomMin}
                  placeholder="25"
                  placeholderTextColor={palette.textMuted}
                  keyboardType="number-pad"
                  maxLength={3}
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
              <View style={{ flex: 1.7, gap: 6 }}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {en ? 'NOTE (OPTIONAL)' : 'ETİKET (İSTEĞE BAĞLI)'}
                </Text>
                <TextInput
                  value={label}
                  onChangeText={setLabel}
                  placeholder={en ? 'Washer, oven, tea...' : 'Çamaşır, fırın, çay...'}
                  placeholderTextColor={palette.textMuted}
                  maxLength={32}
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
            </View>
          </ScrollView>

          <Pressable
            onPress={() => void handleStart()}
            style={({ pressed }) => [
              styles.startBtn,
              {
                backgroundColor: palette.primary,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Ionicons name="timer-outline" size={18} color={palette.textOnPrimary} />
            <Text style={[styles.startBtnText, { color: palette.textOnPrimary }]}>
              {en
                ? `Start ${effectiveMinutes}-min countdown`
                : `${effectiveMinutes} dk geri sayımı başlat`}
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
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '84%',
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
    fontSize: 18.5,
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
  activeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: RADII.lg,
    borderWidth: 1.5,
  },
  activeLabel: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  activeClock: {
    fontFamily: FONTS.monoBold,
    fontSize: 24,
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  activeSub: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    marginTop: 1,
  },
  stopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: RADII.md,
  },
  stopBtnText: {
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
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1.5,
  },
  chipText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    height: 44,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    fontFamily: FONTS.medium,
    fontSize: 13.5,
  },
  startBtn: {
    height: 48,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    flexShrink: 0,
  },
  startBtnText: {
    fontFamily: FONTS.display,
    fontSize: 14.5,
  },
});
