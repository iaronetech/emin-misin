import { Platform } from 'react-native';
import * as Location from 'expo-location';
import { getExtraLocaleCopy } from '../i18n/extraLocaleCopy';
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
      label: language === 'tr' ? FALLBACK.tr : FALLBACK.en,
      isFallback: true,
    };
  }
  return {
    ...here,
    label:
      (await cityLabel(here.latitude, here.longitude)) ??
      getExtraLocaleCopy(language).myLocationLabel,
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
    sunset?: string[];
  };
}

interface OpenMeteoAirQualityResponse {
  current?: {
    european_aqi?: number;
    pm10?: number;
    alder_pollen?: number;
    birch_pollen?: number;
    grass_pollen?: number;
    mugwort_pollen?: number;
    olive_pollen?: number;
    ragweed_pollen?: number;
  };
}

async function fetchAirQualityAndPollen(
  latitude: number,
  longitude: number
): Promise<{ pollenLevel?: 'low' | 'moderate' | 'high'; airQualityIndex?: number }> {
  try {
    const params = new URLSearchParams({
      latitude: latitude.toFixed(2),
      longitude: longitude.toFixed(2),
      current:
        'european_aqi,pm10,alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen',
      timezone: 'auto',
    });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?${params.toString()}`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (!res.ok) return {};
    const data = (await res.json()) as OpenMeteoAirQualityResponse;
    const cur = data.current;
    if (!cur) return {};

    const aqi = typeof cur.european_aqi === 'number' ? Math.round(cur.european_aqi) : undefined;
    const pm10 = typeof cur.pm10 === 'number' ? cur.pm10 : 0;
    const maxPollen = Math.max(
      cur.alder_pollen ?? 0,
      cur.birch_pollen ?? 0,
      cur.grass_pollen ?? 0,
      cur.mugwort_pollen ?? 0,
      cur.olive_pollen ?? 0,
      cur.ragweed_pollen ?? 0
    );

    let pollenLevel: 'low' | 'moderate' | 'high' = 'low';
    if (maxPollen >= 50 || pm10 >= 50 || (aqi ?? 0) >= 60) {
      pollenLevel = 'high';
    } else if (maxPollen >= 20 || pm10 >= 30 || (aqi ?? 0) >= 40) {
      pollenLevel = 'moderate';
    }

    return { pollenLevel, airQualityIndex: aqi };
  } catch {
    return {};
  }
}

/**
 * Fetches today's & tomorrow's forecast from Open-Meteo (100% free, zero API keys, privacy-friendly).
 * Specifically inspects evening hours (18:00-23:00), sunset time, tomorrow's morning weather,
 * and optional pollen/air quality signals.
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
        'temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,uv_index_max,weather_code,sunset',
      timezone: 'auto',
      forecast_days: '2',
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    const [response, aqData] = await Promise.all([
      fetch(url, { signal: controller.signal }),
      fetchAirQualityAndPollen(latitude, longitude),
    ]);
    clearTimeout(timer);

    if (!response.ok) return null;
    const data = (await response.json()) as OpenMeteoResponse;

    const currentTempC = data.current?.temperature_2m ?? 18;
    const currentCode = data.current?.weather_code ?? data.daily?.weather_code?.[0] ?? 0;
    const todayMaxC = data.daily?.temperature_2m_max?.[0] ?? currentTempC;
    const dailyMinC = data.daily?.temperature_2m_min?.[0] ?? currentTempC;
    const sunsetIso = data.daily?.sunset?.[0];
    const tomorrowPrecipProbabilityMax =
      typeof data.daily?.precipitation_probability_max?.[1] === 'number'
        ? Math.round(data.daily.precipitation_probability_max[1])
        : undefined;
    const tomorrowMinC =
      typeof data.daily?.temperature_2m_min?.[1] === 'number'
        ? Math.round(data.daily.temperature_2m_min[1])
        : undefined;

    // Extract today's evening minimum temperature between 18:00 and 23:00 local time
    let eveningMinC = dailyMinC;
    const hourlyTimes = data.hourly?.time ?? [];
    const hourlyTemps = data.hourly?.temperature_2m ?? [];
    const todayPrefix = hourlyTimes[0]?.slice(0, 10) ?? '';
    const eveningTemps: number[] = [];

    for (let i = 0; i < hourlyTimes.length; i += 1) {
      const timeStr = hourlyTimes[i]; // e.g. "2026-12-02T19:00"
      if (todayPrefix && !timeStr.startsWith(todayPrefix)) continue;
      const hourPart = Number(timeStr.slice(11, 13));
      if (hourPart >= 18 && hourPart <= 23 && typeof hourlyTemps[i] === 'number') {
        eveningTemps.push(hourlyTemps[i]);
      }
    }
    if (eveningTemps.length > 0) {
      eveningMinC = Math.min(...eveningTemps);
    }

    const hourlyPrecip = data.hourly?.precipitation_probability ?? [];
    const todayHourlyPrecip: number[] = [];
    for (let i = 0; i < hourlyTimes.length; i += 1) {
      if (todayPrefix && !hourlyTimes[i].startsWith(todayPrefix)) continue;
      if (typeof hourlyPrecip[i] === 'number') {
        todayHourlyPrecip.push(hourlyPrecip[i]);
      }
    }
    const precipFromHourly =
      todayHourlyPrecip.length > 0 ? Math.max(...todayHourlyPrecip) : 0;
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
      sunsetIso,
      tomorrowPrecipProbabilityMax,
      tomorrowMinC,
      pollenLevel: aqData.pollenLevel,
      airQualityIndex: aqData.airQualityIndex,
      isSimulated: false,
      isFallbackLocation,
      simulationKind: null,
    };
  } catch {
    return null;
  }
}
