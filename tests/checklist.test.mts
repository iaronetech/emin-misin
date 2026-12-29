import assert from 'node:assert/strict';
import test from 'node:test';
import { createInitialState, DEFAULT_SCENARIOS } from '../src/domain/defaults.ts';
import {
  buildCheckEvents,
  buildMissedChecks,
  computePeaceStats,
  formatMissedTitles,
  getChecklistItems,
  getLocalizedPastLabel,
  hasUnsavedChecks,
} from '../src/domain/logic.ts';
import { computeWorryReportCard, getRemainingCountdownMs } from '../src/domain/smartFeaturesLogic.ts';
import { deriveSmartContextAlerts, partitionDynamicAlerts } from '../src/domain/smartContextLogic.ts';
import { buildSimulatedWeatherForecast, deriveWeatherSuggestions } from '../src/domain/weatherLogic.ts';
import { buildWidgetSnapshot } from '../src/domain/widgetLogic.ts';
import { SUPPORTED_LANGUAGES } from '../src/i18n/languages.ts';
import { getLocalePack } from '../src/i18n/localeRegistry.ts';
import type { CheckSession, ChecklistItem } from '../src/types/models.ts';

const now = new Date(2026, 5, 3, 12);
const checkedAt = now.toISOString();
const initial = createInitialState();
const door = DEFAULT_SCENARIOS[0].items[0];
const entriesFor = (items: ChecklistItem[]) =>
  Object.fromEntries(items.map(({ id }) => [id, { itemId: id, checkedAt }]));

test('all localized scenarios use the same controls in history and the widget', () => {
  for (const { code: language } of SUPPORTED_LANGUAGES) {
    for (const scenario of DEFAULT_SCENARIOS) {
      const expected = scenario.items.filter(
        (item) => item.enabled && !getLocalePack(language).hiddenItemIds.includes(item.id)
      );
      const entries = entriesFor(expected);
      const items = getChecklistItems(scenario, language);
      assert.deepEqual(buildMissedChecks(items, entries), []);
      assert.equal(buildCheckEvents(items, entries, () => 'event').length, expected.length);
      const widget = buildWidgetSnapshot({
        activeScenario: scenario,
        active: { ...initial.active, scenarioId: scenario.id, entries },
        completedSession: null, weatherItems: [], weatherForecast: null, showWeatherHint: false,
        language, darkTheme: false, now,
      });
      assert.equal(widget.totalCount, expected.length);
      assert.equal(widget.checkedCount, expected.length);
      if (language === 'fr' && scenario.id === 'visiting-nightout') {
        assert.equal(expected.length, 3);
        assert.ok(!items.some((item) => item.id === 'visit-socks'));
      }
    }
  }
});

test('collapsed alerts still contribute to totals and are shown before a partial save', () => {
  const alerts = deriveWeatherSuggestions(buildSimulatedWeatherForecast('storm'));
  const { visible, overflow } = partitionDynamicAlerts(alerts, [], 2);
  assert.ok(overflow.length > 0);
  const daily = DEFAULT_SCENARIOS[0];
  const items = getChecklistItems(daily, 'tr', alerts);
  const entries = entriesFor([...getChecklistItems(daily, 'tr'), ...visible]);
  const missed = buildMissedChecks(items, entries);
  assert.deepEqual(missed.map((item) => item.itemId).sort(), overflow.map((item) => item.id).sort());
  assert.equal(buildCheckEvents(items, entries, () => 'event').length + missed.length, items.length);
  assert.deepEqual(buildMissedChecks(items, entriesFor(items)), []);
});

