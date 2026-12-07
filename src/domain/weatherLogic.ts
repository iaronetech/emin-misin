import type {
  ChecklistItem,
  Language,
  TemperatureUnit,
  WeatherForecastSnapshot,
  WeatherSuggestionKind,
} from '../types/models';
import {
  formatTemperature,
  formatTemperatureDelta,
  formatWindSpeed,
} from '../i18n/languages.ts';
import { getLocalePack } from '../i18n/localeRegistry.ts';

const RAIN_WEATHER_CODES = new Set([
  51, 53, 55, 56, 57, // Drizzle
  61, 63, 65, 66, 67, // Rain
  71, 73, 75, 77,     // Snow
  80, 81, 82, 85, 86, // Rain/Snow showers
  95, 96, 99,         // Thunderstorm
]);

export function isWeatherCacheFresh(
  snapshot: WeatherForecastSnapshot | null,
  now: Date = new Date(),
  maxAgeMinutes = 45
): boolean {
  if (!snapshot || snapshot.isSimulated) return false;
  // Istanbul-default (or older, unknown-location) data is refetched at every chance.
  if (snapshot.isFallbackLocation !== false) return false;
  const fetchedMs = new Date(snapshot.fetchedAt).getTime();
  if (Number.isNaN(fetchedMs)) return false;
  return now.getTime() - fetchedMs < maxAgeMinutes * 60 * 1000;
}

/** True when the forecast was fetched on the same local calendar day. */
export function isForecastForDay(
  snapshot: WeatherForecastSnapshot | null,
  day: Date = new Date()
): boolean {
  if (!snapshot) return false;
  return new Date(snapshot.fetchedAt).toDateString() === day.toDateString();
}

const SNOW_WEATHER_CODES = new Set([71, 73, 75, 77, 85, 86]);
const STORM_WEATHER_CODES = new Set([95, 96, 99]);

/**
 * Pure domain engine: inspects today's Open-Meteo forecast and derives
 * crisp, scannable departure checklist cards ("Unutma, senin için düşünür").
 */
