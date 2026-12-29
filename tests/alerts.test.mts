import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { createInitialState } from '../src/domain/defaults.ts';
import { applyGeofenceEvents, decideHomeExit } from '../src/domain/logic.ts';
import { withIntervalStart } from '../src/domain/notificationPlan.ts';
import { parseAppBackup, serializeAppBackup } from '../src/domain/backupLogic.ts';
import { computeNextReminderDate, createDefaultItemReminder } from '../src/domain/itemReminderLogic.ts';
import { buildSimulatedWeatherForecast } from '../src/domain/weatherLogic.ts';
import { getSoundPreset } from '../src/domain/soundCatalog.ts';
import { getRadarDisclosure } from '../src/i18n/radarDisclosure.ts';
import { SUPPORTED_LANGUAGES } from '../src/i18n/languages.ts';

const base = createInitialState('tr');
const completedAt = '2026-01-02T08:00:00.000Z';
const enter = { type: 'enter', at: '2026-01-02T08:05:00.000Z', outcome: 'reset' } as const;
const exit = { type: 'exit', at: '2026-01-02T08:10:00.000Z', outcome: 'reminded' } as const;

test('a home return supersedes the previous departure, even before queued events merge', () => {
  const session = {
    id: 'one', scenarioId: 'daily-departure', scenarioName: 'Daily', completedAt,
    events: [], missed: [],
  };
  const state = { ...base, sessions: [session] };
  const now = new Date(exit.at);
  assert.equal(decideHomeExit(state, now).kind, 'reassure');
  assert.equal(decideHomeExit(state, now, [enter]).kind, 'remind');
  const merged = applyGeofenceEvents(state, [enter, exit]);
  assert.equal(decideHomeExit(merged, now).kind, 'remind');
  assert.equal(merged.homeLocation.lastEnteredAt, enter.at);
  assert.equal(merged.homeLocation.lastEvent?.type, 'exit');
  const newer = { ...session, id: 'two', completedAt: '2026-01-02T08:08:00.000Z' };
  assert.equal(decideHomeExit({ ...merged, sessions: [newer, session] }, now).kind, 'reassure');
});

test('delayed return clears earlier unsaved checks and preserves newer photos', () => {
  const entries = {
    door: { checkedAt: completedAt },
    oven: { checkedAt: exit.at, photoUri: 'proof.jpg' },
  };
  const state = { ...base, active: { ...base.active, entries } };
  const merged = applyGeofenceEvents(state, [exit, enter, enter]);
  assert.deepEqual(merged.active.entries, { oven: entries.oven });
  assert.deepEqual(merged.homeLocation.lastEvent, exit);
  assert.deepEqual(Object.keys(state.active.entries), ['door', 'oven']);
});

