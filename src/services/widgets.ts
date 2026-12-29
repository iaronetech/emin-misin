import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import type { WidgetSnapshotPayload } from '../types/models';

export interface WidgetSyncResult {
  nativeSupported: boolean;
  synced: boolean;
  syncedAt: string | null;
}

/**
 * Checks whether the native ExpoWidgets extension bridge is compiled into the current runtime.
 * Returns false on Web and Expo Go, and true on iOS/Android Development & Production builds.
 */
export function isNativeWidgetRuntimeAvailable(): boolean {
  if (Platform.OS === 'web') return false;
  try {
    return requireOptionalNativeModule('ExpoWidgets') != null;
  } catch {
    return false;
  }
}

/**
 * Pushes the latest departure confirmation snapshot to iOS Lock Screen / Home Screen
 * WidgetKit and Android Home Screen widgets whenever native widget support is present.
 */
export function pushWidgetSnapshot(
  snapshot: WidgetSnapshotPayload
): WidgetSyncResult {
  // NSUserDefaults (iOS) rejects null values, which throws a native exception.
  const payload = Object.fromEntries(
    Object.entries(snapshot).filter(([, v]) => v !== null && v !== undefined)
  ) as WidgetSnapshotPayload;

  if (!isNativeWidgetRuntimeAvailable()) {
    return { nativeSupported: false, synced: false, syncedAt: null };
  }

  try {
    if (Platform.OS === 'ios') {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const mod = require('../../widgets/DepartureStatusWidget.ios');
      mod.departureStatusIosWidget.updateSnapshot(payload);
      return { nativeSupported: true, synced: true, syncedAt: new Date().toISOString() };
    }

    if (Platform.OS === 'android') {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const mod = require('../../widgets/DepartureStatusWidget.android');
      mod.departureStatusAndroidWidget.updateSnapshot(payload);
      return { nativeSupported: true, synced: true, syncedAt: new Date().toISOString() };
    }
  } catch {
    return { nativeSupported: true, synced: false, syncedAt: null };
  }

  return { nativeSupported: false, synced: false, syncedAt: null };
}
