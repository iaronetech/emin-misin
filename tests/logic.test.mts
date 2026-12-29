import { REWARD_PACKS } from '../src/domain/rewardPacks.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyGeofenceEvents,
  buildMissedChecks,
  buildGeofenceNotificationCopy,
  computePeaceStats,
  doorOpenness,
  evaluateGeofenceExit,
  extractRecentProofPhotos,
  formatLocalDateKey,
  groupSessionsByDay,
  pruneExpiredPhotoProofs,
  resetActiveDeparture,
  shouldAutoResetForNewDay,
} from '../src/domain/logic.ts';
import {
  buildSimulatedWeatherForecast,
  deriveWeatherSuggestions,
  getWeatherCompactHint,
  isForecastForDay,
} from '../src/domain/weatherLogic.ts';
import {
  deriveSmartContextAlerts,
  formatSunsetHHMM,
  partitionDynamicAlerts,
} from '../src/domain/smartContextLogic.ts';
import {
  BACKUP_FORMAT_ID,
  parseAppBackup,
  serializeAppBackup,
} from '../src/domain/backupLogic.ts';
import {
  convertTempFromC,
  detectDefaultTemperatureUnit,
  detectSupportedLanguage,
  formatTemperature,
  SUPPORTED_LANGUAGES,
} from '../src/i18n/languages.ts';
import { getExtraLocaleCopy } from '../src/i18n/extraLocaleCopy.ts';
import {
  getLocalePack,
  isItemRelevantForLanguage,
  resolveLocalizedItemSubtitle,
  resolveLocalizedItemTitle,
  resolveLocalizedPastLabel,
  resolveLocalizedScenarioName,
} from '../src/i18n/localeRegistry.ts';
import { createInitialState, DEFAULT_SCENARIOS } from '../src/domain/defaults.ts';
import { buildWidgetSnapshot } from '../src/domain/widgetLogic.ts';
import {
  applyItemCriticalToScenarios,
  BUILT_IN_OPTIONAL_CATALOG,
  getShadowedCatalogIdsForScenario,
  isCatalogItemEnabledInScenario,
  matchesSearchQuery,
  normalizeSearchText,
  PROMOTED_CRITICAL_V5_IDS,
  resolveEffectiveCritical,
  toggleCatalogItemInScenario,
} from '../src/domain/optionalCatalog.ts';
import {
  computeNextInactiveTriggerDate,
  hasCheckedInToday,
  pickTrollNotification,
  resolveTrollWeatherContext,
} from '../src/domain/trollNotifications.ts';
import {
  getSoundPreset,
  NOTIFICATION_SOUND_PRESETS,
  resolveSmartSoundForItem,
  resolveSmartSoundForWeatherContext,
} from '../src/domain/soundCatalog.ts';
import {
  getItemEmoji,
  getItemJokePoolSize,
  getWittyItemSubtitle,
  pickWittyPeaceSubtitle,
  pickWittyRoutineBody,
} from '../src/domain/wittyCopy.ts';
import {
  buildParkingMapUrl,
  formatLocationSummary,
  isLocationCaptureItem,
  PARKING_ITEM_ID,
} from '../src/domain/parkingLocationLogic.ts';
import {
  computeNextReminderDate,
  createDefaultItemReminder,
  formatReminderBadge,
  isReminderSupportedItem,
  MEDICATION_ITEM_ID,
  normalizeTimeHHMM,
  pickMedicationReminderCopy,
} from '../src/domain/itemReminderLogic.ts';
import {
  buildSmsUrl,
  buildWhatsAppUrl,
  computeWorryReportCard,
  formatCountdownRemaining,
  getQuickMessageTemplates,
  getRemainingCountdownMs,
  isCountdownSupportedItem,
  isQuickMessageItem,
  normalizePhoneForWhatsApp,
} from '../src/domain/smartFeaturesLogic.ts';
import type {
  ActiveDepartureState,
  CheckSession,
  Scenario,
} from '../src/types/models.ts';

function makeSession(
  id: string,
  completedAt: string,
  photoUri?: string
): CheckSession {
  return {
    id,
    scenarioId: 'daily-departure',
    scenarioName: 'Günlük Çıkış',
    scenarioNameEn: 'Daily Departure',
    completedAt,
    missed: [],
    events: [
      {
        id: `${id}_ev1`,
        itemId: 'door-lock',
        title: 'Kapıyı kilitledin mi?',
        titleEn: 'Did you lock the door?',
        pastLabel: 'Kapı kilitlendi',
        pastLabelEn: 'Door locked',
        icon: 'lock-closed-outline',
        isCritical: true,
        checkedAt: completedAt,
        photoUri,
      },
      {
        id: `${id}_ev2`,
        itemId: 'stove-off',
        title: 'Ocağı kontrol ettin mi?',
        titleEn: 'Did you check the stove?',
        pastLabel: 'Ocak kontrol edildi',
        pastLabelEn: 'Stove checked',
        icon: 'flame-outline',
        isCritical: true,
        checkedAt: completedAt,
      },
    ],
  };
}

const sampleScenario: Scenario = {
  id: 'daily-departure',
  name: 'Günlük Çıkış',
  nameEn: 'Daily Departure',
  icon: 'home-outline',
  items: [
    {
      id: 'door-lock',
      title: 'Kapıyı kilitledin mi?',
      titleEn: 'Did you lock the door?',
      subtitle: 'Evin güvenliği seninle başlar.',
      subtitleEn: 'Home safety starts with you.',
      pastLabel: 'Kapı kilitlendi',
      pastLabelEn: 'Door locked',
      icon: 'lock-closed-outline',
      isCritical: true,
      enabled: true,
    },
    {
      id: 'stove-off',
      title: 'Ocağı kontrol ettin mi?',
      titleEn: 'Did you check the stove?',
      subtitle: 'Güvenli bir ev.',
      subtitleEn: 'Safe home.',
      pastLabel: 'Ocak kontrol edildi',
      pastLabelEn: 'Stove checked',
      icon: 'flame-outline',
      isCritical: true,
      enabled: true,
    },
  ],
};

test('shouldAutoResetForNewDay detects calendar day rollover', () => {
  const day1 = new Date(2026, 10, 27, 22, 0, 0);
  const day2 = new Date(2026, 10, 28, 7, 30, 0);

  const active: ActiveDepartureState = {
    scenarioId: 'daily-departure',
    entries: {
      'door-lock': { itemId: 'door-lock', checkedAt: day1.toISOString() },
    },
    completedSessionId: 's1',
    completedAt: day1.toISOString(),
    lastActiveDate: formatLocalDateKey(day1),
  };

  assert.equal(shouldAutoResetForNewDay(active, day1), false);
  assert.equal(shouldAutoResetForNewDay(active, day2), true);

  const reset = resetActiveDeparture(active, undefined, day2);
  assert.equal(reset.completedSessionId, null);
  assert.deepEqual(reset.entries, {});
  assert.equal(reset.lastActiveDate, formatLocalDateKey(day2));
});

test('evaluateGeofenceExit reassures within 20 minutes and reminds afterwards', () => {
  const now = new Date('2026-11-28T09:00:00.000Z');
  const recent = makeSession('s_recent', '2026-11-28T08:48:00.000Z');
  const stale = makeSession('s_stale', '2026-11-28T08:25:00.000Z');

  assert.equal(evaluateGeofenceExit([], now).kind, 'remind');

  const recentDecision = evaluateGeofenceExit([recent], now);
  assert.equal(recentDecision.kind, 'reassure');
  assert.equal(recentDecision.minutesSinceLastCheck, 12);

  const staleDecision = evaluateGeofenceExit([stale], now);
  assert.equal(staleDecision.kind, 'remind');
  assert.equal(staleDecision.minutesSinceLastCheck, 35);
});

test('buildGeofenceNotificationCopy adapts to TR/EN and calm/friendly tones', () => {
  const now = new Date('2026-11-28T09:00:00.000Z');
  const recent = makeSession('s1', '2026-11-28T08:50:00.000Z');
  const reassure = evaluateGeofenceExit([recent], now);
  const remind = evaluateGeofenceExit([], now);

  const trFriendly = buildGeofenceNotificationCopy(reassure, 'tr', 'friendly');
  assert.match(trFriendly.title, /kardeşim/i);

  const enCalm = buildGeofenceNotificationCopy(remind, 'en', 'calm');
  assert.match(enCalm.title, /Are You Sure\?/);
});

