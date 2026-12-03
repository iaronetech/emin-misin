import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';
import type { MissedCheck } from '../types/models';

interface MissingChecksModalProps {
  visible: boolean;
  missed: MissedCheck[];
  onBack: () => void;
  onSave: () => void;
}

/** Shown instead of the celebration when the list is not fully checked. */
export function MissingChecksModal({ visible, missed, onBack, onSave }: MissingChecksModalProps) {
  const { palette, t, state } = useApp();
  const en = state.preferences.language === 'en';
  const sorted = [...missed].sort((a, b) => Number(b.isCritical) - Number(a.isCritical));

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onBack}>
      <View style={styles.backdrop}>
        <View style={[styles.card, cardShadow(palette), { backgroundColor: palette.surface }]}>
          <Text style={[styles.title, { color: palette.primary, fontFamily: FONTS.display }]}>
            {t.home.missingTitle}
          </Text>
          <Text style={[styles.text, { color: palette.textSecondary, fontFamily: FONTS.regular }]}>
            {t.home.missingBody}
          </Text>
          <ScrollView style={styles.list}>
            {sorted.map((m) => (
              <Text
                key={m.itemId}
                style={[
                  styles.text,
                  {
                    color: palette.text,
                    fontFamily: m.isCritical ? FONTS.bold : FONTS.regular,
                  },
                ]}
              >
                • {en && m.titleEn ? m.titleEn : m.title}
                {m.isCritical ? ` (${t.home.criticalBadge})` : ''}
              </Text>
            ))}
          </ScrollView>
          <Pressable
            accessibilityRole="button"
            onPress={onBack}
            style={[styles.button, { backgroundColor: palette.primary }]}
          >
            <Text style={{ color: palette.textOnPrimary, fontFamily: FONTS.bold }}>
              {t.home.missingBack}
            </Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onSave} style={styles.button}>
            <Text style={{ color: palette.textSecondary, fontFamily: FONTS.semibold }}>
              {t.home.missingSave}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  card: { width: '100%', maxWidth: 380, borderRadius: RADII.xl, padding: 24 },
  title: { fontSize: 26, marginBottom: 8 },
  text: { fontSize: 15, lineHeight: 24 },
  list: { maxHeight: 260, marginVertical: 14 },
  button: {
    height: 50,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
});
