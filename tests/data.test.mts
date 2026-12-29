import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { createInitialState } from '../src/domain/defaults.ts';
import { parseAppBackup, serializeAppBackup } from '../src/domain/backupLogic.ts';
import { createStateWriter } from '../src/domain/stateWriter.ts';
import { SUPPORTED_LANGUAGES } from '../src/i18n/languages.ts';
import { dataCopy } from '../src/i18n/dataCopy.ts';

const now = new Date('2026-04-01T14:36:00.000Z');
const iso = now.toISOString();

function fixture() {
  const state = createInitialState('tr');
  const location = { latitude: 41.012345, longitude: 28.943211, capturedAt: iso };
  const proof = { itemId: 'door-lock', checkedAt: iso, photoUri: 'file:///previous-device/proof.jpg', location };
  state.homeLocation = { ...state.homeLocation, enabled: true, longitude: location.longitude, latitude: location.latitude };
  state.lastParkedLocation = location;
  state.quickContact = { name: 'Private', phone: '1234567890' };
  state.active.entries['door-lock'] = proof;
  state.itemReminders = {
    'opt-medications': {
      itemId: 'opt-medications', mode: 'interval', enabled: true,
      note: 'private-vitamin', dailyTimes: [], intervalHours: 8, intervalStartedAt: iso,
    },
  };
  state.sessions.push({
    id: 'record', scenarioId: 'daily-departure', scenarioName: 'Daily', completedAt: iso,
    missed: [], events: [{
      ...proof, id: 'event', title: 'Window?', pastLabel: 'Window checked', isUserEdited: true,
      icon: 'lock-closed-outline', isCritical: true,
    }],
  });
  return state;
}

test('portable backups omit photos and default to excluding contact, position and medication notes', () => {
  const state = fixture();
  const output = serializeAppBackup(state, now);
  assert.doesNotMatch(output, /photoUri|previous-device|private-vitamin|41\.012345|28\.943211|1234567890/);
  const restored = parseAppBackup(output, createInitialState()).state!;
  assert.equal(restored.homeLocation.enabled, false);
  assert.equal(restored.homeLocation.latitude, null);
  assert.equal(restored.sessions[0].events[0].isUserEdited, true);
  assert.equal(restored.itemReminders?.['opt-medications'].intervalStartedAt, iso);
  const privateOutput = serializeAppBackup(state, now, true);
  assert.doesNotMatch(privateOutput, /photoUri|previous-device/);
  const optedIn = parseAppBackup(privateOutput, createInitialState()).state!;
  assert.equal(optedIn.quickContact?.phone, state.quickContact?.phone);
  assert.equal(optedIn.lastParkedLocation?.latitude, state.lastParkedLocation?.latitude);
  assert.equal(optedIn.itemReminders?.['opt-medications'].note, 'private-vitamin');
  assert.equal(state.homeLocation.enabled, true);
  assert.equal(state.active.entries['door-lock'].photoUri, 'file:///previous-device/proof.jpg');
});

test('import filters old device URIs and forces geofencing off even in a local rollback', () => {
  const source = fixture();
  source.preferences.photoRetentionDays = 0;
  source.weather.enabled = true;
  source.widget.lastSyncedAt = iso;
  const raw = JSON.stringify(source);
  const restored = parseAppBackup(raw, createInitialState()).state!;
  assert.equal(restored.homeLocation.enabled, false);
  assert.equal(restored.weather.enabled, false);
  assert.equal(restored.widget.lastSyncedAt, null);
  assert.equal(restored.sessions[0].events[0].photoUri, undefined);
  assert.equal(restored.active.entries['door-lock'].photoUri, undefined);
  const local = parseAppBackup(raw, createInitialState(), 'local-rollback').state!;
  assert.equal(local.homeLocation.enabled, false);
  assert.equal(local.sessions[0].events[0].photoUri, 'file:///previous-device/proof.jpg');
});

test('undo cannot resurrect expired session or active proofs while a recent photo survives', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: now.getTime() + 40 * 86_400_000 });
  const state = fixture();
  const session = state.sessions[0];
  session.events.push({
    ...session.events[0], id: 'fresh', itemId: 'wallet',
    checkedAt: new Date().toISOString(), photoUri: '#proof=recent.jpg',
  });
  const local = parseAppBackup(JSON.stringify(state), createInitialState(), 'local-rollback');
  assert.equal(local.ok, true);
  assert.equal(local.state!.sessions[0].events[0].photoUri, undefined);
  assert.equal(local.state!.active.entries['door-lock'].photoUri, undefined);
  assert.equal(local.state!.sessions[0].events[1].photoUri, '#proof=recent.jpg');
  assert.ok(local.expiredPhotoUris?.includes('file:///previous-device/proof.jpg'));
});

