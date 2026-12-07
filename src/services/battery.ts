import { Platform } from 'react-native';
import * as Battery from 'expo-battery';

export interface DeviceBatteryStatus {
  levelPercent: number | null;
  isCharging: boolean;
}

interface WebBatteryManager extends EventTarget {
  level: number;
  charging: boolean;
}

interface NavigatorWithBattery {
  getBattery?: () => Promise<WebBatteryManager>;
}

/**
 * Reads live device battery percentage (0..100) and charging status across
 * iOS, Android (expo-battery) and Web (Battery Status API where supported).
 */
export async function readDeviceBatteryStatus(): Promise<DeviceBatteryStatus> {
  if (Platform.OS === 'web') {
    try {
      const nav =
        typeof navigator !== 'undefined'
          ? (navigator as unknown as NavigatorWithBattery)
          : null;
      if (!nav?.getBattery) return { levelPercent: null, isCharging: false };
      const manager = await nav.getBattery();
      if (typeof manager.level !== 'number' || Number.isNaN(manager.level)) {
        return { levelPercent: null, isCharging: false };
      }
      return {
        levelPercent: Math.max(0, Math.min(100, Math.round(manager.level * 100))),
        isCharging: Boolean(manager.charging),
      };
    } catch {
      return { levelPercent: null, isCharging: false };
    }
  }

  try {
    const [level, state] = await Promise.all([
      Battery.getBatteryLevelAsync(),
      Battery.getBatteryStateAsync(),
    ]);
    if (typeof level !== 'number' || level < 0) {
      return { levelPercent: null, isCharging: false };
    }
    const isCharging =
      state === Battery.BatteryState.CHARGING || state === Battery.BatteryState.FULL;
    return {
      levelPercent: Math.max(0, Math.min(100, Math.round(level * 100))),
      isCharging,
    };
  } catch {
    return { levelPercent: null, isCharging: false };
  }
}

/**
 * Subscribes to live battery updates on both native and web. Returns a cleanup function.
 */
export function subscribeBatteryStatus(
  onChange: (status: DeviceBatteryStatus) => void
): () => void {
  let active = true;
  let latest: DeviceBatteryStatus = { levelPercent: null, isCharging: false };

  const emit = (next: DeviceBatteryStatus) => {
    if (!active) return;
    latest = next;
    onChange(next);
  };

  void readDeviceBatteryStatus().then(emit);

  if (Platform.OS === 'web') {
    let managerRef: WebBatteryManager | null = null;
    const handleUpdate = () => {
      if (!managerRef) return;
      emit({
        levelPercent: Math.max(
          0,
          Math.min(100, Math.round(managerRef.level * 100))
        ),
        isCharging: Boolean(managerRef.charging),
      });
    };

    try {
      const nav =
        typeof navigator !== 'undefined'
          ? (navigator as unknown as NavigatorWithBattery)
          : null;
      nav?.getBattery?.().then((m) => {
        if (!active) return;
        managerRef = m;
        handleUpdate();
        m.addEventListener('levelchange', handleUpdate);
        m.addEventListener('chargingchange', handleUpdate);
      });
    } catch {
      // Unsupported browser; fail silently
    }

    return () => {
      active = false;
      if (managerRef) {
        managerRef.removeEventListener('levelchange', handleUpdate);
        managerRef.removeEventListener('chargingchange', handleUpdate);
      }
    };
  }

  let levelSub: { remove: () => void } | null = null;
  let stateSub: { remove: () => void } | null = null;

  try {
    levelSub = Battery.addBatteryLevelListener(({ batteryLevel }) => {
      if (typeof batteryLevel === 'number' && batteryLevel >= 0) {
        emit({
          ...latest,
          levelPercent: Math.max(0, Math.min(100, Math.round(batteryLevel * 100))),
        });
      }
    });
    stateSub = Battery.addBatteryStateListener(({ batteryState }) => {
      const isCharging =
        batteryState === Battery.BatteryState.CHARGING ||
        batteryState === Battery.BatteryState.FULL;
      emit({ ...latest, isCharging });
    });
  } catch {
    // Graceful no-op on unsupported simulators
  }

  return () => {
    active = false;
    levelSub?.remove();
    stateSub?.remove();
  };
}
