import { Platform } from 'react-native';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import {
  applyGeofenceEvents,
  buildGeofenceNotificationCopy,
  decideHomeExit,
} from '../domain/logic';
import { sendImmediateLocalNotification } from './notifications';
import { loadAppState, peekGeofenceEvents, recordGeofenceEvent } from './storage';

export const HOME_GEOFENCE_TASK = 'EMIN_MISIN_HOME_GEOFENCE_TASK';

interface GeofenceTaskData {
  eventType: Location.GeofencingEventType;
  region: Location.LocationRegion;
}

async function handleTransition({ eventType, region }: GeofenceTaskData, now: Date) {
  // Read the queue first. If the app acknowledges a transition between reads,
  // the corresponding state write is already durable.
  const pending = await peekGeofenceEvents();
  const { state } = await loadAppState();
  if (!state.homeLocation.enabled) return;
  const current = applyGeofenceEvents(state, pending);
  const { radarGeneration, lastEvent } = current.homeLocation;
  const regionId = Platform.OS === 'android' ? region.identifier : undefined;
  if (Platform.OS === 'android') {
    const active = await TaskManager.getTaskOptionsAsync<{ regions: Location.LocationRegion[] } | null>(
      HOME_GEOFENCE_TASK
    );
    if (!regionId || active?.regions[0]?.identifier !== regionId) return;
    // Android reports ENTER on registration, including after a radius change.
    // Only an EXIT from this same registration makes ENTER a real return.
    const outside = lastEvent?.type === 'exit' && (lastEvent.regionId ?? 'home-zone') === regionId;
    if (eventType === Location.GeofencingEventType.Enter && !outside) return;
  }

  const transition = { at: now.toISOString(), radarGeneration, regionId };
  if (eventType === Location.GeofencingEventType.Enter) {
    await recordGeofenceEvent({ ...transition, type: 'enter', outcome: 'reset' });
  } else if (eventType === Location.GeofencingEventType.Exit) {
    const decision = decideHomeExit(current, now);
    const copy = buildGeofenceNotificationCopy(
      decision,
      state.preferences.language,
      state.preferences.notificationTone
    );
    await recordGeofenceEvent({
      ...transition, type: 'exit', outcome: decision.kind === 'reassure' ? 'reassured' : 'reminded',
    });
    await sendImmediateLocalNotification(copy.title, copy.body, state.preferences.notificationSound, false);
  }
}

if (Platform.OS !== 'web' && !TaskManager.isTaskDefined(HOME_GEOFENCE_TASK)) {
  // Serialize callbacks so a quick return sees even a still-pending departure.
  let transitions = Promise.resolve();
  TaskManager.defineTask<GeofenceTaskData>(HOME_GEOFENCE_TASK, async ({ data, error }) => {
    if (error || !data) return;
    const now = new Date();
    const task = transitions.then(() => handleTransition(data, now));
    transitions = task.catch(() => undefined);
    await task;
  });
}

export async function captureCurrentHomeCoordinates(): Promise<{
  ok: boolean;
  latitude?: number;
  longitude?: number;
  denied?: boolean;
}> {
  if (Platform.OS === 'web') {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) =>
            resolve({
              ok: true,
              latitude: Number(pos.coords.latitude.toFixed(5)),
              longitude: Number(pos.coords.longitude.toFixed(5)),
            }),
          (err) => resolve({ ok: false, denied: err.code === err.PERMISSION_DENIED }),
          { timeout: 4000 }
        );
      });
    }
    return { ok: false, denied: false };
  }

  try {
    const fg = await Location.requestForegroundPermissionsAsync();
    if (!fg.granted) {
      return { ok: false, denied: true };
    }

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    return {
      ok: true,
      latitude: Number(pos.coords.latitude.toFixed(5)),
      longitude: Number(pos.coords.longitude.toFixed(5)),
    };
  } catch {
    return { ok: false, denied: false };
  }
}

export async function startHomeGeofencing(
  latitude: number,
  longitude: number,
  radiusMeters: number,
  permissions: 'check' | 'request' = 'check'
): Promise<{ started: boolean; backgroundGranted: boolean }> {
  if (Platform.OS === 'web') {
    return { started: false, backgroundGranted: false };
  }

  try {
    // Radius changes and recovery after a failed restore must never prompt.
    const fg = permissions === 'request'
      ? await Location.requestForegroundPermissionsAsync()
      : await Location.getForegroundPermissionsAsync();
    if (!fg.granted) return { started: false, backgroundGranted: false };

    const bg = permissions === 'request'
      ? await Location.requestBackgroundPermissionsAsync()
      : await Location.getBackgroundPermissionsAsync();
    if (!bg.granted) {
      return { started: false, backgroundGranted: false };
    }

    await Location.startGeofencingAsync(HOME_GEOFENCE_TASK, [
      {
        identifier: Platform.OS === 'android'
          ? `home-zone-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
          : 'home-zone',
        latitude,
        longitude,
        radius: radiusMeters,
        notifyOnEnter: true,
        notifyOnExit: true,
      },
    ]);
    return { started: true, backgroundGranted: true };
  } catch {
    // In Expo Go background geofencing may throw; app gracefully supports simulation
    return { started: false, backgroundGranted: false };
  }
}

export async function stopHomeGeofencing(): Promise<boolean> {
  if (Platform.OS === 'web') return true;
  try {
    // Android 10+ rejects even hasStartedGeofencingAsync without background
    // location. Restoring a backup must also work on an installation without it.
    if (!await TaskManager.isTaskRegisteredAsync(HOME_GEOFENCE_TASK)) return true;
    if (Platform.OS === 'android' && !(await Location.getBackgroundPermissionsAsync()).granted) {
      await TaskManager.unregisterTaskAsync(HOME_GEOFENCE_TASK);
    } else {
      await Location.stopGeofencingAsync(HOME_GEOFENCE_TASK);
    }
    return true;
  } catch {
    return false;
  }
}

/** Whether the OS is really monitoring the home zone right now. */
export async function isHomeGeofencingActive(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    const bg = await Location.getBackgroundPermissionsAsync();
    return bg.granted && (await Location.hasStartedGeofencingAsync(HOME_GEOFENCE_TASK));
  } catch {
    return false;
  }
}
