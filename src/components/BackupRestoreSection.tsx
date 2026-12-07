import React, { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppCore } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';

export function BackupRestoreSection() {
  const { palette, t, exportBackupJson, importBackupJson } = useAppCore();

  const [exportOpen, setExportOpen] = useState(false);
  const [exportedText, setExportedText] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  const [importOpen, setImportOpen] = useState(false);
  const [importInput, setImportInput] = useState('');
  const [importFeedback, setImportFeedback] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);

  const openExport = () => {
    const json = exportBackupJson();
    setExportedText(json);
    setCopiedNotice(false);
    setExportOpen(true);
  };

  const handleCopy = async () => {
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(exportedText);
        setCopiedNotice(true);
        return;
      }
      await Share.share({
        message: exportedText,
        title: t.backup.exportModalTitle,
      });
      setCopiedNotice(true);
    } catch {
      // User cancelled share or clipboard unavailable
    }
  };

  const handleShareOrDownload = async () => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      try {
        const blob = new Blob([exportedText], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `emin-misin-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setCopiedNotice(true);
        return;
      } catch {
        // Fall through to clipboard copy
      }
    }
    try {
      await Share.share({
        message: exportedText,
        title: t.backup.exportModalTitle,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  const handleRestore = () => {
    const res = importBackupJson(importInput);
    if (!res.ok || !res.summary) {
      const text =
        res.errorCode === 'empty'
          ? t.backup.errorEmpty
          : res.errorCode === 'invalid-json'
            ? t.backup.errorInvalidJson
            : t.backup.errorInvalidSchema;
      setImportFeedback({ kind: 'err', text });
      return;
    }
    setImportFeedback({
      kind: 'ok',
      text: t.backup.restoreSuccess(
        res.summary.scenariosCount,
        res.summary.sessionsCount
      ),
    });
    setImportInput('');
  };

  return (
    <>
      <View
        style={[
          styles.card,
          cardShadow(palette),
          { backgroundColor: palette.surface, borderColor: palette.border },
        ]}
      >
        <Text style={[styles.eyebrow, { color: palette.textMuted }]}>
          {t.backup.sectionTitle}
        </Text>
        <Text style={[styles.desc, { color: palette.textSecondary }]}>
          {t.backup.desc}
        </Text>

        <View style={styles.btnRow}>
          <Pressable
            onPress={openExport}
            accessibilityRole="button"
            accessibilityLabel={t.backup.exportBtn}
            style={({ pressed }) => [
              styles.actionBtn,
              {
                backgroundColor: palette.primary,
                borderColor: palette.primary,
                opacity: pressed ? 0.86 : 1,
              },
            ]}
          >
            <Ionicons name="download-outline" size={16} color="#FFFFFF" />
            <Text style={[styles.actionBtnText, { color: '#FFFFFF' }]}>
              {t.backup.exportBtn}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setImportFeedback(null);
              setImportOpen(true);
            }}
            accessibilityRole="button"
            accessibilityLabel={t.backup.importBtn}
            style={({ pressed }) => [
              styles.actionBtn,
              {
                backgroundColor: palette.backgroundSoft,
                borderColor: palette.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Ionicons name="cloud-upload-outline" size={16} color={palette.text} />
            <Text style={[styles.actionBtnText, { color: palette.text }]}>
              {t.backup.importBtn}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* EXPORT MODAL */}
      <Modal
        visible={exportOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setExportOpen(false)}
      >
        <View style={styles.backdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: palette.text }]}>
                {t.backup.exportModalTitle}
              </Text>
              <Pressable
                onPress={() => setExportOpen(false)}
                accessibilityRole="button"
                accessibilityLabel={t.modals.close}
                style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
              >
                <Ionicons name="close" size={18} color={palette.text} />
              </Pressable>
            </View>

            <ScrollView
              style={[
                styles.jsonBox,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                },
              ]}
            >
              <Text
                selectable
                style={[styles.jsonText, { color: palette.textSecondary }]}
              >
                {exportedText}
              </Text>
            </ScrollView>

            {copiedNotice ? (
              <Text style={[styles.feedbackText, { color: palette.success }]}>
                {t.backup.copiedMsg}
              </Text>
            ) : null}

            <View style={styles.modalBtnRow}>
              <Pressable
                onPress={() => void handleCopy()}
                accessibilityRole="button"
                style={[
                  styles.modalBtn,
                  {
                    backgroundColor: palette.primarySoft,
                    borderColor: palette.primarySoftStrong,
                    borderWidth: 1,
                  },
                ]}
              >
                <Ionicons name="copy-outline" size={15} color={palette.primary} />
                <Text style={[styles.modalBtnText, { color: palette.primary }]}>
                  {t.backup.copyBtn}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => void handleShareOrDownload()}
                accessibilityRole="button"
                style={[styles.modalBtn, { backgroundColor: palette.primary }]}
              >
                <Ionicons name="share-outline" size={15} color="#FFFFFF" />
                <Text style={[styles.modalBtnText, { color: '#FFFFFF' }]}>
                  {t.backup.shareBtn}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* IMPORT / RESTORE MODAL */}
      <Modal
        visible={importOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setImportOpen(false)}
      >
        <View style={styles.backdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: palette.text }]}>
                {t.backup.importModalTitle}
              </Text>
              <Pressable
                onPress={() => setImportOpen(false)}
                accessibilityRole="button"
                accessibilityLabel={t.modals.close}
                style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
              >
                <Ionicons name="close" size={18} color={palette.text} />
              </Pressable>
            </View>

            <TextInput
              value={importInput}
              onChangeText={(val) => {
                setImportInput(val);
                if (importFeedback) setImportFeedback(null);
              }}
              multiline
              textAlignVertical="top"
              placeholder={t.backup.importPlaceholder}
              placeholderTextColor={palette.textMuted}
              style={[
                styles.importInput,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                  color: palette.text,
                },
              ]}
            />

            {importFeedback ? (
              <Text
                style={[
                  styles.feedbackText,
                  {
                    color:
                      importFeedback.kind === 'ok'
                        ? palette.success
                        : palette.danger,
                  },
                ]}
              >
                {importFeedback.text}
              </Text>
            ) : null}

            <View style={styles.modalBtnRow}>
              <Pressable
                onPress={() => setImportOpen(false)}
                accessibilityRole="button"
                style={[styles.modalBtn, { backgroundColor: palette.surfaceMuted }]}
              >
                <Text style={[styles.modalBtnText, { color: palette.text }]}>
                  {t.modals.close}
                </Text>
              </Pressable>
              <Pressable
                onPress={handleRestore}
                accessibilityRole="button"
                style={[styles.modalBtn, { backgroundColor: palette.primary }]}
              >
                <Ionicons name="checkmark-outline" size={16} color="#FFFFFF" />
                <Text style={[styles.modalBtnText, { color: '#FFFFFF' }]}>
                  {t.backup.restoreBtn}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  eyebrow: {
    fontFamily: FONTS.monoBold,
    fontSize: 10,
    letterSpacing: 0.7,
  },
  desc: {
    fontFamily: FONTS.regular,
    fontSize: 12.5,
    lineHeight: 18,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 42,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 10,
  },
  actionBtnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12.5,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 22, 20, 0.54)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  modalCard: {
    width: '100%',
    maxWidth: 440,
    borderRadius: RADII.xl,
    borderWidth: 1,
    padding: 18,
    gap: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontFamily: FONTS.display,
    fontSize: 16.5,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  jsonBox: {
    maxHeight: 200,
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 10,
  },
  jsonText: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    lineHeight: 15,
  },
  importInput: {
    height: 140,
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 10,
    fontFamily: FONTS.mono,
    fontSize: 11,
  },
  feedbackText: {
    fontFamily: FONTS.semibold,
    fontSize: 12,
    lineHeight: 17,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modalBtn: {
    flex: 1,
    height: 42,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  modalBtnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 13,
  },
});
