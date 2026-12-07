import type {
  ChecklistItem,
  Language,
  WeatherForecastSnapshot,
  WeatherSuggestionKind,
} from '../types/models';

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
  dismissedIds: string[] = []
): ChecklistItem[] {
  if (!forecast) return [];

  const suggestions: ChecklistItem[] = [];
  const rainLikely =
    forecast.precipProbabilityMax >= 40 ||
    RAIN_WEATHER_CODES.has(forecast.weatherCode);
  const stormLikely = STORM_WEATHER_CODES.has(forecast.weatherCode);
  const snowLikely = SNOW_WEATHER_CODES.has(forecast.weatherCode);

  if (rainLikely) {
    const pct = Math.round(forecast.precipProbabilityMax);
    suggestions.push({
      id: 'weather-rain-umbrella',
      title: 'Şemsiyeni aldın mı?',
      titleEn: 'Did you grab your umbrella?',
      subtitle: `Bugün %${pct} yağış görünüyor`,
      subtitleEn: `${pct}% chance of rain today`,
      pastLabel: 'Şemsiye alındı',
      pastLabelEn: 'Umbrella taken',
      icon: 'umbrella-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'rain',
    });

    suggestions.push({
      id: 'weather-rain-laundry',
      title: 'Balkondaki çamaşırları içeri aldın mı?',
      titleEn: 'Brought in the balcony laundry?',
      subtitle: `%${pct} yağış ihtimali`,
      subtitleEn: `${pct}% rain expected`,
      pastLabel: 'Balkon çamaşırları içeri alındı',
      pastLabelEn: 'Balcony laundry brought inside',
      icon: 'shirt-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'rain',
    });
  }

  if (stormLikely) {
    suggestions.push({
      id: 'weather-storm-plugs',
      title: 'Fırtına geliyor — fişler ve balkon eşyaları güvende mi?',
      titleEn: 'Storm ahead — plugs & balcony gear secure?',
      subtitle: 'Gökgürültülü fırtına uyarısı',
      subtitleEn: 'Thunderstorm alert today',
      pastLabel: 'Fırtına öncesi ev güvene alındı',
      pastLabelEn: 'Home secured for storm',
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
    suggestions.push({
      id: 'weather-freeze-alert',
      title: `Don uyarısı (${minTemp}°C) — bot, kombi ve musluklar tamam mı?`,
      titleEn: `Freeze alert (${minTemp}°C) — boots, heater & pipes OK?`,
      subtitle: snowLikely ? `Kar / don (${minTemp}°C)` : `Düşük sıcaklık (${minTemp}°C)`,
      subtitleEn: snowLikely ? `Snow / frost (${minTemp}°C)` : `Freezing low (${minTemp}°C)`,
      pastLabel: 'Don / soğuk önlemi alındı',
      pastLabelEn: 'Freeze precautions checked',
      icon: 'snow-outline',
      isCritical: true,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'freeze',
    });
  }

  if (!freezeLikely && tempDrop >= 10 && eveningTemp <= 16) {
    suggestions.push({
      id: 'weather-temp-swing',
      title: `Hava bugün ${tempDrop}°C oynuyor — kat kat giyindin mi?`,
      titleEn: `${tempDrop}°C temperature swing today — dressed in layers?`,
      subtitle: `${Math.round(forecast.todayMaxC)}°C → ${eveningTemp}°C`,
      subtitleEn: `${Math.round(forecast.todayMaxC)}°C → ${eveningTemp}°C`,
      pastLabel: 'Kat kat giyinildi',
      pastLabelEn: 'Dressed in layers',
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
    suggestions.push({
      id: 'weather-cold-jacket',
      title: 'Üstüne bir şey aldın mı?',
      titleEn: 'Did you grab a jacket?',
      subtitle: `Akşam ${eveningTemp}°C'ye düşecek`,
      subtitleEn: `Drops to ${eveningTemp}°C tonight`,
      pastLabel: 'Ceket / hırka alındı',
      pastLabelEn: 'Jacket taken',
      icon: 'thermometer-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'cold-evening',
    });
  }

  if (forecast.windSpeedMaxKmh >= 35) {
    const wind = Math.round(forecast.windSpeedMaxKmh);
    suggestions.push({
      id: 'weather-strong-wind',
      title: 'Pencereler tamamen kapalı mı?',
      titleEn: 'Are all windows latched?',
      subtitle: `Rüzgar sert (${wind} km/s)`,
      subtitleEn: `Strong wind (${wind} km/h)`,
      pastLabel: 'Pencereler rüzgara karşı kontrol edildi',
      pastLabelEn: 'Windows checked against wind',
      icon: 'cloudy-outline',
      isCritical: true,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'wind',
    });
  }

  if (forecast.todayMaxC >= 28 || forecast.uvIndexMax >= 7) {
    const maxC = Math.round(forecast.todayMaxC);
    suggestions.push({
      id: 'weather-strong-sun',
      title: 'Gözlük ve su aldın mı?',
      titleEn: 'Sunglasses & water ready?',
      subtitle: `Güneş güçlü (${maxC}°C)`,
      subtitleEn: `Strong sun (${maxC}°C)`,
      pastLabel: 'Gözlük ve su alındı',
      pastLabelEn: 'Sunglasses & water taken',
      icon: 'sunny-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'sun',
    });
  }

  if (forecast.todayMaxC >= 30 || forecast.uvIndexMax >= 7) {
    const maxC = Math.round(forecast.todayMaxC);
    suggestions.push({
      id: 'weather-heat-car',
      title: 'Arabada / güneşte unutulacak eşya (powerbank, parfüm, ilaç) kalmasın!',
      titleEn: 'No powerbanks, perfume, or meds left inside a hot car!',
      subtitle: `Sıcaklık ${maxC}°C · UV ${Math.round(forecast.uvIndexMax)}`,
      subtitleEn: `${maxC}°C heat · UV ${Math.round(forecast.uvIndexMax)}`,
      pastLabel: 'Sıcağa hassas eşyalar kontrol edildi',
      pastLabelEn: 'Heat-sensitive items checked',
      icon: 'sunny-outline',
      isCritical: false,
      enabled: true,
      isWeatherSuggestion: true,
      weatherKind: 'sun',
    });
  }

  if (forecast.pollenLevel === 'high' || (forecast.airQualityIndex ?? 0) >= 60) {
    const aqiNote =
      typeof forecast.airQualityIndex === 'number'
        ? `AQI ${forecast.airQualityIndex}`
        : 'Yüksek polen';
    suggestions.push({
      id: 'weather-pollen-alert',
      title: 'Polen / toz yoğun — alerji ilacın veya masken yanında mı?',
      titleEn: 'High pollen / dust today — allergy meds or mask packed?',
      subtitle: aqiNote,
      subtitleEn:
        typeof forecast.airQualityIndex === 'number'
          ? `AQI ${forecast.airQualityIndex}`
          : 'High pollen alert',
      pastLabel: 'Alerji / polen hazırlığı tamam',
      pastLabelEn: 'Allergy / pollen prep ready',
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
  language: Language
): string | null {
  if (!forecast) return null;
  const suggestions = deriveWeatherSuggestions(forecast, []);
  if (suggestions.length === 0) {
    const temp = Math.round(forecast.currentTempC);
    return language === 'en'
      ? `☀️ ${temp}°C • Clear skies today`
      : `☀️ ${temp}°C • Bugün hava sakin`;
  }

  const first = suggestions[0];
  switch (first.weatherKind) {
    case 'rain':
      return language === 'en'
        ? `🌧️ ${Math.round(forecast.precipProbabilityMax)}% rain • Umbrella`
        : `🌧️ %${Math.round(forecast.precipProbabilityMax)} yağış • Şemsiye`;
    case 'cold-evening':
      return language === 'en'
        ? `🧥 ${Math.round(forecast.eveningMinC)}°C tonight • Jacket`
        : `🧥 Akşam ${Math.round(forecast.eveningMinC)}°C • Üst al`;
    case 'wind':
      return language === 'en'
        ? `💨 ${Math.round(forecast.windSpeedMaxKmh)} km/h wind • Windows`
        : `💨 ${Math.round(forecast.windSpeedMaxKmh)} km/s rüzgar • Pencere`;
    case 'sun':
      return language === 'en'
        ? `🕶️ ${Math.round(forecast.todayMaxC)}°C • Sunglasses`
        : `🕶️ ${Math.round(forecast.todayMaxC)}°C • Gözlük & su`;
    case 'storm':
      return language === 'en' ? '⛈️ Storm alert • Plugs' : '⛈️ Fırtına • Fişler';
    case 'freeze':
      return language === 'en'
        ? `🥶 ${Math.round(forecast.eveningMinC)}°C • Freeze alert`
        : `🥶 ${Math.round(forecast.eveningMinC)}°C • Don uyarısı`;
    case 'temp-swing':
      return language === 'en'
        ? `🧅 ${Math.round(forecast.todayMaxC - forecast.eveningMinC)}°C swing • Layers`
        : `🧅 ${Math.round(forecast.todayMaxC - forecast.eveningMinC)}°C fark • Kat kat giyin`;
    case 'pollen':
      return language === 'en' ? '🌾 High pollen • Allergy' : '🌾 Polen yoğun • Alerji';
    default:
      return null;
  }
}

export function describeWeatherCode(code: number, language: Language): string {
  if (RAIN_WEATHER_CODES.has(code)) {
    if (code >= 95) return language === 'en' ? 'Thunderstorm' : 'Gökgürültülü Sağanak';
    if (code >= 71 && code <= 77) return language === 'en' ? 'Snowy' : 'Karlı';
    return language === 'en' ? 'Rainy' : 'Yağışlı';
  }
  if (code === 0) return language === 'en' ? 'Clear sky' : 'Açık';
  if (code >= 1 && code <= 3) return language === 'en' ? 'Partly cloudy' : 'Parçalı bulutlu';
  if (code === 45 || code === 48) return language === 'en' ? 'Foggy' : 'Sisli';
  return language === 'en' ? 'Mild' : 'Ilıman';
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
