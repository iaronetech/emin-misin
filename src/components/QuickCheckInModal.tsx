import React, { useEffect, useMemo, useState } from 'react';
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
import { useApp } from '../store/AppContext';
import { cardShadow, FONTS, RADII } from '../theme/tokens';

interface QuickCheckInModalProps {
  visible: boolean;
  itemId: string | null;
  onClose: () => void;
}

export function QuickCheckInModal({
  visible,
  itemId,
  onClose,
}: QuickCheckInModalProps) {
  const { palette, state, saveQuickContact, markItemChecked } = useApp();
  const lang = state.preferences.language;
  const en = lang === 'en';

  const [contactName, setContactName] = useState(state.quickContact?.name ?? '');
  const [contactPhone, setContactPhone] = useState(state.quickContact?.phone ?? '');
  const [selectedTplId, setSelectedTplId] = useState('left-safe');
  const [messageText, setMessageText] = useState('');

  const templates = useMemo(
    () => getQuickMessageTemplates(lang, contactName),
    [lang, contactName]
  );

  useEffect(() => {
    if (!visible) return;
    setContactName(state.quickContact?.name ?? '');
    setContactPhone(state.quickContact?.phone ?? '');
    const initialTemplates = getQuickMessageTemplates(
      lang,
      state.quickContact?.name ?? ''
    );
    setSelectedTplId(initialTemplates[0].id);
    setMessageText(initialTemplates[0].text);
  }, [visible, state.quickContact?.name, state.quickContact?.phone, lang]);

  const handleSelectTemplate = (tplId: string) => {
    setSelectedTplId(tplId);
    const found = templates.find((t) => t.id === tplId);
    if (found) setMessageText(found.text);
  };

  const persistContactAndCheck = () => {
    saveQuickContact({ name: contactName.trim(), phone: contactPhone.trim() });
    if (itemId) markItemChecked(itemId);
  };

  const handleSendWhatsApp = async () => {
    const body = messageText.trim();
    if (!body) return;
    persistContactAndCheck();
    const url = buildWhatsAppUrl(contactPhone, body);
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } else {
      try {
        await Linking.openURL(url);
      } catch {
        // Ignore if WhatsApp is not installed
      }
    }
    onClose();
  };

  const handleSendSms = async () => {
    const body = messageText.trim();
    if (!body) return;
    persistContactAndCheck();
    const platform: 'ios' | 'android' | 'web' =
      Platform.OS === 'ios'
        ? 'ios'
        : Platform.OS === 'android'
          ? 'android'
          : 'web';
    const url = buildSmsUrl(contactPhone, body, platform);
    try {
      await Linking.openURL(url);
    } catch {
      // Safe fallback
    }
    onClose();
  };

  const handleShare = async () => {
    const body = messageText.trim();
    if (!body) return;
    persistContactAndCheck();
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(body);
      } else {
        await Share.share({ message: body });
      }
    } catch {
      // User dismissed share sheet
    }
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
                {en ? 'ONE-TAP CHECK-IN MESSAGE' : 'TEK TIK "ÇIKTIM / VARDIM" MESAJI'}
              </Text>
              <Text style={[styles.title, { color: palette.text }]}>
                {en ? 'Let them know you’re safe 💬' : 'Sevdiklerine haber ver 💬'}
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
            {/* Saved local favorite contact */}
            <View style={styles.inputRow}>
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={[styles.sectionLabel, { color: palette.textMuted }]}>
                  {en ? 'PERSON (OPTIONAL)' : 'KİŞİ (İSTEĞE BAĞLI)'}
                </Text>
                <TextInput
                  value={contactName}
                  onChangeText={setContactName}
                  placeholder={en ? 'Mom, Partner...' : 'Anne, Eş, Kanka...'}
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
                  {en ? 'PHONE (OPTIONAL)' : 'TELEFON (İSTEĞE BAĞLI)'}
                </Text>
                <TextInput
                  value={contactPhone}
                  onChangeText={setContactPhone}
                  placeholder="05XX XXX XX XX"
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
                {en ? 'QUICK TEMPLATES' : 'HAZIR MESAJLAR'}
              </Text>
              <View style={styles.chipsWrap}>
                {templates.map((tpl) => {
                  const active = selectedTplId === tpl.id;
                  return (
                    <Pressable
                      key={tpl.id}
                      onPress={() => handleSelectTemplate(tpl.id)}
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
                {en ? 'MESSAGE' : 'GÖNDERİLECEK MESAJ'}
              </Text>
              <TextInput
                value={messageText}
                onChangeText={setMessageText}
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
              onPress={() => void handleSendWhatsApp()}
              style={({ pressed }) => [
                styles.waBtn,
                { backgroundColor: '#16A34A', opacity: pressed ? 0.9 : 1 },
              ]}
            >
              <Ionicons name="logo-whatsapp" size={17} color="#FFFFFF" />
              <Text style={styles.waBtnText}>WhatsApp</Text>
            </Pressable>

            <Pressable
              onPress={() => void handleSendSms()}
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
              onPress={() => void handleShare()}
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
                {Platform.OS === 'web'
                  ? en
                    ? 'Copy'
                    : 'Kopyala'
                  : en
                    ? 'Share'
                    : 'Paylaş'}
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
    height: 46,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  waBtnText: {
    color: '#FFFFFF',
    fontFamily: FONTS.display,
    fontSize: 13.5,
  },
  secBtn: {
    flex: 1,
    height: 46,
    borderRadius: RADII.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  secBtnText: {
    fontFamily: FONTS.displaySemi,
    fontSize: 12.5,
  },
});