test('pruneExpiredPhotoProofs deletes only expired photo URIs', () => {
  const now = new Date('2026-11-28T12:00:00.000Z');
  const oldSession = makeSession(
    's_old',
    '2026-11-10T10:00:00.000Z',
    'file:///proof-photos/old.jpg'
  );
  const freshSession = makeSession(
    's_fresh',
    '2026-11-26T10:00:00.000Z',
    'file:///proof-photos/fresh.jpg'
  );

  const pruned7 = pruneExpiredPhotoProofs([oldSession, freshSession], 7, now);
  assert.deepEqual(pruned7.expiredUris, ['file:///proof-photos/old.jpg']);
  assert.equal(pruned7.updatedSessions[0].events[0].photoUri, undefined);
  assert.equal(
    pruned7.updatedSessions[1].events[0].photoUri,
    'file:///proof-photos/fresh.jpg'
  );

  const kept = pruneExpiredPhotoProofs([oldSession, freshSession], 0, now);
  assert.deepEqual(kept.expiredUris, []);
  assert.equal(kept.updatedSessions[0].events[0].photoUri, 'file:///proof-photos/old.jpg');
});

test('computePeaceStats calculates streak, totals, and proof counts', () => {
  const now = new Date(2026, 10, 28, 14, 0, 0);
  const sToday = makeSession(
    's1',
    new Date(2026, 10, 28, 8, 30, 0).toISOString(),
    'file:///p1.jpg'
  );
  const sYesterday = makeSession(
    's2',
    new Date(2026, 10, 27, 9, 15, 0).toISOString()
  );
  const sTwoDaysAgo = makeSession(
    's3',
    new Date(2026, 10, 26, 8, 0, 0).toISOString(),
    'file:///p2.jpg'
  );
  const sOlder = makeSession(
    's4',
    new Date(2026, 10, 24, 8, 0, 0).toISOString()
  );

  const stats = computePeaceStats([sToday, sYesterday, sTwoDaysAgo, sOlder], now);
  assert.equal(stats.totalDepartures, 4);
  assert.equal(stats.totalChecks, 8);
  assert.equal(stats.photoProofsCount, 2);
  assert.equal(stats.currentStreakDays, 3);
  assert.equal(stats.todayDepartures, 1);

  const proofs = extractRecentProofPhotos([sOlder, sToday, sTwoDaysAgo]);
  assert.equal(proofs.length, 2);
  assert.equal(proofs[0].sessionId, 's1');
});

test('groupSessionsByDay groups today, yesterday, and older dates accurately', () => {
  const now = new Date(2026, 10, 28, 18, 0, 0);
  const sToday = makeSession('s1', new Date(2026, 10, 28, 8, 30, 0).toISOString());
  const sYesterday = makeSession('s2', new Date(2026, 10, 27, 8, 30, 0).toISOString());
  const sOlder = makeSession('s3', new Date(2026, 10, 20, 8, 30, 0).toISOString());

  const groups = groupSessionsByDay([sOlder, sToday, sYesterday], 'tr', now);
  assert.equal(groups.length, 3);
  assert.equal(groups[0].relativeKind, 'today');
  assert.equal(groups[1].relativeKind, 'yesterday');
  assert.equal(groups[2].relativeKind, 'older');
  assert.equal(groups[0].totalChecks, 2);
});

test('deriveWeatherSuggestions generates rain, cold evening, wind, and sun cards', () => {
  const rainForecast = buildSimulatedWeatherForecast('rain');
  const rainItems = deriveWeatherSuggestions(rainForecast);
  assert.ok(rainItems.some((i) => i.weatherKind === 'rain'));
  assert.match(rainItems[0].title, /Şemsiyeni aldın mı/);

  // Dismissed rain card is filtered out
  const filtered = deriveWeatherSuggestions(rainForecast, ['weather-rain-umbrella']);
  assert.ok(!filtered.some((i) => i.id === 'weather-rain-umbrella'));

  const coldForecast = buildSimulatedWeatherForecast('cold-evening');
  const coldItems = deriveWeatherSuggestions(coldForecast);
  assert.equal(coldItems.length, 1);
  assert.equal(coldItems[0].weatherKind, 'cold-evening');
  assert.match(coldItems[0].title, /Üstüne bir şey aldın mı/);
  assert.match(coldItems[0].subtitle, /Akşam 8°C/);

  const windForecast = buildSimulatedWeatherForecast('wind');
  const windItems = deriveWeatherSuggestions(windForecast);
  assert.equal(windItems[0].weatherKind, 'wind');
  assert.equal(windItems[0].isCritical, true);

  const sunForecast = buildSimulatedWeatherForecast('sun');
  const sunItems = deriveWeatherSuggestions(sunForecast);
  assert.equal(sunItems[0].weatherKind, 'sun');

  const compactTr = getWeatherCompactHint(rainForecast, 'tr');
  assert.match(compactTr ?? '', /Şemsiye/);
  const compactEn = getWeatherCompactHint(coldForecast, 'en');
  assert.match(compactEn ?? '', /Jacket/);
});

test('buildWidgetSnapshot builds pending, in-progress, and checked snapshots for TR & EN', () => {
  const rainForecast = buildSimulatedWeatherForecast('rain');
  const rainItems = deriveWeatherSuggestions(rainForecast);
  const now = new Date(2026, 11, 2, 8, 45, 0);
  const completedAt = new Date(2026, 11, 2, 8, 42, 0).toISOString();

  // Pending state
  const pending = buildWidgetSnapshot({
    activeScenario: sampleScenario,
    active: {
      scenarioId: sampleScenario.id,
      entries: {},
      completedSessionId: null,
      completedAt: null,
      lastActiveDate: formatLocalDateKey(now),
    },
    completedSession: null,
    weatherItems: rainItems,
    weatherForecast: rainForecast,
    showWeatherHint: true,
    language: 'tr',
    darkTheme: false,
    now,
  });
  assert.equal(pending.status, 'pending');
  assert.equal(pending.totalCount, 2 + rainItems.length);
  assert.match(pending.weatherHint ?? '', /Şemsiye/);

  // Checked state (TR)
  const completedSession = makeSession('s_done', completedAt);
  const checkedTr = buildWidgetSnapshot({
    activeScenario: sampleScenario,
    active: {
      scenarioId: sampleScenario.id,
      entries: {},
      completedSessionId: completedSession.id,
      completedAt,
      lastActiveDate: formatLocalDateKey(now),
    },
    completedSession,
    weatherItems: [],
    weatherForecast: rainForecast,
    showWeatherHint: false,
    language: 'tr',
    darkTheme: true,
    now,
  });
  assert.equal(checkedTr.status, 'checked');
  assert.equal(checkedTr.completedTime, '08:42');
  assert.equal(checkedTr.lockScreenDetail, "✓ 08:42'de 2/2 kontrol edildi");
  assert.equal(checkedTr.weatherHint, null);

  // Checked state (EN)
  const checkedEn = buildWidgetSnapshot({
    activeScenario: sampleScenario,
    active: {
      scenarioId: sampleScenario.id,
      entries: {},
      completedSessionId: completedSession.id,
      completedAt,
      lastActiveDate: formatLocalDateKey(now),
    },
    completedSession,
    weatherItems: [],
    weatherForecast: rainForecast,
    showWeatherHint: true,
    language: 'en',
    darkTheme: false,
    now,
  });
  assert.equal(checkedEn.lockScreenDetail, '✓ 2/2 checked at 08:42');
  assert.match(checkedEn.weatherHint ?? '', /Umbrella/);
});