export function deriveWeatherSuggestions(
  forecast: WeatherForecastSnapshot | null,
  dismissedIds: string[] = [],
  language: Language = 'tr',
  tempUnit: TemperatureUnit = 'C'
): ChecklistItem[] {
  if (!forecast) return [];

  const dyn = getLocalePack(language).dynamic;
  const enDyn = getLocalePack('en').dynamic;
  const suggestions: ChecklistItem[] = [];
  const rainLikely =
    forecast.precipProbabilityMax >= 40 ||
    RAIN_WEATHER_CODES.has(forecast.weatherCode);
  const stormLikely = STORM_WEATHER_CODES.has(forecast.weatherCode);
  const snowLikely = SNOW_WEATHER_CODES.has(forecast.weatherCode);

  if (rainLikely) {
    const pct = Math.round(forecast.precipProbabilityMax);
    const c = dyn.rainUmbrella(pct);
    const ce = enDyn.rainUmbrella(pct);
    suggestions.push({
      id: 'weather-rain-umbrella',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'umbrella-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'rain',
    });

    const cl = dyn.rainLaundry(pct);
    const cle = enDyn.rainLaundry(pct);
    suggestions.push({
      id: 'weather-rain-laundry',
      title: cl.title,
      titleEn: cle.title,
      subtitle: cl.subtitle,
      subtitleEn: cle.subtitle,
      pastLabel: cl.pastLabel,
      pastLabelEn: cle.pastLabel,
      icon: 'shirt-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'rain',
    });
  }

  if (stormLikely) {
    const c = dyn.stormPlugs();
    const ce = enDyn.stormPlugs();
    suggestions.push({
      id: 'weather-storm-plugs',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'flash-outline',
      isCritical: true,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'storm',
    });
  }

  const eveningTemp = Math.round(forecast.eveningMinC);
  const currentTemp = Math.round(forecast.currentTempC);
  const minTemp = Math.min(eveningTemp, currentTemp);
  const tempDrop = Math.round(forecast.todayMaxC - forecast.eveningMinC);
  const freezeLikely = minTemp <= 2 || snowLikely;

  if (freezeLikely) {
    const minStr = formatTemperature(minTemp, tempUnit);
    const c = dyn.freezeAlert(minStr, snowLikely);
    const ce = enDyn.freezeAlert(minStr, snowLikely);
    suggestions.push({
      id: 'weather-freeze-alert',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'snow-outline',
      isCritical: true,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'freeze',
    });
  }

  if (!freezeLikely && tempDrop >= 10 && eveningTemp <= 16) {
    const deltaStr = formatTemperatureDelta(tempDrop, tempUnit);
    const maxStr = formatTemperature(forecast.todayMaxC, tempUnit);
    const minStr = formatTemperature(eveningTemp, tempUnit);
    const c = dyn.tempSwing(deltaStr, maxStr, minStr);
    const ce = enDyn.tempSwing(deltaStr, maxStr, minStr);
    suggestions.push({
      id: 'weather-temp-swing',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'thermometer-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'temp-swing',
    });
  }

  const coldEvening =
    eveningTemp <= 12 || (tempDrop >= 7 && eveningTemp <= 16);

  if (coldEvening) {
    const minStr = formatTemperature(eveningTemp, tempUnit);
    const c = dyn.coldJacket(minStr);
    const ce = enDyn.coldJacket(minStr);
    suggestions.push({
      id: 'weather-cold-jacket',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'thermometer-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'cold-evening',
    });
  }

  if (forecast.windSpeedMaxKmh >= 35) {
    const windStr = formatWindSpeed(forecast.windSpeedMaxKmh, tempUnit, language);
    const windStrEn = formatWindSpeed(forecast.windSpeedMaxKmh, tempUnit, 'en');
    const c = dyn.strongWind(windStr);
    const ce = enDyn.strongWind(windStrEn);
    suggestions.push({
      id: 'weather-strong-wind',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'cloudy-outline',
      isCritical: true,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'wind',
    });
  }

  if (forecast.todayMaxC >= 28 || forecast.uvIndexMax >= 7) {
    const maxStr = formatTemperature(forecast.todayMaxC, tempUnit);
    const c = dyn.strongSun(maxStr);
    const ce = enDyn.strongSun(maxStr);
    suggestions.push({
      id: 'weather-strong-sun',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'sunny-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'sun',
    });
  }

  if (forecast.todayMaxC >= 30 || forecast.uvIndexMax >= 7) {
    const maxStr = formatTemperature(forecast.todayMaxC, tempUnit);
    const uv = Math.round(forecast.uvIndexMax);
    const c = dyn.heatCar(maxStr, uv);
    const ce = enDyn.heatCar(maxStr, uv);
    suggestions.push({
      id: 'weather-heat-car',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'sunny-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'sun',
    });
  }

  if (forecast.pollenLevel === 'high' || (forecast.airQualityIndex ?? 0) >= 60) {
    const c = dyn.pollenAlert(forecast.airQualityIndex);
    const ce = enDyn.pollenAlert(forecast.airQualityIndex);
    suggestions.push({
      id: 'weather-pollen-alert',
      title: c.title,
      titleEn: ce.title,
      subtitle: c.subtitle,
      subtitleEn: ce.subtitle,
      pastLabel: c.pastLabel,
      pastLabelEn: ce.pastLabel,
      icon: 'leaf-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'pollen',
    });
  }

  return suggestions.filter((item) => !dismissedIds.includes(item.id));
}

export function getWeatherCompactHint(
  forecast: WeatherForecastSnapshot | null,
  language: Language,
  tempUnit: TemperatureUnit = 'C'
): string | null {
  if (!forecast) return null;
  const hints = getLocalePack(language).dynamic.compactHints;
  const suggestions = deriveWeatherSuggestions(forecast, [], language, tempUnit);
  if (suggestions.length === 0) {
    return hints.calm(formatTemperature(forecast.currentTempC, tempUnit));
  }

  const first = suggestions[0];
  switch (first.weatherKind) {
    case 'rain':
      return hints.rain(Math.round(forecast.precipProbabilityMax));
    case 'cold-evening':
      return hints.cold(formatTemperature(forecast.eveningMinC, tempUnit));
    case 'wind':
      return hints.wind(formatWindSpeed(forecast.windSpeedMaxKmh, tempUnit, language));
    case 'sun':
      return hints.sun(formatTemperature(forecast.todayMaxC, tempUnit));
    case 'storm':
      return hints.storm;
    case 'freeze':
      return hints.freeze(formatTemperature(forecast.eveningMinC, tempUnit));
    case 'temp-swing':
      return hints.tempSwing(
        formatTemperatureDelta(forecast.todayMaxC - forecast.eveningMinC, tempUnit)
      );
    case 'pollen':
      return hints.pollen;
    default:
      return null;
  }
}

