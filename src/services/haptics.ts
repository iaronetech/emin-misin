import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export function triggerCheckHaptic(checked: boolean): void {
  if (Platform.OS === 'web') return;
  try {
    if (checked) {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  } catch {
    // Safe no-op on unsupported devices
  }
}

export function triggerSuccessHaptic(): void {
  if (Platform.OS === 'web') return;
  try {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // Safe no-op
  }
}

export function triggerSelectionHaptic(): void {
  if (Platform.OS === 'web') return;
  try {
    void Haptics.selectionAsync();
  } catch {
    // Safe no-op
  }
}