test('optional catalog toggles built-in and custom checks ON and OFF cleanly', () => {
  const teethItem = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-brush-teeth')!;
  const petsItem = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-feed-pets')!;

  assert.equal(isCatalogItemEnabledInScenario(sampleScenario, teethItem.id), false);

  // Turn ON teeth & pets
  let updated = toggleCatalogItemInScenario(sampleScenario, teethItem, true);
  updated = toggleCatalogItemInScenario(updated, petsItem, true);
  assert.equal(isCatalogItemEnabledInScenario(updated, teethItem.id), true);
  assert.equal(isCatalogItemEnabledInScenario(updated, petsItem.id), true);
  assert.equal(updated.items.filter((i) => i.enabled).length, 4);

  // Turn OFF teeth -> stays cleanly disabled so re-enabling works in 1 tap
  updated = toggleCatalogItemInScenario(updated, teethItem, false);
  assert.equal(isCatalogItemEnabledInScenario(updated, teethItem.id), false);
  assert.equal(isCatalogItemEnabledInScenario(updated, petsItem.id), true);
  assert.equal(updated.items.filter((i) => i.enabled).length, 3);

  // Re-enable teeth -> no duplicate created
  updated = toggleCatalogItemInScenario(updated, teethItem, true);
  assert.equal(updated.items.filter((i) => i.id === teethItem.id).length, 1);
  assert.equal(isCatalogItemEnabledInScenario(updated, teethItem.id), true);

  // Turkish accent-insensitive & multi-token search
  assert.equal(normalizeSearchText('İstanbulkart Ütü Çanta'), 'istanbulkart utu canta');
  const transit = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-transit-card')!;
  const iron = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-unplug-iron')!;
  const carPark = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-car-lights-park')!;
  assert.equal(matchesSearchQuery('istanbulkart', [transit.title, transit.subtitle]), true);
  assert.equal(matchesSearchQuery('utu', [iron.title, iron.subtitle]), true);
  assert.equal(matchesSearchQuery('araba far', [carPark.title, carPark.subtitle]), true);
  assert.equal(matchesSearchQuery('kombinezon', [transit.title, transit.subtitle]), false);
});

test('troll notification engine matches weather, schedules inactive nudges, and supports mom-proverb geofence tone', () => {
  const morning = new Date(2026, 11, 2, 9, 0, 0);
  const afternoon = new Date(2026, 11, 2, 14, 0, 0);
  const todaySession = makeSession('s_today', new Date(2026, 11, 2, 8, 15, 0).toISOString());
  const yesterdaySession = makeSession('s_yest', new Date(2026, 11, 1, 8, 15, 0).toISOString());

  // Check-in detection
  assert.equal(hasCheckedInToday([yesterdaySession], morning), false);
  assert.equal(hasCheckedInToday([todaySession], morning), true);

  // If NOT checked in today and trigger hour (11:30) is in the future -> fires TODAY
  const fireToday = computeNextInactiveTriggerDate([yesterdaySession], 11, 30, morning);
  assert.equal(formatLocalDateKey(fireToday), '2026-12-02');
  assert.equal(fireToday.getHours(), 11);
  assert.equal(fireToday.getMinutes(), 30);

  // Once checked in today -> rolls to TOMORROW
  const rollTomorrowChecked = computeNextInactiveTriggerDate([todaySession], 11, 30, morning);
  assert.equal(formatLocalDateKey(rollTomorrowChecked), '2026-12-03');

  // If trigger hour already passed today -> rolls to TOMORROW
  const rollTomorrowLate = computeNextInactiveTriggerDate([yesterdaySession], 11, 30, afternoon);
  assert.equal(formatLocalDateKey(rollTomorrowLate), '2026-12-03');

  // Weather context resolution
  const rainForecast = buildSimulatedWeatherForecast('rain');
  const coldForecast = buildSimulatedWeatherForecast('cold-evening');
  assert.equal(resolveTrollWeatherContext(rainForecast), 'rain');
  assert.equal(resolveTrollWeatherContext(coldForecast), 'cold-evening');
  assert.equal(resolveTrollWeatherContext(null), 'inactive');

  // Message picking & evening temp injection (TR + EN)
  const trRain = pickTrollNotification('rain', 'tr', rainForecast, 0);
  assert.match(trRain.title, /anne sözü/i);
  assert.match(trRain.body, /üşüteceksin/i);

  const trCold = pickTrollNotification('cold-evening', 'tr', coldForecast, 0);
  assert.match(trCold.body, /8°C/);

  const enCold = pickTrollNotification('cold-evening', 'en', coldForecast, 0);
  assert.match(enCold.body, /8°C/);

  // Geofence notification copy with 'troll' tone
  const remindDecision = evaluateGeofenceExit([], morning);
  const trTrollGeofence = buildGeofenceNotificationCopy(remindDecision, 'tr', 'troll');
  assert.match(trTrollGeofence.title, /anne sözü/i);
  const enTrollGeofence = buildGeofenceNotificationCopy(remindDecision, 'en', 'troll');
  assert.match(enTrollGeofence.title, /mom/i);
});

test('notification sound catalog maps bundled files and contextual effects', () => {
  assert.equal(NOTIFICATION_SOUND_PRESETS.length, 24 + REWARD_PACKS.length);
  assert.equal(getSoundPreset('door-lock').fileName, 'door_lock.wav');
  assert.equal(getSoundPreset('stove-fire').fileName, 'stove_fire.wav');
  assert.equal(getSoundPreset('cold-wind').fileName, 'cold_wind.wav');
  assert.equal(getSoundPreset('car-beep').fileName, 'car_beep.wav');
  assert.equal(getSoundPreset('pill-shake').fileName, 'pill_shake.wav');
  assert.equal(getSoundPreset('power-switch').fileName, 'power_switch.wav');
  assert.equal(getSoundPreset('timer-ding').fileName, 'timer_ding.wav');
  assert.equal(getSoundPreset('cat-meow').fileName, 'cat_meow.wav');
  assert.equal(getSoundPreset('dog-bark').fileName, 'dog_bark.wav');
  assert.equal(getSoundPreset('keys-jingle').fileName, 'keys_jingle.wav');
  assert.equal(getSoundPreset('card-beep').fileName, 'card_beep.wav');
  assert.equal(getSoundPreset('zipper-zip').fileName, 'zipper_zip.wav');
  assert.equal(getSoundPreset('perfume-spritz').fileName, 'perfume_spritz.wav');
  assert.equal(getSoundPreset('message-pop').fileName, 'message_pop.wav');
  assert.equal(getSoundPreset('cabin-chime').fileName, 'cabin_chime.wav');
  assert.equal(getSoundPreset('earbud-connect').fileName, 'earbud_connect.wav');
  assert.equal(getSoundPreset('paper-stamp').fileName, 'paper_stamp.wav');
  assert.equal(getSoundPreset('bike-bell').fileName, 'bike_bell.wav');
  assert.equal(getSoundPreset('coffee-pour').fileName, 'coffee_pour.wav');
  assert.equal(getSoundPreset('sparkle-shing').fileName, 'sparkle_shing.wav');
  assert.equal(getSoundPreset('silent').fileName, null);

  assert.equal(
    resolveSmartSoundForItem({
      id: 'door-lock',
      icon: 'lock-closed-outline',
      title: 'Kapıyı kilitledin mi?',
    }),
    'door-lock'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'stove-off',
      icon: 'flame-outline',
      title: 'Ocağı kontrol ettin mi?',
    }),
    'stove-fire'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'weather-cold-jacket',
      icon: 'thermometer-outline',
      title: 'Üstüne bir şey aldın mı?',
      weatherKind: 'cold-evening',
    }),
    'cold-wind'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-car-parked-location',
      icon: 'location-outline',
      title: 'Arabayı park ettiğin yeri hatırlıyor musun?',
    }),
    'car-beep'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-medications',
      icon: 'medkit-outline',
      title: 'İlacını içtin mi?',
    }),
    'pill-shake'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-unplug-iron',
      icon: 'flash-outline',
      title: 'Ütü / saç düzleştirici / kahve makinesi prizden çekili mi?',
    }),
    'power-switch'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-morning-alarm',
      icon: 'alarm-outline',
      title: 'Sabah alarmı kurulu mu?',
    }),
    'timer-ding'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'keys-taken',
      icon: 'key-outline',
      title: 'Anahtarlarını aldın mı?',
    }),
    'keys-jingle'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-feed-pets',
      icon: 'paw-outline',
      title: 'Hayvanlarını besledin mi?',
    }),
    'cat-meow'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'weather-rain-umbrella',
      icon: 'rainy-outline',
      title: 'Şemsiyeni aldın mı?',
      weatherKind: 'rain',
    }),
    'rain-drop'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'wallet-taken',
      icon: 'wallet-outline',
      title: 'Cüzdanını aldın mı?',
    }),
    'card-beep'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-bag-zippers-closed',
      icon: 'bag-handle-outline',
      title: 'Çantanın fermuarları tamamen kapalı mı?',
    }),
    'zipper-zip'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-perfume-deo',
      icon: 'sparkles-outline',
      title: 'Parfüm / deodorant sıktın mı?',
    }),
    'perfume-spritz'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-check-in-message',
      icon: 'chatbubble-ellipses-outline',
      title: 'Sevdiklerine mesaj attın mı?',
    }),
    'message-pop'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'flt-passport-visa',
      icon: 'airplane-outline',
      title: 'Pasaport, vize ve uçuş kartı yanında mı?',
    }),
    'cabin-chime'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'work-headphones',
      icon: 'headset-outline',
      title: 'Kulaklığını aldın mı?',
    }),
    'earbud-connect'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'exm-entry-id',
      icon: 'card-outline',
      title: 'Sınav giriş belgesi ve kimlik yanında mı?',
    }),
    'paper-stamp'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-bike-lock-helmet',
      icon: 'bicycle-outline',
      title: 'Bisiklet kilidi ve kaskın yanında mı?',
    }),
    'bike-bell'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-pet-walk-kit',
      icon: 'paw-outline',
      title: 'Köpek tasması ve yürüyüş kiti yanında mı?',
    }),
    'dog-bark'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-kettle-teapot',
      icon: 'cafe-outline',
      title: 'Çaydanlık / kettle kapalı mı?',
    }),
    'coffee-pour'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-brush-teeth',
      icon: 'sparkles-outline',
      title: 'Dişlerini fırçaladın mı?',
    }),
    'sparkle-shing'
  );
  assert.equal(
    resolveSmartSoundForItem({
      id: 'opt-morning-prayer-intention',
      icon: 'heart-outline',
      title: 'Evden çıkarken duanı / iyi niyetini ettin mi?',
    }),
    'soft-chime'
  );

  // Weather context notification sounds
  assert.equal(resolveSmartSoundForWeatherContext('rain', 'door-lock'), 'rain-drop');
  assert.equal(resolveSmartSoundForWeatherContext('cold-evening', 'door-lock'), 'cold-wind');
  assert.equal(resolveSmartSoundForWeatherContext('wind', 'door-lock'), 'cold-wind');
  assert.equal(resolveSmartSoundForWeatherContext('cold-evening', 'silent'), 'silent');
});