test('departure summaries retain localized weather and smart alerts after saving', () => {
  const alerts = [
    ...deriveWeatherSuggestions(buildSimulatedWeatherForecast('storm'), [], 'de'),
    ...deriveSmartContextAlerts({
      now, batteryPercent: 5, isCharging: false, forecast: null, activeScenarioId: 'daily-departure',
      lastParkedLocation: null, language: 'de',
    }),
  ];
  assert.ok(alerts.some((item) => item.isWeatherSuggestion));
  assert.ok(alerts.some((item) => item.isSmartAlert));
  for (const item of alerts) {
    const [event] = buildCheckEvents([item], entriesFor([item]), () => 'event');
    const partial: CheckSession = {
      id: 's', scenarioId: 'daily-departure', scenarioName: 'Alltag', completedAt: checkedAt,
      events: [], missed: buildMissedChecks([item], {}),
    };
    assert.equal(getLocalizedPastLabel(event, 'de'), item.pastLabel);
    assert.equal(formatMissedTitles(partial, 'de'), item.title);
    assert.equal(getLocalizedPastLabel(event, 'en'), item.pastLabelEn);
    assert.equal(formatMissedTitles(partial, 'en'), item.titleEn);
  }
});

test('user edits survive serialization, language switches and both completed and missed events', () => {
  const edited = { ...door, isUserEdited: true, title: 'Pencere kapalı mı?', pastLabel: 'Pencere kapatıldı' };
  const session: CheckSession = JSON.parse(JSON.stringify({
    id: 'session', scenarioId: 'daily-departure', scenarioName: 'Günlük', completedAt: checkedAt,
    events: buildCheckEvents([edited], entriesFor([edited]), () => 'e1'),
    missed: [],
  }));
  const partial = { ...session, missed: buildMissedChecks([edited], {}) };
  for (const { code } of SUPPORTED_LANGUAGES) {
    assert.equal(getLocalizedPastLabel(session.events[0], code), edited.pastLabel);
    assert.equal(formatMissedTitles(partial, code), edited.title);
    assert.equal(computeWorryReportCard([session], null, code).topWorry?.title, edited.title);
  }
});

test('switching or adding scenarios requires confirmation for unsaved checks and photos only', () => {
  assert.equal(hasUnsavedChecks(initial.active), false);
  const entry = { itemId: door.id, checkedAt, photoUri: 'proof.jpg' };
  const draft = { ...initial.active, entries: { [door.id]: entry } };
  assert.equal(hasUnsavedChecks(draft), true);
  assert.equal(hasUnsavedChecks({ ...draft, completedSessionId: 'saved' }), false);
});

test('a stale first clock tick cannot display longer than the timer duration', () => {
  const timer = { itemId: 'stove-off', label: 'Ocak', durationMinutes: 5, endsAt: checkedAt };
  assert.equal(getRemainingCountdownMs(timer, now.getTime() - 60 * 60_000), 5 * 60_000);
  assert.equal(getRemainingCountdownMs(timer, now.getTime() - 30_000), 30_000);
});

test('partial and old unknown records retain proof counts without earning a streak or praise', () => {
  const events = buildCheckEvents([door], entriesFor([door]), () => 'e');
  events[0].photoUri = 'proof.jpg';
  const legacy = { id: 'old', scenarioId: 'daily-departure', scenarioName: 'Günlük', completedAt: checkedAt, events };
  const partial = { ...legacy, id: 'partial', missed: buildMissedChecks([DEFAULT_SCENARIOS[0].items[1]], {}) };
  const history = [legacy, partial];
  assert.deepEqual(computePeaceStats(history, now), {
    totalDepartures: 0, partialDepartures: 1, todayDepartures: 0, currentStreakDays: 0,
    totalChecks: 2, photoProofsCount: 2,
  });
  assert.equal(computeWorryReportCard(history, null, 'tr').topWorry, null);
  assert.equal(computeWorryReportCard(history, null, 'tr').totalWorriesSilenced, 0);
  const withComplete = [...history, { ...legacy, id: 'complete', missed: [] }];
  assert.equal(computePeaceStats(withComplete, now).currentStreakDays, 1);
  assert.equal(computeWorryReportCard(withComplete, null, 'tr').totalDepartures, 1);
  assert.equal(buildWidgetSnapshot({
    activeScenario: DEFAULT_SCENARIOS[0], active: initial.active,
    completedSession: legacy, weatherItems: [], weatherForecast: null,
    showWeatherHint: false, language: 'tr', darkTheme: false, now,
  }).status, 'in_progress');
});
