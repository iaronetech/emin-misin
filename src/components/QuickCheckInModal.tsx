import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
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
import {
  buildSmsUrl,
  buildWhatsAppUrl,
  getQuickMessageTemplates,
} from '../domain/smartFeaturesLogic';
import { checklistCopy } from '../i18n/checklistCopy';
import { getExtraLocaleCopy } from '../i18n/extraLocaleCopy';
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';

interface QuickCheckInModalProps {
  itemId: string;
  onClose: () => void;
}

export function QuickCheckInModal({
  itemId,
  onClose,
}: QuickCheckInModalProps) {
  const { palette, t, state, saveQuickContact, markItemChecked } = useApp();
  const lang = state.preferences.language;
  const copy = getExtraLocaleCopy(lang).quickCheckInModal;

  const [contactName, setContactName] = useState(state.quickContact?.name ?? '');
  const [contactPhone, setContactPhone] = useState(state.quickContact?.phone ?? '');
  const [selectedTplId, setSelectedTplId] = useState('left-safe');
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState<'confirm' | 'copied' | 'failed' | null>(null);
  const labels = checklistCopy[lang];
  const calm = state.preferences.notificationTone === 'calm';
  const templates = getQuickMessageTemplates(lang, contactName).filter(
    (tpl) => !calm || tpl.id !== 'checked-home'
  );
  const selected = templates.find((tpl) => tpl.id === selectedTplId) ?? templates[0];
  const greeting = contactName.trim() ? contactName.trim() + ', ' : '';
  const messageText = draft ?? (selected.id === 'left-safe' ? greeting + labels.leaving : selected.text);
  const body = messageText.trim();

  // Opening a composer or copying text does not establish delivery.
  const prepareMessage = async (method: 'whatsapp' | 'sms' | 'share') => {
    if (!body) return;
    setStatus(null);
    try {
      if (method === 'share' && Platform.OS === 'web') {
        await navigator.clipboard.writeText(body);
        setStatus('copied');
        return;
      }
      if (method === 'share') {
        const result = await Share.share({ message: body });
        if (result.action === Share.dismissedAction) return;
      } else if (method === 'whatsapp') {
        const url = buildWhatsAppUrl(contactPhone, body, lang);
        if (Platform.OS === 'web') window.open(url, '_blank', 'noopener,noreferrer');
        else await Linking.openURL(url);
      } else {
        const platform = Platform.OS === 'ios' || Platform.OS === 'android' ? Platform.OS : 'web';
        await Linking.openURL(buildSmsUrl(contactPhone, body, platform));
      }
      setStatus('confirm');
    } catch {
      setStatus('failed');
    }
  };

  const confirmSent = () => {
    saveQuickContact({ name: contactName.trim(), phone: contactPhone.trim() });
    markItemChecked(itemId);
    onClose();
  };

  return (
    <Modal
      visible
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
                {copy.eyebrow}
              </Text>
              <Text style={[styles.title, { color: palette.text }]}>
                {copy.title}
              </Text>
            </View>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel={t.modals.close}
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
            {/* Saved local favorite contact */}
            <View style={styles.inputRow}>
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {copy.personLabel}
                </Text>
                <TextInput
                  value={contactName}
                  onChangeText={(value) => { setContactName(value); setStatus(null); }}
                  placeholder={copy.personPlaceholder}
                  placeholderTextColor={palette.textMuted}
                  maxLength={28}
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
              <View style={{ flex: 1.25, gap: 5 }}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {copy.phoneLabel}
                </Text>
                <TextInput
                  value={contactPhone}
                  onChangeText={(value) => { setContactPhone(value); setStatus(null); }}
                  placeholder={copy.phonePlaceholder}
                  placeholderTextColor={palette.textMuted}
                  keyboardType="phone-pad"
                  maxLength={20}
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

            {/* Quick templates */}
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                {copy.templatesLabel}
              </Text>
              <View style={styles.chipsWrap}>
                {templates.map((tpl) => {
                  const active = selectedTplId === tpl.id;
                  return (
                    <Pressable
                      key={tpl.id}
                      onPress={() => {
                        setSelectedTplId(tpl.id);
                        setDraft(null);
                        setStatus(null);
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
                        {tpl.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Editable message preview */}
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                {copy.messageLabel}
              </Text>
              <TextInput
                value={messageText}
                onChangeText={(value) => { setDraft(value); setStatus(null); }}
                multiline
                numberOfLines={3}
                style={[
                  styles.textArea,
                  {
                    backgroundColor: palette.backgroundSoft,
                    borderColor: palette.border,
                    color: palette.text,
                  },
                ]}
              />
            </View>
          </ScrollView>

          <View style={styles.actionsRow}>
            <Pressable
              disabled={!body}
              accessibilityRole="button"
              onPress={() => void prepareMessage('whatsapp')}
              style={({ pressed }) => [
                styles.waBtn,
                { backgroundColor: '#128240', opacity: pressed ? 0.9 : 1 },
              ]}
            >
              <Ionicons name="logo-whatsapp" size={17} color="#FFFFFF" />
              <Text style={styles.waBtnText}>WhatsApp</Text>
            </Pressable>

            <Pressable
              disabled={!body}
              accessibilityRole="button"
              onPress={() => void prepareMessage('sms')}
              style={({ pressed }) => [
                styles.secBtn,
                {
                  backgroundColor: palette.primarySoft,
                  borderColor: palette.primarySoftStrong,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Ionicons
                name="chatbubble-outline"
                size={15}
                color={palette.primary}
              />
              <Text style={[styles.secBtnText, { color: palette.primary }]}>SMS</Text>
            </Pressable>

            <Pressable
              disabled={!body}
              accessibilityRole="button"
              onPress={() => void prepareMessage('share')}
              style={({ pressed }) => [
                styles.secBtn,
                {
                  backgroundColor: palette.backgroundSoft,
                  borderColor: palette.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Ionicons
                name={Platform.OS === 'web' ? 'copy-outline' : 'share-outline'}
                size={15}
                color={palette.textSecondary}
              />
              <Text style={[styles.secBtnText, { color: palette.textSecondary }]}>
                {Platform.OS === 'web' ? copy.copyBtn : copy.shareBtn}
              </Text>
            </Pressable>
          </View>

          {status && (
            <Text accessibilityLiveRegion="polite" style={{ color: status === 'failed' ? palette.danger : palette.text }}>
              {labels[status]}
            </Text>
          )}
          {status && status !== 'failed' && (
            <View style={styles.actionsRow}>
              <Pressable
                accessibilityRole="button"
                onPress={onClose}
                style={[styles.secBtn, { borderColor: palette.borderStrong }]}
              >
                <Text style={[styles.secBtnText, { color: palette.text }]}>{t.modals.cancel}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={confirmSent}
                style={[styles.waBtn, { backgroundColor: palette.primary }]}
              >
                <Text style={[styles.waBtnText, { color: palette.textOnPrimary }]}>{labels.sent}</Text>
              </Pressable>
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
    gap: 12,
    paddingBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 9,
  },
  section: {
    gap: 7,
  },
  sectionLabel: {
    fontFamily: FONTS.monoBold,
    fontSize: 9.5,
    letterSpacing: 0.7,
  },
  input: {
    height: 42,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 11,
    fontFamily: FONTS.medium,
    fontSize: 13,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADII.md,
    borderWidth: 1.5,
  },
  chipText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12,
  },
  textArea: {
    minHeight: 74,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: FONTS.regular,
    fontSize: 13,
    textAlignVertical: 'top',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    flexShrink: 0,
  },
  waBtn: {
    flex: 1.35,
    minHeight: 46,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  waBtnText: {
    flexShrink: 1,
    textAlign: 'center',
    color: '#FFFFFF',
    fontFamily: FONTS.display,
    fontSize: 13.5,
  },
  secBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  secBtnText: {
    flexShrink: 1,
    textAlign: 'center',
    fontFamily: FONTS.displaySemi,
    fontSize: 12.5,
  },
});