test('incomplete departures are never reassured', () => {
  const now = new Date('2026-11-28T09:00:00.000Z');
  const session = makeSession('p', '2026-11-28T08:58:00.000Z');
  session.missed = buildMissedChecks(sampleScenario.items, {
    'stove-off': { itemId: 'stove-off', checkedAt: now.toISOString() },
  });
  for (const lang of ['tr', 'en'] as const) {
    for (const tone of ['calm', 'friendly', 'troll'] as const) {
      const decision = evaluateGeofenceExit([session], now);
      assert.equal(decision.kind, 'partial');
      const copy = buildGeofenceNotificationCopy(decision, lang, tone);
      assert.match(copy.body, lang === 'tr' ? /Kapıyı kilitledin mi/ : /lock the door/);
      assert.doesNotMatch(copy.body, /hepsi|all /i);
    }
  }
  const snapshot = buildWidgetSnapshot({
    activeScenario: sampleScenario,
    active: {
      scenarioId: sampleScenario.id,
      entries: {},
      completedSessionId: session.id,
      completedAt: session.completedAt,
      lastActiveDate: formatLocalDateKey(now),
    },
    completedSession: session,
    weatherItems: [],
    weatherForecast: null,
    showWeatherHint: false,
    language: 'tr',
    darkTheme: false,
    now,
  });
  assert.notEqual(snapshot.status, 'checked');
  assert.doesNotMatch(snapshot.headline, /✓/);

  // Old records do not know what was missed; bedtime checks are not departures
  assert.equal(evaluateGeofenceExit([{ ...session, missed: undefined }], now).kind, 'remind');
  assert.equal(
    evaluateGeofenceExit([{ ...session, missed: [], scenarioId: 'before-bed' }], now).kind,
    'remind'
  );
});

test('background geofence events merge without losing newer state', () => {
  const base = createInitialState('tr');
  const session = makeSession('g', '2026-11-28T08:00:00.000Z');
  const state = {
    ...base,
    sessions: [session],
    active: { ...base.active, completedSessionId: 'g', completedAt: session.completedAt },
  };
  const enter = (at: string) => [{ type: 'enter' as const, at, outcome: 'reset' as const }];

  const reset = applyGeofenceEvents(state, enter('2026-11-28T17:00:00.000Z'));
  assert.equal(reset.active.completedSessionId, null);
  assert.equal(reset.sessions.length, 1);

  const stale = applyGeofenceEvents(state, enter('2026-11-28T07:00:00.000Z'));
  assert.equal(stale.active.completedSessionId, 'g');
});

test('a forecast is only valid on the day it was fetched', () => {
  const snapshot = buildSimulatedWeatherForecast('rain');
  const day = new Date(snapshot.fetchedAt);
  assert.equal(isForecastForDay(snapshot, day), true);
  day.setDate(day.getDate() + 1);
  assert.equal(isForecastForDay(snapshot, day), false);
});

test('the door closes step by step and shuts only when everything is checked', () => {
  assert.equal(doorOpenness(0, 0), 1);
  assert.equal(doorOpenness(0, 8), 1);
  for (let n = 1; n < 8; n += 1) {
    assert.ok(doorOpenness(n, 8) < doorOpenness(n - 1, 8));
    assert.ok(doorOpenness(n, 8) > 0.2);
  }
  assert.equal(doorOpenness(8, 8), 0);
});

test('wittyCopy rotates distinct jokes per item across seeds, item bumps, weather cards, and notifications', () => {
  const doorItem = sampleScenario.items[0];
  const stoveItem = sampleScenario.items[1];

  // Built-in items rotate to distinct jokes across consecutive seeds & item bumps (TR & EN)
  for (const lang of ['tr', 'en'] as const) {
    const poolSize = getItemJokePoolSize(doorItem.id);
    assert.ok(poolSize >= 4);

    const doorJokes = new Set(
      Array.from({ length: poolSize }, (_, seed) =>
        getWittyItemSubtitle(doorItem, lang, seed, 0)
      )
    );
    assert.equal(doorJokes.size, poolSize);

    // Individual item bump changes just that item's joke
    const before = getWittyItemSubtitle(stoveItem, lang, 10, 0);
    const after = getWittyItemSubtitle(stoveItem, lang, 10, 1);
    assert.notEqual(before, after);

    // Every built-in optional catalog item has its own rotating jokes
    assert.ok(BUILT_IN_OPTIONAL_CATALOG.length >= 38);
    for (const optItem of BUILT_IN_OPTIONAL_CATALOG) {
      assert.notEqual(
        getWittyItemSubtitle(optItem, lang, 0, 0),
        getWittyItemSubtitle(optItem, lang, 1, 0),
        `Expected rotating jokes for ${optItem.id} (${lang})`
      );
    }

    // Weather item preserves forecast prefix while rotating jokes
    const coldForecast = buildSimulatedWeatherForecast('cold-evening');
    const coldItem = deriveWeatherSuggestions(coldForecast)[0];
    const w0 = getWittyItemSubtitle(coldItem, lang, 0, 0);
    const w1 = getWittyItemSubtitle(coldItem, lang, 1, 0);
    assert.match(w0, /8°C/);
    assert.notEqual(w0, w1);

    // Custom item without custom subtitle draws rotating witty lines
    const customEmpty = { id: 'custom_123', subtitle: '', subtitleEn: '' };
    assert.notEqual(
      getWittyItemSubtitle(customEmpty, lang, 0, 0),
      getWittyItemSubtitle(customEmpty, lang, 1, 0)
    );

    // Routine & peace notification copies rotate too
    assert.notEqual(pickWittyRoutineBody(lang, 0), pickWittyRoutineBody(lang, 1));
    assert.notEqual(
      pickWittyPeaceSubtitle(lang, '08:42', 6, 0),
      pickWittyPeaceSubtitle(lang, '08:42', 6, 1)
    );
  }

  // Every built-in & optional item + custom keyword items get relevant emojis
  assert.equal(getItemEmoji(doorItem), '🔐');
  assert.equal(getItemEmoji(stoveItem), '🔥');
  assert.equal(getItemEmoji({ title: 'Kedi maması tamam mı?' }), '🐱');
  assert.equal(getItemEmoji({ title: 'Ütü prizden çekildi mi?' }), '🔌');
  for (const optItem of BUILT_IN_OPTIONAL_CATALOG) {
    assert.ok(getItemEmoji(optItem).length > 0, `Expected emoji for ${optItem.id}`);
  }
});