test('invalid nested data, duplicate IDs and broken references fail without mutating live state', () => {
  const current = fixture();
  const before = JSON.stringify(current);
  const check = (value: unknown) => assert.equal(
    parseAppBackup(JSON.stringify(value), current).errorCode, 'invalid-schema'
  );
  check({ ...current, version: 1000 });
  check({ ...current, sessions: [{}] });
  check({ ...current, sessions: [{ ...current.sessions[0], completedAt: '2026-02-30T12:00:00Z' }] });
  check({ ...current, sessions: [{ ...current.sessions[0], events: [{}] }] });
  check({ ...current, scenarios: [current.scenarios[0], current.scenarios[0]] });
  check({ ...current, preferences: { ...current.preferences, language: 'xxx' } });
  check({ ...current, active: { ...current.active, completedSessionId: 'missing' } });
  check({ ...current, active: { ...current.active, scenarioId: 'missing' } });
  check({ ...current, active: { ...current.active, entries: { other: current.active.entries['door-lock'] } } });
  check({ ...current, lastParkedLocation: { ...current.lastParkedLocation, latitude: 99 } });
  check({ ...current, routines: [{ ...current.routines[0], hour: 29 }] });
  check({ ...current, itemReminders: { wrong: current.itemReminders!['opt-medications'] } });
  assert.equal(JSON.stringify(current), before);
});

test('quota failure is reported, latest draft retries and a stale tab cannot overwrite the winner', async () => {
  let persisted = 'original';
  let full = true;
  const store = {
    read: async () => persisted,
    write: async (value: string) => {
      if (full) throw new Error('QuotaExceededError');
      persisted = value;
    },
    exclusive: <T>(fn: () => Promise<T>) => fn(),
  };
  const first = createStateWriter(store, persisted);
  const second = createStateWriter(store, persisted);
  assert.equal(await first.save('door'), 'write-failed');
  assert.equal(persisted, 'original');
  full = false;
  assert.equal(await first.save('door + wallet'), null);
  assert.equal(second.changed(persisted), true);
  assert.equal(await second.save('ac'), 'conflict');
  assert.equal(persisted, 'door + wallet');
  assert.equal(await first.save('new', async () => { throw new Error('geofence stop failed'); }), 'write-failed');
  assert.equal(persisted, 'door + wallet');
  let recovery = 'previous';
  full = true;
  const failed = await first.save('imported', async () => {
    recovery = persisted;
    return async () => { recovery = 'previous'; };
  });
  assert.equal(failed, 'write-failed');
  assert.equal(recovery, 'previous');
  assert.equal(persisted, 'door + wallet');
  full = false;
  await Promise.all([first.save('second'), first.save('third')]);
  assert.equal(persisted, 'third');
});

test('all locales can preview a validated backup', () => {
  for (const { code } of SUPPORTED_LANGUAGES) {
    const state = createInitialState(code);
    const result = parseAppBackup(serializeAppBackup(state), state);
    assert.equal(result.ok, true);
    assert.match(dataCopy[code].replace(result.summary!.scenariosCount, 0), /13/);
  }
});

// Exercise the actual storage and cleanup code at a simulated device boundary.
const modules = {
  'react-native': 'export const Platform = { OS: "android" };',
  'expo-localization': 'export const getLocales = () => [{ languageCode: "tr", regionCode: "TR" }];',
  './photoStorage': `
    export const deleted = [], sweeps = [];
    export const createProofUriResolver = async () => uri => uri;
    export const deleteProofPhotos = async uris => deleted.push(...uris);
    export const sweepOrphanProofPhotos = async uris => sweeps.push(uris);
  `,
  '@react-native-async-storage/async-storage': `
    export default {
      data: new Map(),
      async getItem(key) {
        if (this.failRead === key) {
          this.failRead = null;
          throw new Error('transient read failure');
        }
        return this.data.get(key) ?? null;
      },
      async setItem(key, value) {
        if (this.failWrite === key) throw new Error('quota exceeded');
        this.data.set(key, value);
      },
      async removeItem(key) { this.data.delete(key); },
    };
  `,
};
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (Object.hasOwn(modules, specifier)) {
      const body = modules[specifier as keyof typeof modules];
      return { url: 'data:text/javascript,' + encodeURIComponent(body), shortCircuit: true };
    }
    if (context.parentURL?.endsWith('/services/storage.ts') && specifier.startsWith('.')) {
      return next(specifier + '.ts', context);
    }
    return next(specifier, context);
  },
});
const { default: disk } = await import('@react-native-async-storage/async-storage');
const { deleted, sweeps } = await import('./photoStorage');
const storage = await import('../src/services/storage.ts');
hooks.deregister();

