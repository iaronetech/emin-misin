import { Platform } from 'react-native';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import {
  buildGeofenceNotificationCopy,
  evaluateGeofenceExit,
  resetActiveDeparture,
} from '../domain/logic';
import { sendImmediateLocalNotification } from './notifications';
import { loadAppState, saveAppState } from './storage';

export const HOME_GEOFENCE_TASK = 'EMIN_MISIN_HOME_GEOFENCE_TASK';

interface GeofenceTaskData {
  eventType: Location.GeofencingEventType;
  region: Location.LocationRegion;
}

// Register background task once on native platforms
if (Platform.OS !== 'web' && !TaskManager.isTaskDefined(HOME_GEOFENCE_TASK)) {
  TaskManager.defineTask(HOME_GEOFENCE_TASK, async ({ data, error }) => {
    if (error || !data) return;
    const { eventType } = data as GeofenceTaskData;

    const state = await loadAppState();
    if (!state.homeLocation.enabled) return;

    const now = new Date();
    const nowIso = now.toISOString();

    if (eventType === Location.GeofencingEventType.Exit) {
      const decision = evaluateGeofenceExit(state.sessions, now);
      const copy = buildGeofenceNotificationCopy(
        decision,
        state.preferences.language,
        state.preferences.notificationTone
      );
      await sendImmediateLocalNotification(copy.title, copy.body);

      state.homeLocation.lastEvent = {
        type: 'exit',
        at: nowIso,
        outcome: decision.kind === 'reassure' ? 'reassured' : 'reminded',
      };
      await saveAppState(state);
    } else if (eventType === Location.GeofencingEventType.Enter) {
      // Returned home: reset completed departure summary cleanly while keeping full History
      if (state.active.completedSessionId) {
        state.active = resetActiveDeparture(state.active, state.active.scenarioId, now);
      }
      state.homeLocation.lastEvent = {
        type: 'enter',
        at: nowIso,
        outcome: 'reset',
      };
      await saveAppState(state);
    }
  });
}

export async function captureCurrentHomeCoordinates(): Promise<{
  ok: boolean;
  latitude?: number;
  longitude?: number;
  denied?: boolean;
}> {
  if (Platform.OS === 'web') {
    // Allow instant testing on web (Istanbul sample coordinates if browser geolocation denied/unavailable)
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) =>
            resolve({
              ok: true,
              latitude: Number(pos.coords.latitude.toFixed(5)),
              longitude: Number(pos.coords.longitude.toFixed(5)),
            }),
          () =>
            resolve({
              ok: true,
              latitude: 41.0082,
              longitude: 28.9784,
            }),
          { timeout: 4000 }
        );
      });
    }
    return { ok: true, latitude: 41.0082, longitude: 28.9784 };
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
  radiusMeters: number
): Promise<{ started: boolean; backgroundGranted: boolean }> {
  if (Platform.OS === 'web') {
    return { started: true, backgroundGranted: false };
  }

  try {
    const fg = await Location.requestForegroundPermissionsAsync();
    if (!fg.granted) return { started: false, backgroundGranted: false };

    const bg = await Location.requestBackgroundPermissionsAsync();
    if (!bg.granted) {
      return { started: false, backgroundGranted: false };
    }

    await Location.startGeofencingAsync(HOME_GEOFENCE_TASK, [
      {
        identifier: 'home-zone',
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

export async function stopHomeGeofencing(): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const started = await Location.hasStartedGeofencingAsync(HOME_GEOFENCE_TASK);
    if (started) {
      await Location.stopGeofencingAsync(HOME_GEOFENCE_TASK);
    }
  } catch {
    // Safe no-op
  }
}