test('parking location item auto-capture metadata, map URLs, and summary formatting work across platforms', () => {
  const parkingItem = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === PARKING_ITEM_ID);
  assert.ok(parkingItem, 'Expected parking location item in optional catalog');
  assert.equal(isLocationCaptureItem(parkingItem), true);
  assert.equal(getItemEmoji(parkingItem), '🅿️');
  assert.equal(isLocationCaptureItem(sampleScenario.items[0]), false);

  const locWithLabel = {
    latitude: 40.981234,
    longitude: 29.063456,
    label: 'Bağdat Cad., Kadıköy',
    capturedAt: '2026-12-07T18:00:00.000Z',
  };
  assert.equal(formatLocationSummary(locWithLabel), 'Bağdat Cad., Kadıköy');

  const locCoordsOnly = {
    latitude: 40.981234,
    longitude: 29.063456,
    capturedAt: '2026-12-07T18:00:00.000Z',
  };
  assert.equal(formatLocationSummary(locCoordsOnly), '40.98123, 29.06346');

  assert.match(buildParkingMapUrl(locWithLabel, 'ios', 'tr'), /^https:\/\/maps\.apple\.com\/\?ll=40\.981234,29\.063456/);
  assert.match(buildParkingMapUrl(locWithLabel, 'android', 'tr'), /^geo:40\.981234,29\.063456/);
  assert.equal(
    buildParkingMapUrl(locCoordsOnly, 'web', 'tr'),
    'https://www.google.com/maps/search/?api=1&query=40.981234,29.063456'
  );
});

test('medication item reminder supports hourly interval and daily times with TR/EN badge and copy', () => {
  const medItem = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === MEDICATION_ITEM_ID);
  assert.ok(medItem, 'Expected medication item in optional catalog');
  assert.equal(isReminderSupportedItem(medItem), true);
  assert.equal(getItemEmoji(medItem), '💊');
  assert.equal(isReminderSupportedItem(sampleScenario.items[0]), false);

  // Interval mode badge & next trigger
  const now = new Date(2026, 11, 7, 10, 0, 0);
  const intervalCfg = {
    ...createDefaultItemReminder(MEDICATION_ITEM_ID),
    enabled: true,
    mode: 'interval' as const,
    intervalHours: 6,
    note: 'Vitamin D',
  };
  assert.equal(formatReminderBadge(intervalCfg, 'tr'), 'Her 6 saatte · Vitamin D');
  assert.equal(formatReminderBadge(intervalCfg, 'en'), 'Every 6h · Vitamin D');
  const nextInt = computeNextReminderDate(intervalCfg, now)!;
  assert.equal(nextInt.getHours(), 16);

  // Daily mode badge, custom HH:MM normalization & rollover to next day
  assert.equal(normalizeTimeHHMM('8:30'), '08:30');
  assert.equal(normalizeTimeHHMM('21.05'), '21:05');
  assert.equal(normalizeTimeHHMM('25:99'), null);

  const dailyCfg = {
    ...createDefaultItemReminder(MEDICATION_ITEM_ID),
    enabled: true,
    mode: 'daily' as const,
    dailyTimes: ['09:00', '21:00'],
  };
  assert.equal(formatReminderBadge(dailyCfg, 'tr'), '09:00 · 21:00');
  const nextSameDay = computeNextReminderDate(dailyCfg, now)!;
  assert.equal(nextSameDay.getDate(), 7);
  assert.equal(nextSameDay.getHours(), 21);

  const lateNight = new Date(2026, 11, 7, 22, 30, 0);
  const nextTomorrow = computeNextReminderDate(dailyCfg, lateNight)!;
  assert.equal(nextTomorrow.getDate(), 8);
  assert.equal(nextTomorrow.getHours(), 9);

  // Rotating witty notification copy
  const c0 = pickMedicationReminderCopy('tr', 'friendly', 'Antibiyotik', 0);
  const c1 = pickMedicationReminderCopy('tr', 'friendly', 'Antibiyotik', 1);
  assert.match(c0.title, /Antibiyotik/);
  assert.notEqual(c0.body, c1.body);
});

test('cross-cultural catalog, 13 scenarios, countdowns, quick check-in messages, and Worry Report Card work cleanly', () => {
  // 80+ optional items & 13 built-in scenarios all have rotating jokes & emojis
  assert.ok(BUILT_IN_OPTIONAL_CATALOG.length >= 80);
  assert.equal(DEFAULT_SCENARIOS[0].name, 'Günlük');
  assert.equal(
    isQuickMessageItem(
      BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-night-safe-return')!
    ),
    true
  );
  assert.equal(
    isQuickMessageItem(
      BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-birthday-anniversary')!
    ),
    true
  );
  assert.equal(
    isCountdownSupportedItem(
      BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-wet-laundry')!
    ),
    true
  );
  assert.equal(
    resolveSmartSoundForItem(
      BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-hair-styler-unplugged')!
    ),
    'power-switch'
  );
  assert.equal(
    resolveSmartSoundForItem(
      BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-candle-incense')!
    ),
    'stove-fire'
  );
  assert.equal(DEFAULT_SCENARIOS.length, 13);
  for (const sc of DEFAULT_SCENARIOS) {
    for (const item of sc.items) {
      assert.ok(getItemEmoji(item).length > 0, `Missing emoji for ${item.id}`);
      assert.notEqual(
        getWittyItemSubtitle(item, 'tr', 0, 0),
        getWittyItemSubtitle(item, 'tr', 1, 0),
        `Expected rotating TR jokes for ${item.id}`
      );
      assert.notEqual(
        getWittyItemSubtitle(item, 'en', 0, 0),
        getWittyItemSubtitle(item, 'en', 1, 0),
        `Expected rotating EN jokes for ${item.id}`
      );
    }
  }
  for (const item of BUILT_IN_OPTIONAL_CATALOG) {
    assert.ok(getItemEmoji(item).length > 0, `Missing emoji for ${item.id}`);
    assert.notEqual(
      getWittyItemSubtitle(item, 'tr', 0, 0),
      getWittyItemSubtitle(item, 'tr', 1, 0),
      `Expected rotating TR jokes for ${item.id}`
    );
    assert.notEqual(
      getWittyItemSubtitle(item, 'en', 0, 0),
      getWittyItemSubtitle(item, 'en', 1, 0),
      `Expected rotating EN jokes for ${item.id}`
    );
  }

  // Appliance countdown logic
  assert.equal(isCountdownSupportedItem({ id: 'stove-off' }), true);
  assert.equal(isCountdownSupportedItem({ id: 'opt-appliances-off' }), true);
  assert.equal(isCountdownSupportedItem({ id: 'door-lock' }), false);

  const nowMs = Date.UTC(2026, 11, 7, 12, 0, 0);
  const timer = {
    itemId: 'stove-off',
    label: 'Ocak',
    durationMinutes: 15,
    endsAt: new Date(nowMs + 125_000).toISOString(),
  };
  assert.equal(getRemainingCountdownMs(timer, nowMs), 125_000);
  assert.equal(formatCountdownRemaining(125_000, 'tr'), '02:05');
  assert.equal(formatCountdownRemaining(0, 'tr'), 'Süre doldu!');

  // Quick check-in WhatsApp & SMS links (with Turkish 05XX normalization)
  assert.equal(isQuickMessageItem({ id: 'opt-check-in-message' }), true);
  assert.equal(normalizePhoneForWhatsApp('0532 123 45 67'), '905321234567');
  const tplsTr = getQuickMessageTemplates('tr', 'Anne');
  assert.equal(tplsTr.length, 4);
  assert.match(tplsTr[0].text, /Anne/);
  assert.match(
    buildWhatsAppUrl('0532 123 45 67', 'Evden çıktım'),
    /^https:\/\/wa\.me\/905321234567\?text=/
  );
  assert.match(buildSmsUrl('05321234567', 'Vardım', 'ios'), /^sms:05321234567&body=/);

  // Worry Report Card ("Kaygı Karnesi")
  const emptyReport = computeWorryReportCard([], null, 'tr');
  assert.equal(emptyReport.totalWorriesSilenced, 0);
  assert.match(emptyReport.rankTitle, /Çaylak/);

  const s1 = makeSession('r1', '2026-12-07T08:30:00.000Z', 'file:///door.jpg');
  const s2 = makeSession('r2', '2026-12-07T14:30:00.000Z');
  const report = computeWorryReportCard(
    [s1, s2],
    { latitude: 41.0, longitude: 29.0, capturedAt: '2026-12-07T08:30:00.000Z' },
    'tr'
  );
  assert.equal(report.totalWorriesSilenced, 4);
  assert.equal(report.parkingSavesCount, 1);
  assert.equal(report.topPhotoWorry?.itemId, 'door-lock');
  assert.ok(report.highlights.length >= 2);
});

