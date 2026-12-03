import React from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatTimeHHMM } from '../domain/logic';
import { useApp } from '../store/AppContext';
import { RADII } from '../theme/tokens';

interface PhotoViewerModalProps {
  visible: boolean;
  uri: string | null;
  caption?: string;
  timestampIso?: string;
  onClose: () => void;
  onRemove?: () => void;
}

export function PhotoViewerModal({
  visible,
  uri,
  caption,
  timestampIso,
  onClose,
  onRemove,
}: PhotoViewerModalProps) {
  const { palette, t } = useApp();

  if (!uri) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: palette.text }]} numberOfLines={1}>
                {caption || t.modals.photoProofTitle}
              </Text>
              {timestampIso ? (
                <Text style={[styles.time, { color: palette.textMuted }]}>
                  {formatTimeHHMM(timestampIso)}
                </Text>
              ) : null}
            </View>
            <Pressable
              onPress={onClose}
              style={[styles.iconBtn, { backgroundColor: palette.surfaceMuted }]}
            >
              <Ionicons name="close" size={20} color={palette.text} />
            </Pressable>
          </View>

          <Image source={{ uri }} style={styles.image} resizeMode="cover" />

          <View style={styles.actions}>
            {onRemove ? (
              <Pressable
                onPress={onRemove}
                style={[styles.actionBtn, { backgroundColor: palette.dangerSoft }]}
              >
                <Ionicons name="trash-outline" size={17} color={palette.danger} />
                <Text style={[styles.actionText, { color: palette.danger }]}>
                  {t.home.removePhoto}
                </Text>
              </Pressable>
            ) : null}
            <Pressable
              onPress={onClose}
              style={[
                styles.actionBtn,
                { backgroundColor: palette.primary, flex: 1 },
              ]}
            >
              <Text style={[styles.actionText, { color: palette.textOnPrimary }]}>
                {t.modals.close}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 18, 16, 0.78)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    borderRadius: RADII.xl,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  time: {
    fontSize: 12.5,
    marginTop: 2,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 320,
    borderRadius: RADII.lg,
    backgroundColor: '#122422',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: RADII.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
