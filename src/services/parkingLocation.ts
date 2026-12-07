import { Linking, Platform } from 'react-native';
import * as Location from 'expo-location';
import {
  buildParkingMapUrl,
  formatLocationSummary,
  isLocationCaptureItem,
  PARKING_ITEM_ID,
} from '../domain/parkingLocationLogic';
import type { Language, SavedLocationProof } from '../types/models';

export {
  buildParkingMapUrl,
  formatLocationSummary,
  isLocationCaptureItem,
  PARKING_ITEM_ID,
};

/**
 * Opens the saved parking coordinates in the device's Maps app or a new browser tab.
 */
export async function openLocationInMaps(
  loc: SavedLocationProof,
  lang: Language = 'tr'
): Promise<void> {
  const platform: 'ios' | 'android' | 'web' =
    Platform.OS === 'ios'
      ? 'ios'
      : Platform.OS === 'android'
        ? 'android'
        : 'web';
  const url = buildParkingMapUrl(loc, platform, lang);

  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  try {
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
      return;
    }
  } catch {
    // Fall through to universal Google Maps HTTPS link
  }

  const fallbackUrl = buildParkingMapUrl(loc, 'web', lang);
  try {
    await Linking.openURL(fallbackUrl);
  } catch {
    // Ignore if no browser/maps handler is available
  }
}

export interface CaptureLocationResult {
  ok: boolean;
  location?: SavedLocationProof;
  denied?: boolean;
}

/**
 * Captures the user's current GPS position (with optional reverse-geocoded street/district on native)
 * whenever they check off the "Did you remember where you parked?" item.
 */
export async function captureParkingLocation(): Promise<CaptureLocationResult> {
  const nowIso = new Date().toISOString();

  if (Platform.OS === 'web') {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            resolve({
              ok: true,
              location: {
                latitude: Number(pos.coords.latitude.toFixed(6)),
                longitude: Number(pos.coords.longitude.toFixed(6)),
                capturedAt: nowIso,
                accuracyMeters: Number.isFinite(pos.coords.accuracy)
                  ? Math.round(pos.coords.accuracy)
                  : undefined,
              },
            });
          },
          (err) => {
            resolve({
              ok: false,
              denied: err.code === err.PERMISSION_DENIED,
            });
          },
          { enableHighAccuracy: true, timeout: 6000, maximumAge: 15000 }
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
      accuracy: Location.Accuracy.High,
    });

    const latitude = Number(pos.coords.latitude.toFixed(6));
    const longitude = Number(pos.coords.longitude.toFixed(6));
    let label: string | undefined;

    try {
      const places = await Location.reverseGeocodeAsync({ latitude, longitude });
      const first = places[0];
      if (first) {
        const parts = [
          first.street || first.name,
          first.district || first.subregion || first.city,
        ].filter(Boolean);
        if (parts.length > 0) {
          label = parts.join(', ');
        }
      }
    } catch {
      // Offline or geocoder unavailable — coordinates still saved cleanly
    }

    return {
      ok: true,
      location: {
        latitude,
        longitude,
        label,
        capturedAt: nowIso,
        accuracyMeters:
          typeof pos.coords.accuracy === 'number'
            ? Math.round(pos.coords.accuracy)
            : undefined,
      },
    };
  } catch {
    return { ok: false, denied: false };
  }
}
