import React, { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { parseAppBackup } from '../domain/backupLogic';
import { createInitialState } from '../domain/defaults';
import { dataCopy } from '../i18n/dataCopy';
import { getRestorePoint } from '../services/storage';
import { useAppCore } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';

export function BackupRestoreSection() {
  const { palette, t, state, exportBackupJson, importBackupJson } = useAppCore();
  const copy = dataCopy[state.preferences.language];

  const [exportOpen, setExportOpen] = useState(false);
  const [exportedText, setExportedText] = useState('');
  const [includePrivate, setIncludePrivate] = useState(false);
  const [exportNotice, setExportNotice] = useState('');
  const [preview, setPreview] = useState<{ message: string; local: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [canUndo, setCanUndo] = useState(false);

  const [importOpen, setImportOpen] = useState(false);
  const [importInput, setImportInput] = useState('');
  const [importFeedback, setImportFeedback] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);

  const setExport = (include: boolean) => {
    setIncludePrivate(include);
    setExportedText(exportBackupJson(include));
    setExportNotice('');
  };

  const openExport = () => {
    setExport(false);
    setExportOpen(true);
  };

  const closeExport = () => {
    setExportOpen(false);
    setExportedText('');
    setIncludePrivate(false);
  };

  const handleCopy = async () => {
    try {
      const copied = await Clipboard.setStringAsync(exportedText);
      setExportNotice(copied ? t.backup.copiedMsg : copy.failed);
    } catch {
      setExportNotice(copy.failed);
    }
  };

  const handleShareOrDownload = async () => {
    setExportNotice('');
    try {
      if (Platform.OS === 'web') {
        const blob = new Blob([exportedText], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `emin-misin-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setExportNotice(copy.download);
      } else {
        await Share.share({ message: exportedText, title: t.backup.exportModalTitle });
      }
    } catch {
      setExportNotice(copy.failed);
    }
  };

  const closeImport = () => {
    if (busy) return;
    setPreview(null);
    setImportInput('');
    setImportOpen(false);
  };

  const prepareRestore = async (local: boolean) => {
    setBusy(true);
    setImportFeedback(null);
    try {
      const raw = local ? await getRestorePoint() : importInput;
      const res = parseAppBackup(raw ?? '', createInitialState(state.preferences.language));
      if (!res.ok || !res.summary) {
        const text =
          res.errorCode === 'empty' ? t.backup.errorEmpty :
            res.errorCode === 'invalid-json' ? t.backup.errorInvalidJson : t.backup.errorInvalidSchema;
        setImportFeedback({ kind: 'err', text });
        return;
      }
      setPreview({
        local,
        message: copy.replace(res.summary.scenariosCount, res.summary.sessionsCount),
      });
    } catch {
      setImportFeedback({ kind: 'err', text: copy.failed });
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    if (!preview || busy) return;
    setBusy(true);
    const res = await importBackupJson(preview.local ? null : importInput);
    setBusy(false);
    setPreview(null);
    if (!res.ok || !res.summary) {
      setImportFeedback({ kind: 'err', text: copy.failed });
      return;
    }
    setImportFeedback({
      kind: 'ok',
      text: t.backup.restoreSuccess(res.summary.scenariosCount, res.summary.sessionsCount),
    });
    setCanUndo(true);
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
            <Ionicons name="download-outline" size={16} color={palette.textOnPrimary} />
            <Text style={[styles.actionBtnText, { color: palette.textOnPrimary }]}>
              {t.backup.exportBtn}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setImportFeedback(null);
              setCanUndo(false);
              void getRestorePoint().then((old) => setCanUndo(Boolean(old))).catch(() => setCanUndo(false));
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
        onRequestClose={closeExport}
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
                onPress={closeExport}
                accessibilityRole="button"
                accessibilityLabel={t.modals.close}
                style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
              >
                <Ionicons name="close" size={18} color={palette.text} />
              </Pressable>
            </View>

            <Text style={[styles.desc, { color: palette.text }]}>{copy.exportNote}</Text>
            <View style={styles.privacyRow}>
              <Text style={[styles.desc, { flex: 1, color: palette.text }]}>{copy.sensitive}</Text>
              <Switch accessibilityLabel={copy.sensitive} value={includePrivate} onValueChange={setExport} />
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

            {exportNotice ? (
              <Text accessibilityLiveRegion="polite" style={[styles.feedbackText, { color: exportNotice === copy.failed ? palette.danger : palette.success }]}>
                {exportNotice}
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
                <Ionicons name="share-outline" size={15} color={palette.textOnPrimary} />
                <Text style={[styles.modalBtnText, { color: palette.textOnPrimary }]}>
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
        onRequestClose={closeImport}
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
                onPress={closeImport}
                accessibilityRole="button"
                accessibilityLabel={t.modals.close}
                style={[styles.closeBtn, { backgroundColor: palette.surfaceMuted }]}
              >
                <Ionicons name="close" size={18} color={palette.text} />
              </Pressable>
            </View>

            {preview ? (
              <Text style={[styles.desc, { color: palette.text }]}>{preview.message}</Text>
            ) : (
              <TextInput
                editable={!busy}
                autoCorrect={false}
                autoCapitalize="none"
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
            )}
            {canUndo && !preview && (
              <Pressable disabled={busy} onPress={() => void prepareRestore(true)} accessibilityRole="button"
                style={{ minHeight: 44, justifyContent: 'center' }}>
                <Text style={{ color: palette.primary }}>{copy.undo}</Text>
              </Pressable>
            )}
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
                onPress={closeImport}
                accessibilityRole="button"
                style={[styles.modalBtn, { backgroundColor: palette.surfaceMuted }]}
              >
                <Text style={[styles.modalBtnText, { color: palette.text }]}>
                  {t.modals.close}
                </Text>
              </Pressable>
              <Pressable
                disabled={busy}
                onPress={() => void (preview ? handleRestore() : prepareRestore(false))}
                accessibilityRole="button"
                style={[styles.modalBtn, { backgroundColor: palette.primary }]}
              >
                <Ionicons name="checkmark-outline" size={16} color={palette.textOnPrimary} />
                <Text style={[styles.modalBtnText, { color: palette.textOnPrimary }]}>
                  {preview ? t.backup.restoreBtn : copy.preview}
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
    minHeight: 44,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: 10,
  },
  actionBtnText: {
    flexShrink: 1,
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
    maxHeight: '95%',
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
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
    minHeight: 44,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  modalBtnText: {
    flexShrink: 1,
    fontFamily: FONTS.displaySemi,
    fontSize: 13,
  },
});
