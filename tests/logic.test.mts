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
import { createInitialState } from '../src/domain/defaults.ts';
import { buildWidgetSnapshot } from '../src/domain/widgetLogic.ts';
import {
  BUILT_IN_OPTIONAL_CATALOG,
  isCatalogItemEnabledInScenario,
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
} from '../src/domain/soundCatalog.ts';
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

test('notification sound catalog maps door, keys, pets, and rain to distinct sound presets', () => {
  assert.equal(NOTIFICATION_SOUND_PRESETS.length, 7);
  assert.equal(getSoundPreset('door-lock').fileName, 'door_lock.wav');
  assert.equal(getSoundPreset('cat-meow').fileName, 'cat_meow.wav');
  assert.equal(getSoundPreset('keys-jingle').fileName, 'keys_jingle.wav');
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
    'soft-chime'
  );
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