// The service runs unchanged. Substitute only the platform and OS boundary.
const modules = {
  'react-native': 'export const Platform = { OS: "ios" };',
  'expo-task-manager': `
    export const task = { options: null, removed: [] };
    export const isTaskDefined = () => !!task.callback;
    export const defineTask = (name, callback) => Object.assign(task, { name, callback });
    export const getTaskOptionsAsync = async name => task.name === name ? task.options : null;
    export const isTaskRegisteredAsync = async name => !!(await getTaskOptionsAsync(name));
    export const unregisterTaskAsync = async name => {
      task.removed.push(name);
      task.options = null;
    };
  `,
  'expo-location': `
    import { task } from 'expo-task-manager';
    export const GeofencingEventType = { Enter: 1, Exit: 2 };
    export const radar = { calls: [], background: false };
    const permission = (name, granted = true) => async () => {
      radar.calls.push(name);
      return { granted };
    };
    export const getForegroundPermissionsAsync = permission('check foreground');
    export const getBackgroundPermissionsAsync = () => permission('check background', radar.background)();
    export const requestForegroundPermissionsAsync = permission('request foreground');
    export const requestBackgroundPermissionsAsync = permission('request background');
    export const startGeofencingAsync = async (name, regions) => {
      radar.calls.push('start');
      task.options = { regions };
    };
    export const hasStartedGeofencingAsync = async () => {
      if (!radar.background) throw new Error('LocationBackgroundUnauthorizedException');
      return !!task.options;
    };
    export const stopGeofencingAsync = async () => {
      radar.calls.push('stop');
      if (!radar.background || radar.failStop) throw new Error('stop failed');
      task.options = null;
    };
  `,
  'expo-localization': 'export const getLocales = () => [{ languageCode: "tr", regionCode: "TR" }];',
  './photoStorage': 'export const createProofUriResolver = async () => uri => uri;',
  '@react-native-async-storage/async-storage': `
    export default {
      data: new Map(),
      async getItem(key) {
        if (this.unreadable) throw new Error('read failed');
        return this.data.get(key) ?? null;
      },
      async setItem(key, value) {
        if (this.full) throw new Error('store full');
        this.data.set(key, value);
      },
      async removeItem(key) { this.data.delete(key); },
    };
  `,
  'expo-notifications': `
    export const AndroidImportance = { NONE: 2, LOW: 4, HIGH: 6 };
    export const SchedulableTriggerInputTypes = {
      DAILY: 'daily', WEEKLY: 'weekly', DATE: 'date', TIME_INTERVAL: 'timeInterval'
    };
    export const device = { allowed: true, drop: false, scheduled: new Map(), changes: [] };
    export const getPermissionsAsync = async () => ({ granted: device.allowed, canAskAgain: true });
    export const requestPermissionsAsync = async () => {
      device.prompted = true;
      return { granted: device.allowed };
    };
    export const setNotificationChannelAsync = async (id, settings) =>
      id === device.blocked ? { ...settings, importance: AndroidImportance.NONE } : settings;
    export const getAllScheduledNotificationsAsync = async () => [...device.scheduled.values()];
    export const cancelScheduledNotificationAsync = async id => {
      device.changes.push(id);
      device.scheduled.delete(id);
    };
    export const scheduleNotificationAsync = async request => {
      device.changes.push(request.identifier);
      if (!device.drop) device.scheduled.set(request.identifier, request);
      return request.identifier;
    };
  `,
};
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (Object.hasOwn(modules, specifier)) {
      const body = modules[specifier as keyof typeof modules];
      return { url: 'data:text/javascript,' + encodeURIComponent(body), shortCircuit: true };
    }
    if (/\/services\/(notifications|storage|geofencing)\.ts$/.test(context.parentURL ?? '') && specifier.startsWith('.')) {
      return next(specifier + '.ts', context);
    }
    return next(specifier, context);
  },
});
const { device } = await import('expo-notifications');
const { radar, GeofencingEventType } = await import('expo-location');
const { task } = await import('expo-task-manager');
const { startHomeGeofencing, stopHomeGeofencing, HOME_GEOFENCE_TASK } =
  await import('../src/services/geofencing.ts');
const { Platform } = await import('react-native');
const { default: disk } = await import('@react-native-async-storage/async-storage');
const {
  STORAGE_KEY, loadAppState, hasDeviceState, openStateWriter, acknowledgeGeofenceEvents,
  recordGeofenceEvent, peekGeofenceEvents, encodeLocalState, stageRestorePoint, getRestorePoint,
} = await import('../src/services/storage.ts');
const { syncRoutineNotifications: sync, ensureNotificationPermissions, planInactiveReminder } =
  await import('../src/services/notifications.ts');
hooks.deregister();

test.beforeEach(() => {
  radar.calls = [];
  radar.background = false;
  radar.failStop = false;
  task.options = null;
  task.removed = [];
  disk.data.clear();
  disk.unreadable = false;
  disk.full = false;
  Platform.OS = 'ios';
  device.scheduled.clear();
  device.changes.length = 0;
  device.allowed = true;
  device.drop = false;
  device.blocked = null;
  device.prompted = false;
});

test('only Continue from the radar disclosure initiates a permission request in every locale', async () => {
  Platform.OS = 'android';
  for (const { code } of SUPPORTED_LANGUAGES) {
    radar.calls = [];
    const { message, buttons } = getRadarDisclosure(code, () => startHomeGeofencing(41, 29, 100, 'request'));
    const [cancel, proceed] = buttons;
    assert.ok(message.trim() && cancel.text.trim() && proceed.text.trim());
    assert.notEqual(cancel.text, proceed.text);
    assert.equal(cancel.style, 'cancel');
    cancel.onPress?.();
    assert.deepEqual(radar.calls, []);
    await proceed.onPress?.();
    assert.deepEqual(radar.calls, ['request foreground', 'request background', 'start']);
  }
});