const restoreKey = '@emin_misin/before_restore';
const corruptKey = '@emin_misin/app_state_corrupt';
const primaryKey = storage.STORAGE_KEY;
test.beforeEach(() => {
  disk.data.clear();
  disk.failWrite = disk.failRead = null;
  deleted.length = sweeps.length = 0;
});

for (const key of [corruptKey, restoreKey]) {
  test('a failed read of ' + key + ' cannot reset a healthy installation', async () => {
    const source = fixture();
    source.preferences.userName = 'Test';
    source.preferences.onboardingCompleted = true;
    source.preferences.unlockedPacks = ['lagoon'];
    source.preferences.rewardProgress = { cappadocia: 3 };
    await disk.setItem(primaryKey, storage.encodeLocalState(source));
    disk.failRead = key;
    const result = await storage.loadAppState();
    assert.equal(result.status, 'ok');
    const writer = storage.openStateWriter(result.revision!);
    assert.equal(await writer.save(storage.encodeLocalState(result.state)), null);
    if (result.canSweepPhotos) await storage.cleanupSavedPhotos(result.state, [], true);
    assert.equal(disk.failRead, null);
    assert.deepEqual(sweeps, []);
    assert.equal(await disk.getItem(corruptKey), null);
    const persisted = JSON.parse(await disk.getItem(primaryKey));
    assert.equal(persisted.preferences.userName, 'Test');
    assert.equal(persisted.preferences.onboardingCompleted, true);
    assert.deepEqual(persisted.preferences.unlockedPacks, ['lagoon']);
    assert.deepEqual(persisted.preferences.rewardProgress, { cappadocia: 3 });
    assert.deepEqual(persisted.sessions, source.sessions);
  });
}

test('failed primary read preserves the record and a new read obtains the actual revision', async () => {
  const initial = storage.encodeLocalState(fixture());
  await disk.setItem(primaryKey, initial);
  disk.failRead = primaryKey;
  assert.equal((await storage.loadAppState()).status, 'unreadable');
  assert.equal(await disk.getItem(primaryKey), initial);
  const recovered = await storage.loadAppState();
  assert.equal(recovered.status, 'ok');
  assert.equal(recovered.revision, initial);
  const writer = storage.openStateWriter(recovered.revision!);
  recovered.state.preferences.userName = 'Changed';
  assert.equal(await writer.save(storage.encodeLocalState(recovered.state)), null);
  const saved = JSON.parse(await disk.getItem(primaryKey));
  assert.equal(saved.preferences.userName, 'Changed');
  assert.equal(saved.sessions.length, 1);
});

test('rollback cleanup protects shared files, waits for durable pruning and honors a shorter retention setting', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: now.getTime() + 10 * 86_400_000 });
  const previous = fixture();
  previous.active.entries['door-lock'].photoUri = '#proof=old.jpg';
  previous.sessions[0].events[0].photoUri = '#proof=shared.jpg';
  previous.sessions[0].events.push({
    ...previous.sessions[0].events[0], id: 'fresh', itemId: 'wallet',
    checkedAt: new Date().toISOString(), photoUri: '#proof=recent.jpg',
  });
  await storage.stageRestorePoint(previous);
  const state = createInitialState();
  state.preferences.photoRetentionDays = 7;
  state.active.entries['door-lock'] = {
    itemId: 'door-lock', checkedAt: new Date().toISOString(), photoUri: 'blob:current#proof=shared.jpg',
  };
  await disk.setItem(primaryKey, storage.encodeLocalState(state));
  disk.failWrite = restoreKey;
  await storage.cleanupSavedPhotos(state, [], true);
  assert.deepEqual(deleted, []);
  assert.deepEqual(sweeps, []);
  assert.match(await storage.getRestorePoint(), /old\.jpg/);
  disk.failWrite = null;
  await storage.cleanupSavedPhotos(state, ['blob:prior#proof=recent.jpg'], true);
  assert.deepEqual(deleted, ['#proof=old.jpg']);
  assert.deepEqual(sweeps, [['blob:current#proof=shared.jpg', '#proof=recent.jpg']]);
  const cleaned = JSON.parse(await storage.getRestorePoint());
  assert.equal(cleaned.active.entries['door-lock'].photoUri, undefined);
  assert.equal(cleaned.sessions[0].events[0].photoUri, undefined);
  assert.equal(cleaned.sessions[0].events[1].photoUri, '#proof=recent.jpg');
  await disk.setItem(primaryKey, storage.encodeLocalState(previous));
  await storage.cleanupSavedPhotos(state, ['#proof=stale.jpg'], true);
  assert.deepEqual(deleted, ['#proof=old.jpg']);
  assert.equal(sweeps.length, 1);
});