test('v5 promoted critical items and interactive critical overrides work across scenarios and catalog', () => {
  assert.equal(PROMOTED_CRITICAL_V5_IDS.length, 14);
  const allById = new Map<string, { id: string; isCritical: boolean }>();
  for (const sc of DEFAULT_SCENARIOS) {
    for (const it of sc.items) allById.set(it.id, it);
  }
  for (const it of BUILT_IN_OPTIONAL_CATALOG) {
    allById.set(it.id, it);
  }
  for (const id of PROMOTED_CRITICAL_V5_IDS) {
    const found = allById.get(id);
    assert.ok(found, `Promoted critical item missing: ${id}`);
    assert.equal(found.isCritical, true, `Expected ${id} to default to isCritical=true`);
  }

  // Override critical OFF and ON
  const keysItem = allById.get('keys-taken')!;
  const perfumeItem = BUILT_IN_OPTIONAL_CATALOG.find((i) => i.id === 'opt-perfume-deo')!;
  assert.equal(resolveEffectiveCritical(keysItem, undefined), true);
  assert.equal(resolveEffectiveCritical(keysItem, { 'keys-taken': false }), false);
  assert.equal(resolveEffectiveCritical(perfumeItem, undefined), false);
  assert.equal(resolveEffectiveCritical(perfumeItem, { 'opt-perfume-deo': true }), true);

  // applyItemCriticalToScenarios updates existing scenario items cleanly
  const toggledOff = applyItemCriticalToScenarios(DEFAULT_SCENARIOS, 'keys-taken', false);
  assert.equal(
    toggledOff[0].items.find((i) => i.id === 'keys-taken')?.isCritical,
    false
  );

  // toggleCatalogItemInScenario honors criticalOverride when enabling a catalog item
  const withPerfumeCritical = toggleCatalogItemInScenario(
    DEFAULT_SCENARIOS[0],
    perfumeItem,
    true,
    true
  );
  const addedPerfume = withPerfumeCritical.items.find((i) => i.id === 'opt-perfume-deo');
  assert.equal(addedPerfume?.enabled, true);
  assert.equal(addedPerfume?.isCritical, true);
});

test('extended weather alerts and live smart context engine trigger accurately with jokes, emojis, and sounds', () => {
  // Extended weather cards: rain laundry, storm, freeze, temp-swing, heat car, pollen
  const rainItems = deriveWeatherSuggestions(buildSimulatedWeatherForecast('rain'));
  assert.ok(rainItems.some((i) => i.id === 'weather-rain-laundry'));

  const stormItems = deriveWeatherSuggestions(buildSimulatedWeatherForecast('storm'));
  const stormCard = stormItems.find((i) => i.id === 'weather-storm-plugs');
  assert.ok(stormCard);
  assert.equal(stormCard.isCritical, true);
  assert.equal(resolveSmartSoundForItem(stormCard), 'rain-drop');

  const freezeItems = deriveWeatherSuggestions(buildSimulatedWeatherForecast('freeze'));
  const freezeCard = freezeItems.find((i) => i.id === 'weather-freeze-alert');
  assert.ok(freezeCard);
  assert.equal(freezeCard.isCritical, true);
  assert.equal(resolveSmartSoundForItem(freezeCard), 'cold-wind');

  const swingItems = deriveWeatherSuggestions(buildSimulatedWeatherForecast('temp-swing'));
  assert.ok(swingItems.some((i) => i.id === 'weather-temp-swing'));

  const sunItems = deriveWeatherSuggestions(buildSimulatedWeatherForecast('sun'));
  assert.ok(sunItems.some((i) => i.id === 'weather-heat-car'));

  const pollenItems = deriveWeatherSuggestions(buildSimulatedWeatherForecast('pollen'));
  const pollenCard = pollenItems.find((i) => i.id === 'weather-pollen-alert');
  assert.ok(pollenCard);
  assert.equal(resolveSmartSoundForItem(pollenCard), 'pill-shake');

  // Smart live context triggers
  assert.equal(formatSunsetHHMM('2026-12-08T17:38'), '17:38');

  // Sunday evening, month-end, low battery, sunset approaching, stale parking, tomorrow rain
  const sundayMonthEnd = new Date(2026, 10, 29, 18, 15, 0); // Sun Nov 29, 2026 18:15 (1 day left in Nov)
  const smartAlerts = deriveSmartContextAlerts({
    now: sundayMonthEnd,
    batteryPercent: 24,
    isCharging: false,
    forecast: {
      ...buildSimulatedWeatherForecast('rain'),
      sunsetIso: '2026-11-29T17:45',
      tomorrowPrecipProbabilityMax: 80,
    },
    activeScenarioId: 'daily-departure',
    lastParkedLocation: {
      latitude: 41.01,
      longitude: 28.98,
      capturedAt: new Date(sundayMonthEnd.getTime() - 12 * 3_600_000).toISOString(),
    },
  });
  const ids = smartAlerts.map((a) => a.id);
  assert.ok(ids.includes('smart-battery-low'));
  assert.ok(ids.includes('smart-sunset-approaching'));
  assert.ok(ids.includes('smart-sunday-evening'));
  assert.ok(ids.includes('smart-month-end-bills'));
  assert.ok(ids.includes('smart-stale-parking'));
  assert.ok(ids.includes('smart-tomorrow-rain'));

  // Low battery <= 25% becomes critical & plays power-switch; charging suppresses it
  const batteryAlert = smartAlerts.find((a) => a.id === 'smart-battery-low')!;
  assert.equal(batteryAlert.isCritical, true);
  assert.equal(resolveSmartSoundForItem(batteryAlert), 'power-switch');

  const chargingAlerts = deriveSmartContextAlerts({
    now: new Date(2026, 10, 15, 11, 0, 0),
    batteryPercent: 20,
    isCharging: true,
    forecast: null,
    activeScenarioId: 'daily-departure',
    lastParkedLocation: null,
  });
  assert.ok(!chargingAlerts.some((a) => a.id === 'smart-battery-low'));

  // Late night fires at 23:10 on daily-departure, suppressed on before-bed
  const lateNightAlerts = deriveSmartContextAlerts({
    now: new Date(2026, 10, 15, 23, 10, 0),
    batteryPercent: 80,
    isCharging: false,
    forecast: null,
    activeScenarioId: 'daily-departure',
    lastParkedLocation: null,
  });
  assert.ok(lateNightAlerts.some((a) => a.id === 'smart-late-night'));

  const bedScenarioAlerts = deriveSmartContextAlerts({
    now: new Date(2026, 10, 15, 23, 10, 0),
    batteryPercent: 80,
    isCharging: false,
    forecast: null,
    activeScenarioId: 'before-bed',
    lastParkedLocation: null,
  });
  assert.ok(!bedScenarioAlerts.some((a) => a.id === 'smart-late-night'));

  // All dynamic alerts have vibrant emojis and rotating TR/EN jokes
  const allDynamic = [
    ...rainItems,
    ...stormItems,
    ...freezeItems,
    ...swingItems,
    ...sunItems,
    ...pollenItems,
    ...smartAlerts,
    ...lateNightAlerts,
  ];
  for (const item of allDynamic) {
    assert.ok(getItemEmoji(item).length > 0, `Missing emoji for ${item.id}`);
    assert.notEqual(
      getWittyItemSubtitle(item, 'tr', 0, 0),
      getWittyItemSubtitle(item, 'tr', 1, 0),
      `Expected rotating TR joke for ${item.id}`
    );
    assert.notEqual(
      getWittyItemSubtitle(item, 'en', 0, 0),
      getWittyItemSubtitle(item, 'en', 1, 0),
      `Expected rotating EN joke for ${item.id}`
    );
  }
});