test('radius and recovery restarts only use previously granted permissions', async () => {
  assert.equal((await startHomeGeofencing(41, 29, 100)).started, false);
  assert.deepEqual(radar.calls, ['check foreground', 'check background']);
  radar.background = true;
  radar.calls = [];
  assert.equal((await startHomeGeofencing(41, 29, 150)).started, true);
  assert.deepEqual(radar.calls, ['check foreground', 'check background', 'start']);
});

test('Android restore and undo work without asking for location when no radar is registered', async () => {
  Platform.OS = 'android';
  const writer = openStateWriter(null);
  const incoming = createInitialState();
  incoming.preferences.userName = 'Imported';
  const commit = async (before, after) => writer.save(encodeLocalState(after), async () => {
    if (!await stopHomeGeofencing()) throw new Error('stop failed');
    return stageRestorePoint(before);
  });
  const imported = parseAppBackup(serializeAppBackup(incoming), base).state!;
  assert.equal(await commit(base, imported), null);
  assert.equal((await loadAppState()).state.preferences.userName, 'Imported');
  const previous = parseAppBackup((await getRestorePoint())!, imported, 'local-rollback').state!;
  assert.equal(await commit(imported, previous), null);
  assert.equal((await loadAppState()).state.preferences.userName, base.preferences.userName);
  assert.deepEqual(radar.calls, []);
});

test('Android stops only the home task after permission revocation and reports real stop failures', async () => {
  Platform.OS = 'android';
  radar.background = true;
  await startHomeGeofencing(41, 29, 100);
  radar.failStop = true;
  assert.equal(await stopHomeGeofencing(), false);
  assert.deepEqual(task.removed, []);
  radar.background = false;
  radar.calls = [];
  assert.equal(await stopHomeGeofencing(), true);
  assert.deepEqual(radar.calls, ['check background']);
  assert.deepEqual(task.removed, [HOME_GEOFENCE_TASK]);
});

test('Android initial ENTER after a radius change preserves checks, a real return resets them', async () => {
  Platform.OS = 'android';
  radar.background = true;
  const state = createInitialState();
  state.homeLocation = { ...state.homeLocation, enabled: true, latitude: 41, longitude: 29 };
  state.active.entries['door-lock'] = { itemId: 'door-lock', checkedAt: completedAt };
  state.preferences.notificationSound = 'rain-drop';
  device.blocked = getSoundPreset('door-lock').channelId;
  await disk.setItem(STORAGE_KEY, encodeLocalState(state));
  const { Enter, Exit } = GeofencingEventType;
  const fire = (eventType: number, region = task.options.regions[0]) =>
    task.callback({ data: { eventType, region } });
  await startHomeGeofencing(41, 29, 100);
  const old = task.options.regions[0];
  await fire(Enter);
  assert.deepEqual(await peekGeofenceEvents(), []);
  await fire(Exit);
  assert.equal(device.scheduled.get(undefined).trigger.channelId, getSoundPreset('rain-drop').channelId);
  const batch = await peekGeofenceEvents();
  const departed = applyGeofenceEvents(state, batch);
  assert.equal(departed.homeLocation.lastEvent?.regionId, old.identifier);
  assert.doesNotMatch(serializeAppBackup(departed, new Date(), true), /regionId/);
  await disk.setItem(STORAGE_KEY, encodeLocalState(departed));
  await acknowledgeGeofenceEvents(batch, departed.homeLocation);

  await startHomeGeofencing(41, 29, 250);
  assert.notEqual(task.options.regions[0].identifier, old.identifier);
  await fire(Enter, old);
  await fire(Enter);
  assert.deepEqual(await peekGeofenceEvents(), []);
  assert.deepEqual((await loadAppState()).state.active.entries, state.active.entries);

  // A return can arrive before the foreground has merged the exit.
  device.allowed = false;
  await Promise.all([fire(Exit), fire(Enter)]);
  await fire(Enter);
  const pending = await peekGeofenceEvents();
  assert.deepEqual(pending.map(event => event.type), ['exit', 'enter']);
  assert.deepEqual(applyGeofenceEvents(departed, pending).active.entries, {});
  assert.equal(device.prompted, false);
});