export function describeWeatherCode(code: number, language: Language): string {
  const wc = getLocalePack(language).dynamic.weatherCodes;
  if (RAIN_WEATHER_CODES.has(code)) {
    if (code >= 95) return wc.storm;
    if (code >= 71 && code <= 77) return wc.snow;
    return wc.rain;
  }
  if (code === 0) return wc.clear;
  if (code >= 1 && code <= 3) return wc.partlyCloudy;
  if (code === 45 || code === 48) return wc.foggy;
  return wc.mild;
}

export function buildSimulatedWeatherForecast(
  kind: WeatherSuggestionKind,
  latitude = 41.0082,
  longitude = 28.9784,
  locationLabel = 'İstanbul (Test)'
): WeatherForecastSnapshot {
  const nowIso = new Date().toISOString();
  switch (kind) {
    case 'rain':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 15,
        todayMaxC: 17,
        eveningMinC: 11,
        precipProbabilityMax: 78,
        windSpeedMaxKmh: 22,
        uvIndexMax: 2,
        weatherCode: 61,
        isSimulated: true,
        simulationKind: 'rain',
      };
    case 'cold-evening':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 16,
        todayMaxC: 17,
        eveningMinC: 8,
        precipProbabilityMax: 10,
        windSpeedMaxKmh: 16,
        uvIndexMax: 4,
        weatherCode: 2,
        isSimulated: true,
        simulationKind: 'cold-evening',
      };
    case 'wind':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 16,
        todayMaxC: 18,
        eveningMinC: 13,
        precipProbabilityMax: 20,
        windSpeedMaxKmh: 44,
        uvIndexMax: 3,
        weatherCode: 3,
        isSimulated: true,
        simulationKind: 'wind',
      };
    case 'sun':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 29,
        todayMaxC: 31,
        eveningMinC: 21,
        precipProbabilityMax: 5,
        windSpeedMaxKmh: 12,
        uvIndexMax: 8,
        weatherCode: 0,
        isSimulated: true,
        simulationKind: 'sun',
      };
    case 'freeze':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 1,
        todayMaxC: 3,
        eveningMinC: -1,
        precipProbabilityMax: 25,
        windSpeedMaxKmh: 18,
        uvIndexMax: 1,
        weatherCode: 71,
        isSimulated: true,
        simulationKind: 'freeze',
      };
    case 'storm':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 17,
        todayMaxC: 19,
        eveningMinC: 13,
        precipProbabilityMax: 85,
        windSpeedMaxKmh: 48,
        uvIndexMax: 2,
        weatherCode: 95,
        isSimulated: true,
        simulationKind: 'storm',
      };
    case 'temp-swing':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 22,
        todayMaxC: 24,
        eveningMinC: 11,
        precipProbabilityMax: 10,
        windSpeedMaxKmh: 14,
        uvIndexMax: 5,
        weatherCode: 1,
        isSimulated: true,
        simulationKind: 'temp-swing',
      };
    case 'pollen':
      return {
        fetchedAt: nowIso,
        latitude,
        longitude,
        locationLabel,
        currentTempC: 21,
        todayMaxC: 23,
        eveningMinC: 15,
        precipProbabilityMax: 5,
        windSpeedMaxKmh: 18,
        uvIndexMax: 5,
        weatherCode: 1,
        pollenLevel: 'high',
        airQualityIndex: 74,
        isSimulated: true,
        simulationKind: 'pollen',
      };
  }
}
