import type { Language, SavedLocationProof } from '../types/models';
import { getExtraLocaleCopy } from '../i18n/extraLocaleCopy.ts';

export const PARKING_ITEM_ID = 'opt-car-parked-location';

export function isLocationCaptureItem(item: {
  id: string;
  capturesLocation?: boolean;
}): boolean {
  return Boolean(item.capturesLocation || item.id === PARKING_ITEM_ID);
}

/**
 * Formats a saved parking location into a concise human-readable label.
 */
export function formatLocationSummary(loc: SavedLocationProof): string {
  if (loc.label && loc.label.trim().length > 0) {
    return loc.label.trim();
  }
  return `${loc.latitude.toFixed(5)}, ${loc.longitude.toFixed(5)}`;
}

/**
 * Builds a universal maps link for opening a saved parking spot on iOS, Android, or Web.
 */
export function buildParkingMapUrl(
  loc: Pick<SavedLocationProof, 'latitude' | 'longitude' | 'label'>,
  platform: 'ios' | 'android' | 'web' = 'web',
  lang: Language = 'tr'
): string {
  const lat = loc.latitude.toFixed(6);
  const lng = loc.longitude.toFixed(6);
  const queryLabel = encodeURIComponent(
    loc.label?.trim() || getExtraLocaleCopy(lang).parkedCarLabel
  );

  if (platform === 'ios') {
    return `https://maps.apple.com/?ll=${lat},${lng}&q=${queryLabel}`;
  }
  if (platform === 'android') {
    return `geo:${lat},${lng}?q=${lat},${lng}(${queryLabel})`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