test('Android routine permissions and scheduling follow the chosen channel independently', async () => {
  Platform.OS = 'android';
  const routines = [{ ...base.routines[0], enabled: true }];
  const plan = () => sync(routines, base.scenarios, 'tr', 'friendly', undefined, [], null, 'lagoon');
  device.blocked = getSoundPreset('door-lock').channelId;
  assert.equal(await ensureNotificationPermissions('lagoon'), true);
  assert.equal((await plan()).failed, false);
  assert.ok(device.scheduled.size > 0);
  for (const alarm of device.scheduled.values()) {
    assert.equal(alarm.trigger.channelId, getSoundPreset('lagoon').channelId);
  }
  device.blocked = getSoundPreset('lagoon').channelId;
  assert.equal(await ensureNotificationPermissions('lagoon'), false);
  assert.equal((await plan()).failed, true);
  assert.equal(device.scheduled.size, 0);
});

test('inactivity permission checks use the upcoming weather channel and respect silent mode', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 0, 2, 8) });
  Platform.OS = 'android';
  const config = { ...base.trollReminders, enabled: true, triggerHour: 14, triggerMinute: 0 };
  const rain = { ...buildSimulatedWeatherForecast('rain'), isSimulated: false, isFallbackLocation: false };
  const plan = planInactiveReminder(config, [], rain, 'lagoon');
  assert.equal(plan.sound, 'rain-drop');
  assert.equal(planInactiveReminder(config, [], null, 'lagoon').sound, 'lagoon');
  assert.equal(planInactiveReminder(config, [], rain, 'silent').sound, 'silent');
  device.blocked = getSoundPreset('rain-drop').channelId;
  assert.equal(await ensureNotificationPermissions(plan.sound), false);
  const blocked = await sync([], base.scenarios, 'tr', 'friendly', config, [], rain, 'lagoon');
  assert.equal(blocked.failed, true);
  assert.equal(device.scheduled.size, 0);
});

test('a transient read failure cannot authorize replacing the OS plan with defaults', async () => {
  await disk.setItem(STORAGE_KEY, encodeLocalState(base));
  disk.unreadable = true;
  const result = await loadAppState();
  assert.equal(result.status, 'unreadable');
  assert.equal(hasDeviceState(result), false);
  disk.unreadable = false;
  assert.equal(hasDeviceState(await loadAppState()), true);
});

test('a return stays queued through a failed write and acknowledgement preserves later events', async () => {
  await recordGeofenceEvent(enter);
  const batch = await peekGeofenceEvents();
  const merged = applyGeofenceEvents(base, batch);
  const writer = openStateWriter(null);
  disk.full = true;
  assert.equal(await writer.save(encodeLocalState(merged)), 'write-failed');
  assert.deepEqual(await peekGeofenceEvents(), [enter]);
  disk.full = false;
  await recordGeofenceEvent(exit);
  await acknowledgeGeofenceEvents(batch, base.homeLocation);
  assert.deepEqual(await peekGeofenceEvents(), [enter, exit]);
  assert.equal(await writer.save(encodeLocalState(merged)), null);
  await acknowledgeGeofenceEvents(batch, merged.homeLocation);
  assert.deepEqual(await peekGeofenceEvents(), [exit]);
  assert.equal((await loadAppState()).state.homeLocation.lastEnteredAt, enter.at);
});

test('a restore isolates old events, including events arriving after the commit', async () => {
  const restored = createInitialState();
  restored.homeLocation.radarGeneration = 'new-install';
  restored.active.entries.door = { itemId: 'door', checkedAt: completedAt };
  await disk.setItem(STORAGE_KEY, encodeLocalState(restored));
  const loaded = (await loadAppState()).state;
  assert.doesNotMatch(serializeAppBackup(loaded, new Date(), true), /radarGeneration/);
  await recordGeofenceEvent(enter);
  const batch = await peekGeofenceEvents();
  assert.equal(applyGeofenceEvents(loaded, batch), loaded);
  await recordGeofenceEvent({ ...enter, radarGeneration: 'new-install' });
  await acknowledgeGeofenceEvents(batch, restored.homeLocation);
  assert.deepEqual(applyGeofenceEvents(loaded, await peekGeofenceEvents()).active.entries, {});
});

