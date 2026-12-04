import { Platform } from 'react-native';
import * as Location from 'expo-location';
import type { Language, WeatherForecastSnapshot } from '../types/models';

export interface WeatherLocation {
  latitude: number;
  longitude: number;
  label: string;
  isFallback: boolean;
}

const FALLBACK = { latitude: 41.0082, longitude: 28.9784, tr: 'İstanbul', en: 'Istanbul' };

/** "Efeler, Aydın" style label from the OS geocoder; null when unavailable. */
async function cityLabel(latitude: number, longitude: number): Promise<string | null> {
  if (Platform.OS === 'web') return null;
  try {
    // City-level precision is enough; the exact position never leaves the phone.
    const [place] = await Location.reverseGeocodeAsync({
      latitude: Number(latitude.toFixed(2)),
      longitude: Number(longitude.toFixed(2)),
    });
    if (!place) return null;
    const local = place.city ?? place.subregion ?? place.district;
    const province = place.region;
    if (local && province && local !== province) return `${local}, ${province}`;
    return local ?? province ?? null;
  } catch {
    return null;
  }
}

async function currentPosition(): Promise<{ latitude: number; longitude: number } | null> {
  try {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) return null;
    const last = await Location.getLastKnownPositionAsync({ maxAge: 30 * 60 * 1000 });
    const pos =
      last ??
      (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low }));
    return { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
  } catch {
    return null;
  }
}

/**
 * Weather is for where the user is now: current position first, then the saved home,
 * and Istanbul only when neither is available.
 */
export async function resolveWeatherLocation(
  language: Language,
  home: { latitude: number | null; longitude: number | null }
): Promise<WeatherLocation> {
  const here =
    (await currentPosition()) ??
    (home.latitude != null && home.longitude != null
      ? { latitude: home.latitude, longitude: home.longitude }
      : null);
  if (!here) {
    return {
      latitude: FALLBACK.latitude,
      longitude: FALLBACK.longitude,
      label: language === 'en' ? FALLBACK.en : FALLBACK.tr,
      isFallback: true,
    };
  }
  return {
    ...here,
    label:
      (await cityLabel(here.latitude, here.longitude)) ??
      (language === 'en' ? 'My location' : 'Konumum'),
    isFallback: false,
  };
}

interface OpenMeteoResponse {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
  };
  hourly?: {
    time?: string[];
    temperature_2m?: number[];
    precipitation_probability?: number[];
  };
  daily?: {
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
    wind_speed_10m_max?: number[];
    uv_index_max?: number[];
    weather_code?: number[];
  };
}

/**
 * Fetches today's forecast from Open-Meteo (100% free, zero API keys, privacy-friendly).
 * Specifically inspects evening hours (18:00-23:00) to detect sharp evening temperature drops.
 */
export async function fetchOpenMeteoForecast(
  latitude: number,
  longitude: number,
  locationLabel: string,
  isFallbackLocation = false
): Promise<WeatherForecastSnapshot | null> {
  try {
    const params = new URLSearchParams({
      // ~1 km precision is enough for weather; never send the exact home position.
      latitude: latitude.toFixed(2),
      longitude: longitude.toFixed(2),
      current: 'temperature_2m,weather_code',
      hourly: 'temperature_2m,precipitation_probability',
      daily:
        'temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,uv_index_max,weather_code',
      timezone: 'auto',
      forecast_days: '1',
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!response.ok) return null;
    const data = (await response.json()) as OpenMeteoResponse;

    const currentTempC = data.current?.temperature_2m ?? 18;
    const currentCode = data.current?.weather_code ?? data.daily?.weather_code?.[0] ?? 0;
    const todayMaxC = data.daily?.temperature_2m_max?.[0] ?? currentTempC;
    const dailyMinC = data.daily?.temperature_2m_min?.[0] ?? currentTempC;

    // Extract evening minimum temperature between 18:00 and 23:00 local time
    let eveningMinC = dailyMinC;
    const hourlyTimes = data.hourly?.time ?? [];
    const hourlyTemps = data.hourly?.temperature_2m ?? [];
    const eveningTemps: number[] = [];

    for (let i = 0; i < hourlyTimes.length; i += 1) {
      const timeStr = hourlyTimes[i]; // e.g. "2026-12-02T19:00"
      const hourPart = Number(timeStr.slice(11, 13));
      if (hourPart >= 18 && hourPart <= 23 && typeof hourlyTemps[i] === 'number') {
        eveningTemps.push(hourlyTemps[i]);
      }
    }
    if (eveningTemps.length > 0) {
      eveningMinC = Math.min(...eveningTemps);
    }

    const hourlyPrecip = data.hourly?.precipitation_probability ?? [];
    const precipFromHourly =
      hourlyPrecip.length > 0 ? Math.max(...hourlyPrecip) : 0;
    const precipProbabilityMax = Math.max(
      data.daily?.precipitation_probability_max?.[0] ?? 0,
      precipFromHourly
    );

    const windSpeedMaxKmh = data.daily?.wind_speed_10m_max?.[0] ?? 10;
    const uvIndexMax = data.daily?.uv_index_max?.[0] ?? 2;

    return {
      fetchedAt: new Date().toISOString(),
      latitude,
      longitude,
      locationLabel,
      currentTempC: Math.round(currentTempC),
      todayMaxC: Math.round(todayMaxC),
      eveningMinC: Math.round(eveningMinC),
      precipProbabilityMax: Math.round(precipProbabilityMax),
      windSpeedMaxKmh: Math.round(windSpeedMaxKmh),
      uvIndexMax: Math.round(uvIndexMax),
      weatherCode: currentCode,
      isSimulated: false,
      isFallbackLocation,
      simulationKind: null,
    };
  } catch {
    return null;
  }
}