test('partitionDynamicAlerts prioritizes critical live alerts and backupLogic round-trips safely', () => {
  const w1 = {
    id: 'w1',
    title: 'Normal weather',
    subtitle: '',
    pastLabel: '',
    icon: 'umbrella-outline' as const,
    isCritical: false,
    enabled: true,
    isWeatherSuggestion: true,
  };
  const w2 = {
    id: 'w2',
    title: 'Critical freeze',
    subtitle: '',
    pastLabel: '',
    icon: 'snow-outline' as const,
    isCritical: true,
    enabled: true,
    isWeatherSuggestion: true,
  };
  const s1 = {
    id: 's1',
    title: 'Normal battery',
    subtitle: '',
    pastLabel: '',
    icon: 'battery-charging-outline' as const,
    isCritical: false,
    enabled: true,
    isSmartAlert: true,
  };
  const s2 = {
    id: 's2',
    title: 'Critical late night',
    subtitle: '',
    pastLabel: '',
    icon: 'moon-outline' as const,
    isCritical: true,
    enabled: true,
    isSmartAlert: true,
  };

  const part = partitionDynamicAlerts([w1, w2], [s1, s2], 2);
  assert.deepEqual(
    part.visible.map((i) => i.id),
    ['w2', 's2']
  );
  assert.deepEqual(
    part.overflow.map((i) => i.id),
    ['w1', 's1']
  );

  // Backup serialize + parse round-trip
  const initial = createInitialState('tr');
  initial.preferences.userName = 'Şuayb';
  initial.sessions = [makeSession('b1', '2026-12-08T08:00:00.000Z')];
  initial.active.entries['opt-car-parked-location'] = {
    itemId: 'opt-car-parked-location',
    checkedAt: '2026-12-08T08:01:00.000Z',
    locationStatus: 'capturing',
  };

  const json = serializeAppBackup(initial);
  assert.match(json, new RegExp(BACKUP_FORMAT_ID));

  const restored = parseAppBackup(json, createInitialState('tr'));
  assert.equal(restored.ok, true);
  assert.equal(restored.summary?.scenariosCount, 13);
  assert.equal(restored.summary?.sessionsCount, 1);
  assert.equal(restored.state?.preferences.userName, 'Şuayb');
  assert.equal(
    restored.state?.active.entries['opt-car-parked-location']?.locationStatus,
    undefined
  );

  // Invalid inputs fail safely without throwing
  assert.equal(parseAppBackup('', createInitialState('tr')).errorCode, 'empty');
  assert.equal(
    parseAppBackup('{not json', createInitialState('tr')).errorCode,
    'invalid-json'
  );
  assert.equal(
    parseAppBackup('{"hello":"world"}', createInitialState('tr')).errorCode,
    'invalid-schema'
  );
});

test('all 9 global LTR locales provide complete cultural transcreation, rotating jokes, hidden-item filtering, and °C/°F formatting', () => {
  assert.equal(SUPPORTED_LANGUAGES.length, 9);

  const canonicalScenarioIds = DEFAULT_SCENARIOS.map((s) => s.id);
  const canonicalItemIds = new Set<string>([
    ...DEFAULT_SCENARIOS.flatMap((s) => s.items.map((i) => i.id)),
    ...BUILT_IN_OPTIONAL_CATALOG.map((i) => i.id),
  ]);
  const trollContexts = ['rain', 'cold-evening', 'wind', 'sun', 'inactive'] as const;

  for (const meta of SUPPORTED_LANGUAGES) {
    const lang = meta.code;
    const pack = getLocalePack(lang);

    assert.ok(pack.ui.appName.trim().length > 0, `Empty appName for ${lang}`);
    assert.equal(
      pack.ui.weekdaysShort.length,
      7,
      `Expected 7 short weekdays for ${lang}`
    );

    // All 13 built-in scenarios localized
    for (const scId of canonicalScenarioIds) {
      assert.ok(
        pack.scenarios[scId] && pack.scenarios[scId].trim().length > 0,
        `Missing scenario ${scId} in ${lang}`
      );
    }

    // All static built-in & optional items localized with >= 3 distinct jokes
    for (const itemId of canonicalItemIds) {
      const entry = pack.items[itemId];
      assert.ok(entry, `Missing item ${itemId} in ${lang}`);
      assert.ok(entry.title.trim().length > 0, `Empty title for ${itemId} in ${lang}`);
      assert.ok(
        entry.pastLabel.trim().length > 0,
        `Empty pastLabel for ${itemId} in ${lang}`
      );
      const uniqueJokes = new Set(entry.jokes.map((j) => j.trim()).filter(Boolean));
      assert.ok(
        uniqueJokes.size >= 3,
        `Expected >= 3 distinct jokes for ${itemId} in ${lang}, got ${uniqueJokes.size}`
      );
    }

    for (const { id } of NOTIFICATION_SOUND_PRESETS) {
      const sound = pack.sounds[id];
      assert.ok(
        sound?.label.trim() && sound.shortLabel.trim() && sound.desc.trim(),
        `Incomplete sound ${id} in ${lang}`
      );
    }

    // All 5 troll contexts populated
    for (const ctx of trollContexts) {
      assert.ok(
        pack.trollPools[ctx].length >= 3,
        `Expected >= 3 troll entries for ${ctx} in ${lang}`
      );
      const picked = pickTrollNotification(ctx, lang, 0);
      assert.ok(picked.title.length > 0 && picked.body.length > 0);
    }

    // Dynamic weather, smart alerts, quick messages & widget snapshot work cleanly
    const weatherCards = deriveWeatherSuggestions(
      buildSimulatedWeatherForecast('rain'),
      [],
      lang,
      'C'
    );
    assert.ok(weatherCards.length >= 2, `Expected rain weather cards for ${lang}`);
    const quickTpls = getQuickMessageTemplates(lang, 'Alex');
    assert.equal(quickTpls.length, 4, `Expected 4 quick templates for ${lang}`);
  }

  // Cultural filtering checks (shoes-off vs shoes-on, Bayram/holiday relevance)
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'tr'), true);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'de'), true);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'ja'), true);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'ko'), true);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'es'), false);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'fr'), false);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'it'), false);
  assert.equal(isItemRelevantForLanguage('opt-clean-socks', 'pt'), false);

  assert.equal(isItemRelevantForLanguage('opt-holiday-cash-treats', 'tr'), true);
  assert.equal(isItemRelevantForLanguage('opt-holiday-cash-treats', 'ja'), true);
  assert.equal(isItemRelevantForLanguage('opt-holiday-cash-treats', 'ko'), true);
  assert.equal(isItemRelevantForLanguage('opt-holiday-cash-treats', 'en'), false);
  assert.equal(isItemRelevantForLanguage('opt-holiday-cash-treats', 'de'), false);

  // Authentic cultural transcreation spot-checks
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-stosslueften-window', title: '' }, 'de'),
    /Stoßlüften/i
  );
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-transit-card', title: '' }, 'de'),
    /Deutschlandticket/i
  );
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-transit-card', title: '' }, 'ja'),
    /Suica/i
  );
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-heater-combi', title: '' }, 'ko'),
    /보일러/
  );
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-kettle-teapot', title: '' }, 'it'),
    /moka/i
  );
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-transit-card', title: '' }, 'fr'),
    /Navigo/i
  );
  assert.match(
    resolveLocalizedItemTitle({ id: 'opt-transit-card', title: '' }, 'pt'),
    /Bilhete Único/i
  );
  assert.equal(
    resolveLocalizedScenarioName({ id: 'daily-departure', name: 'Günlük' }, 'ja'),
    getLocalePack('ja').scenarios['daily-departure']
  );

  // Locale & temperature unit auto-detection + °C ↔ °F conversion
  assert.equal(detectSupportedLanguage('de-AT'), 'de');
  assert.equal(detectSupportedLanguage('pt-BR'), 'pt');
  assert.equal(detectSupportedLanguage('ja-JP'), 'ja');
  assert.equal(detectSupportedLanguage('ko-KR'), 'ko');
  assert.equal(detectSupportedLanguage('es-MX'), 'es');
  assert.equal(detectSupportedLanguage('fr-CA'), 'fr');
  assert.equal(detectSupportedLanguage('it-CH'), 'it');
  assert.equal(detectSupportedLanguage('tr-TR'), 'tr');
  assert.equal(detectSupportedLanguage('ar-SA'), 'en');
  assert.equal(detectDefaultTemperatureUnit('US'), 'F');
  assert.equal(detectDefaultTemperatureUnit('TR'), 'C');
  assert.equal(convertTempFromC(0, 'F'), 32);
  assert.equal(convertTempFromC(20, 'F'), 68);
  assert.equal(formatTemperature(20, 'F'), '68°F');

  const coldF = deriveWeatherSuggestions(
    buildSimulatedWeatherForecast('cold-evening'),
    [],
    'en',
    'F'
  );
  assert.ok(coldF.some((i) => i.subtitle.includes('°F')));
});