test('legacy orphaned routines are removed on load and the saved backup is valid', async () => {
  const orphan = { ...base.routines[0], id: 'orphan', scenarioId: 'deleted', enabled: true };
  await disk.setItem(STORAGE_KEY, encodeLocalState({ ...base, routines: [...base.routines, orphan] }));
  const loaded = await loadAppState();
  assert.equal(loaded.status, 'ok');
  assert.deepEqual(loaded.state.routines, base.routines);
  assert.equal(parseAppBackup(serializeAppBackup(loaded.state), base).ok, true);
});

test('8-hour medicine schedule stays at 16:00 after a 15:00 refresh or wording edit', async () => {
  const start = new Date(2026, 0, 2, 8);
  const refresh = new Date(2026, 0, 2, 15);
  const config = withIntervalStart({ ...createDefaultItemReminder(), enabled: true }, undefined, start);
  const edited = withIntervalStart({ ...config, note: 'vitamin' }, config, refresh);
  assert.equal(computeNextReminderDate(edited, refresh)?.getTime(), new Date(2026, 0, 2, 16).getTime());
  const plan = (reminder = config) => sync([], base.scenarios, 'tr', 'calm',
    undefined, [], null, 'door-lock', { med: reminder });
  await plan();
  const ids = [...device.scheduled.keys()];
  assert.deepEqual([...device.scheduled.values()].map((a) => a.trigger.hour), [0, 8, 16]);
  device.changes.length = 0;
  await plan();
  assert.deepEqual(device.changes, []);
  await plan(edited);
  assert.deepEqual([...device.scheduled.keys()], ids);
  const changed = withIntervalStart({ ...edited, intervalHours: 4 }, edited, refresh);
  assert.equal(computeNextReminderDate(changed, refresh)?.getHours(), 19);
});

test('an existing pre-upgrade interval keeps its OS clock until edited', async () => {
  const reminder = { ...createDefaultItemReminder(), enabled: true };
  device.scheduled.set('old-id', {
    identifier: 'old-id',
    content: { data: { kind: 'item-reminder', itemId: reminder.itemId } },
    trigger: { type: 'timeInterval', seconds: 8 * 3600, repeats: true },
  });
  await sync([], base.scenarios, 'tr', 'calm', undefined, [], null, 'door-lock', { reminder });
  assert.deepEqual(device.changes, []);
  await sync([], base.scenarios, 'tr', 'calm');
  assert.deepEqual(device.changes, ['old-id']);
});

test('countdown requires permission and confirmation in the OS list', async () => {
  Platform.OS = 'android';
  const timer = { itemId: 'stove-off', label: 'Ocak', durationMinutes: 1,
    endsAt: new Date(Date.now() + 60_000).toISOString() };
  const plan = () => sync([], base.scenarios, 'tr', 'friendly', undefined, [],
    null, 'door-lock', {}, { 'stove-off': timer });
  device.allowed = false;
  assert.equal((await plan()).scheduledTimers.size, 0);
  assert.deepEqual(device.changes, []);
  device.allowed = true;
  device.drop = true;
  const dropped = await plan();
  assert.equal(dropped.failed, true);
  assert.equal(dropped.scheduledTimers.size, 0);
  device.drop = false;
  assert.equal((await plan()).scheduledTimers.has(timer.itemId), true);
  assert.equal(device.scheduled.size, 1);
});

test('web cannot promise scheduled notifications', async () => {
  Platform.OS = 'web';
  assert.equal(await ensureNotificationPermissions('door-lock'), false);
  const res = await sync(base.routines, base.scenarios, 'tr', 'friendly',
    { ...base.trollReminders, enabled: true });
  assert.equal(res.nextIso, null);
  assert.deepEqual(device.changes, []);
});

test('deleting a scenario cancels its alarms and leaves unrelated requests intact', async () => {
  const routines = [{ ...base.routines[0], enabled: true }];
  const id = routines[0].scenarioId;
  device.scheduled.set('other', { identifier: 'other', content: { data: {} } });
  await sync(routines, base.scenarios, 'en', 'friendly');
  assert.equal(device.scheduled.size, routines[0].weekdays.length + 1);
  const after = await sync(routines, base.scenarios.filter((s) => s.id !== id), 'en', 'friendly');
  assert.equal(after.failed, false);
  assert.deepEqual([...device.scheduled.keys()], ['other']);
});
