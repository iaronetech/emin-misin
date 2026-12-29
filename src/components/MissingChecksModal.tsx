import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getItemEmoji } from '../domain/wittyCopy';
import { checklistCopy } from '../i18n/checklistCopy';
import { toLocaleUpper } from '../i18n/languages';
import { resolveLocalizedItemTitle } from '../i18n/localeRegistry';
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
export function MissingChecksModal({
  visible,
  missed,
  onBack,
  onSave,
}: MissingChecksModalProps) {
  const { palette, t, state } = useApp();
  const lang = state.preferences.language;
  const calm = state.preferences.notificationTone === 'calm';
  const sorted = [...missed].sort((a, b) => Number(b.isCritical) - Number(a.isCritical));

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onBack}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            cardShadow(palette),
            {
              backgroundColor: palette.surface,
              borderColor: palette.borderStrong,
            },
          ]}
        >
          <View
            style={[
              styles.monoTag,
              { backgroundColor: palette.dangerSoft },
            ]}
          >
            <Text style={[styles.monoTagText, { color: palette.danger }]}>
              {toLocaleUpper(t.home.readyHint(missed.length), lang)}
            </Text>
          </View>

          <Text style={[styles.title, { color: palette.text, fontFamily: FONTS.display }]}>
            {calm ? checklistCopy[lang].missing : t.home.missingTitle}
          </Text>
          {!calm && (
            <Text style={[styles.text, { color: palette.textSecondary, fontFamily: FONTS.regular }]}>
              {t.home.missingBody}
            </Text>
          )}

          <ScrollView
            style={[
              styles.list,
              { backgroundColor: palette.backgroundSoft, borderColor: palette.border },
            ]}
            contentContainerStyle={styles.listContent}
          >
            {sorted.map((m, idx) => (
              <View
                key={m.itemId}
                style={[
                  styles.missedRow,
                  idx < sorted.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: palette.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.missedTitle,
                    {
                      color: palette.text,
                      fontFamily: m.isCritical ? FONTS.displaySemi : FONTS.medium,
                    },
                  ]}
                >
                  {resolveLocalizedItemTitle(
                    { ...m, id: m.itemId },
                    lang
                  )}{' '}
                  {getItemEmoji(m)}
                </Text>
                {m.isCritical ? (
                  <View style={[styles.critPill, { backgroundColor: palette.dangerSoft }]}>
                    <Text style={[styles.critText, { color: palette.danger }]}>
                      {toLocaleUpper(t.home.criticalBadge, lang)}
                    </Text>
                  </View>
                ) : null}
              </View>
            ))}
          </ScrollView>

          <Pressable
            accessibilityRole="button"
            onPress={onBack}
            style={[styles.button, { backgroundColor: palette.primary }]}
          >
            <Text style={[styles.btnText, { color: palette.textOnPrimary }]}>
              {t.home.missingBack}
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={onSave}
            style={[
              styles.button,
              styles.secondaryBtn,
              { borderColor: palette.borderStrong },
            ]}
          >
            <Text style={[styles.secBtnText, { color: palette.textSecondary }]}>
              {calm ? checklistCopy[lang].savePartial : t.home.missingSave}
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
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: RADII.xl,
    borderWidth: 1.5,
    padding: 20,
  },
  monoTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  monoTagText: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  title: { fontSize: 22, letterSpacing: -0.5, marginBottom: 6 },
  text: { fontSize: 13.5, lineHeight: 20 },
  list: {
    maxHeight: 220,
    marginVertical: 14,
    borderRadius: RADII.md,
    borderWidth: 1.5,
  },
  listContent: {
    paddingHorizontal: 12,
  },
  missedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    gap: 8,
  },
  missedTitle: {
    fontSize: 13.5,
    flex: 1,
  },
  critPill: {
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 5,
  },
  critText: {
    fontFamily: FONTS.monoBold,
    fontSize: 9,
    letterSpacing: 0.5,
  },
  button: {
    height: 46,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  secondaryBtn: {
    borderWidth: 1.5,
  },
  btnText: {
    fontFamily: FONTS.display,
    fontSize: 14,
  },
  secBtnText: {
    fontFamily: FONTS.semibold,
    fontSize: 13.5,
  },
});