test('audit fixes: sound conflict overrides, multilingual custom sounds, search I/ß normalization, international phone handling, °F trolls, user-edited overrides, and duplicate twin shadowing', () => {
  // 1. All 12 fixed multi-concept sound overrides
  assert.equal(resolveSmartSoundForItem({ id: 'evt-ticket-qr', icon: 'card-outline', title: 'Etkinlik bileti / telefon şarjı' }), 'card-beep');
  assert.equal(resolveSmartSoundForItem({ id: 'evt-spare-shoes', icon: 'bag-handle-outline', title: 'Yedek ayakkabı arabada' }), 'zipper-zip');
  assert.equal(resolveSmartSoundForItem({ id: 'evt-outfit-ironed', icon: 'shirt-outline', title: 'Kıyafet ütülü' }), 'sparkle-shing');
  assert.equal(resolveSmartSoundForItem({ id: 'evt-gift-tag', icon: 'sparkles-outline', title: 'Hediye kart yazıldı mı' }), 'sparkle-shing');
  assert.equal(resolveSmartSoundForItem({ id: 'doc-appointment', icon: 'location-outline', title: 'Randevu ve otopark' }), 'paper-stamp');
  assert.equal(resolveSmartSoundForItem({ id: 'opt-courier-neighbor-code', icon: 'mail-outline', title: 'Kurye kapı kodu' }), 'door-knock');
  assert.equal(resolveSmartSoundForItem({ id: 'flt-home-lock', icon: 'lock-closed-outline', title: 'Ev prizleri ve kapı kilitli' }), 'door-lock');
  assert.equal(resolveSmartSoundForItem({ id: 'beach-faucet-door', icon: 'lock-closed-outline', title: 'Bahçe musluğu, klima ve kapı' }), 'door-lock');
  assert.equal(resolveSmartSoundForItem({ id: 'trip-water', icon: 'water-outline', title: 'Su vanası ve pencereler' }), 'rain-drop');
  assert.equal(resolveSmartSoundForItem({ id: 'opt-balcony-laundry', icon: 'shirt-outline', title: 'Balkondaki çamaşır güvende mi' }), 'cold-wind');
  assert.equal(resolveSmartSoundForItem({ id: 'bike-firstaid', icon: 'medkit-outline', title: 'Yara bandı / mini ilk yardım' }), 'zipper-zip');
  assert.equal(resolveSmartSoundForItem({ id: 'opt-pet-safety', icon: 'paw-outline', title: 'Pencere evcil dostun için güvenli mi' }), 'cat-meow');

  // 2. Multilingual custom item smart sounds
  assert.equal(resolveSmartSoundForItem({ id: 'custom_1', icon: 'checkmark-circle-outline', title: 'Herd aus?' }), 'stove-fire');
  assert.equal(resolveSmartSoundForItem({ id: 'custom_2', icon: 'checkmark-circle-outline', title: 'Suica持った？' }), 'card-beep');
  assert.equal(resolveSmartSoundForItem({ id: 'custom_3', icon: 'checkmark-circle-outline', title: '보일러 껐어?' }), 'stove-fire');
  assert.equal(resolveSmartSoundForItem({ id: 'custom_4', icon: 'checkmark-circle-outline', title: 'Moka spenta?' }), 'coffee-pour');

  // 3. Accent/case-safe search across TR, EN, DE, FR
  assert.equal(normalizeSearchText('IRON'), 'iron');
  assert.equal(normalizeSearchText('İSTANBULKART'), 'istanbulkart');
  assert.equal(normalizeSearchText('Stoßlüften'), 'stossluften');
  assert.equal(matchesSearchQuery('stossluften', ['Stoßlüften beendet & Fenster zu?']), true);
  assert.equal(matchesSearchQuery('IRON', ['Unplug iron']), true);

  // 4. International WhatsApp phone normalization does not hijack non-TR 05XX numbers
  assert.equal(normalizePhoneForWhatsApp('0532 123 45 67', 'tr'), '905321234567');
  assert.equal(normalizePhoneForWhatsApp('050-1234-5678', 'ja'), '05012345678');
  assert.equal(normalizePhoneForWhatsApp('512-555-0199', 'en'), '5125550199');

  // 5. User-edited items override LocalePack in every language
  const edited = {
    id: 'door-lock',
    title: 'Kellertür abgeschlossen?',
    subtitle: 'Nicht vergessen!',
    pastLabel: 'Kellertür zu',
    isUserEdited: true,
  };
  assert.equal(resolveLocalizedItemTitle(edited, 'de'), 'Kellertür abgeschlossen?');
  assert.equal(resolveLocalizedItemSubtitle(edited, 'de'), 'Nicht vergessen!');
  assert.equal(resolveLocalizedPastLabel(edited, 'de'), 'Kellertür zu');
  assert.equal(getWittyItemSubtitle(edited, 'de', 0, 0), 'Nicht vergessen!');

  // 6. Scenario-twin optional deduplication
  const specialEvent = DEFAULT_SCENARIOS.find((s) => s.id === 'special-event')!;
  const shadowed = getShadowedCatalogIdsForScenario(specialEvent.items);
  assert.equal(shadowed.has('opt-event-gift-envelope'), true);
  assert.equal(shadowed.has('opt-event-ticket-qr'), true);

  // 7. Troll notifications respect °F temperature unit
  const coldFc = buildSimulatedWeatherForecast('cold-evening');
  const enTrollF = pickTrollNotification('cold-evening', 'en', coldFc, 0, 'F');
  assert.match(enTrollF.body, /46°F/);

  // 8. Extra locale runtime copy + initial state defaults work for all 9 languages
  for (const { code } of SUPPORTED_LANGUAGES) {
    const extra = getExtraLocaleCopy(code);
    assert.ok(extra.myHomeLabel.length > 0 && extra.banners.welcomeHomeTitle.length > 0);
    assert.ok(extra.quickCheckInModal.phonePlaceholder.length > 0);
    assert.ok(extra.streakUnitSingular.length > 0);
  }
  const deInit = createInitialState('de');
  assert.equal(deInit.homeLocation.label, 'Zuhause');
  assert.equal(deInit.routines[0].label, 'Morgen-Check');
});
