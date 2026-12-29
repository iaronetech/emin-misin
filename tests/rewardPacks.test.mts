import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { parseAppBackup, serializeAppBackup } from '../src/domain/backupLogic.ts';
import { createInitialState } from '../src/domain/defaults.ts';
import {
  REWARD_PACKS,
  rewardProgress,
  rewardTiers,
  selectTheme,
  soundAvailable,
  unlockPack,
  withDevicePacks,
  type RewardPack,
} from '../src/domain/rewardPacks.ts';
import { NOTIFICATION_SOUND_PRESETS } from '../src/domain/soundCatalog.ts';
import { canOpenRewards } from '../src/services/rewardedAdFlow.ts';
import type { UserPreferences } from '../src/types/models.ts';

const required = {
  lagoon: 1, sunset: 1, aurora: 4,
  blossom: 2, forest: 1, harbor: 2,
  dunes: 2, neon: 4, lavender: 1,
  reef: 2, alpine: 4, cappadocia: 4,
} as const;

function complete(prefs: UserPreferences, pack: RewardPack) {
  for (let i = 0; i < required[pack]; i++) prefs = unlockPack(prefs, pack);
  return prefs;
}

test('turning off ads keeps owned packs and classic theme and sound choices accessible', () => {
  const basic = createInitialState().preferences;
  assert.equal(canOpenRewards('unavailable', basic.unlockedPacks), false);
  assert.equal(canOpenRewards('preview', []), true);
  const active = selectTheme(complete(basic, 'blossom'), 'blossom');
  const restored = withDevicePacks({ ...active, notificationSound: 'blossom' }, active.unlockedPacks);
  assert.equal(canOpenRewards('unavailable', restored.unlockedPacks), true);
  assert.equal(restored.themePack, 'blossom');
  const classic = selectTheme(restored);
  assert.equal(classic.themePack, undefined);
  assert.equal(classic.notificationSound, 'blossom');
  for (const sound of ['door-lock', 'silent', 'blossom'] as const) {
    assert.ok(soundAvailable(classic, sound));
  }
  assert.equal(soundAvailable(classic, 'cappadocia'), false);
  assert.equal(canOpenRewards('unavailable', classic.unlockedPacks), true);
});

test('unlocking adds exactly one pack without mutating preferences or changing choices', () => {
  const original = selectTheme(unlockPack(createInitialState().preferences, 'lagoon'), 'lagoon');
  Object.freeze(original.unlockedPacks);
  Object.freeze(original);
  const updated = unlockPack(original, 'sunset');
  assert.deepEqual(updated, { ...original, unlockedPacks: ['lagoon', 'sunset'] });
  assert.deepEqual(original.unlockedPacks, ['lagoon']);
  assert.equal(unlockPack(updated, 'sunset'), updated);
  const reverse = unlockPack(complete(createInitialState().preferences, 'aurora'), 'lagoon');
  // A second tab loading in catalog order must not rewrite the first tab’s revision.
  assert.equal(JSON.stringify(reverse), JSON.stringify(withDevicePacks(reverse, reverse.unlockedPacks)));
});

test('each tier requires exactly its reward count before enabling its own theme and sound', () => {
  const prefs = createInitialState().preferences;
  assert.deepEqual(REWARD_PACKS, Object.keys(required));
  for (const pack of REWARD_PACKS) {
    const count = required[pack];
    assert.equal(rewardTiers[pack], { 1: 'standard', 2: 'special', 4: 'legendary' }[count]);
    let unlocked = prefs;
    for (let earned = 0; earned < count; earned++) {
      assert.deepEqual(rewardProgress(unlocked, pack), { earned, required: count, unlocked: false });
      assert.equal(selectTheme(unlocked, pack), unlocked);
      assert.equal(soundAvailable(unlocked, pack), false);
      assert.equal(unlocked.rewardProgress?.[pack], earned || undefined);
      unlocked = unlockPack(unlocked, pack);
    }
    assert.deepEqual(rewardProgress(unlocked, pack), { earned: count, required: count, unlocked: true });
    assert.deepEqual(unlocked.unlockedPacks, [pack]);
    assert.equal(unlocked.rewardProgress, undefined);
    assert.equal(unlocked.notificationSound, prefs.notificationSound);
    assert.equal(unlockPack(unlocked, pack), unlocked);
    const selected = selectTheme(unlocked, pack);
    assert.equal(selected.themePack, pack);
    assert.equal(unlocked.themePack, undefined);
    assert.equal(soundAvailable(selected, pack), true);
    for (const other of REWARD_PACKS) {
      if (other === pack) continue;
      assert.equal(selectTheme(selected, other), selected);
      assert.equal(soundAvailable(selected, other), false);
    }
    assert.deepEqual(selectTheme(selected), { ...unlocked, themePack: undefined });
  }
});

test('interleaved rewards preserve other counters and keep the chosen theme and silent mode', () => {
  const initial = selectTheme(unlockPack(createInitialState().preferences, 'forest'), 'forest');
  initial.notificationSound = 'silent';
  const first = unlockPack(initial, 'cappadocia');
  Object.freeze(first.rewardProgress);
  Object.freeze(first);
  const second = unlockPack(first, 'reef');
  assert.deepEqual(first.rewardProgress, { cappadocia: 1 });
  assert.deepEqual(second.rewardProgress, { reef: 1, cappadocia: 1 });
  const third = unlockPack(second, 'cappadocia');
  const fourth = unlockPack(third, 'reef');
  assert.deepEqual(fourth.rewardProgress, { cappadocia: 2 });
  assert.deepEqual(fourth.unlockedPacks, ['forest', 'reef']);
  assert.equal(fourth.themePack, 'forest');
  assert.equal(fourth.notificationSound, 'silent');
});

test('all original sound choices remain available, including silent when a theme is applied', () => {
  const prefs = createInitialState().preferences;
  const available = NOTIFICATION_SOUND_PRESETS.filter(({ id }) => soundAvailable(prefs, id));
  assert.equal(available.length, 24);
  for (const { id } of available) {
    const selected = selectTheme(complete({ ...prefs, notificationSound: id }, 'aurora'), 'aurora');
    assert.equal(selected.notificationSound, id);
    assert.equal(withDevicePacks(selected, []).notificationSound, id);
  }
  assert.ok(soundAvailable(prefs, 'silent'));
});

test('local loading filters duplicate, unknown and malformed pack records', () => {
  const prefs = createInitialState().preferences;
  const saved = withDevicePacks(prefs, ['lagoon', 'unknown', 'lagoon', null]);
  assert.deepEqual(saved.unlockedPacks, ['lagoon']);
  assert.deepEqual(withDevicePacks(saved, 'lagoon').unlockedPacks, []);
  const clean = withDevicePacks(prefs, ['neon'], {
    lagoon: 1, aurora: 3, forest: -1, unknown: 1, blossom: 1, neon: 2, reef: 2,
    dunes: 0, harbor: '1', alpine: 1.5, cappadocia: 4,
  });
  assert.deepEqual(clean.rewardProgress, { aurora: 3, blossom: 1 });
  assert.deepEqual(clean.unlockedPacks, ['neon']);
  for (const raw of [null, false, '4', [1], { aurora: NaN }, { aurora: Infinity }, { aurora: 8 }]) {
    const loaded = withDevicePacks(clean, [], raw);
    assert.equal(loaded.rewardProgress, undefined);
    const next = unlockPack(loaded, 'aurora');
    assert.deepEqual(rewardProgress(next, 'aurora'), { earned: 1, required: 4, unlocked: false });
  }
});

test('portable backups retain choices but omit unlock records even when including private data', () => {
  const state = createInitialState();
  state.preferences = {
    ...state.preferences, unlockedPacks: ['aurora'], rewardProgress: { reef: 1 },
    themePack: 'aurora', notificationSound: 'silent',
  };
  for (const includePrivate of [false, true]) {
    const json = serializeAppBackup(state, new Date(), includePrivate);
    const { preferences } = JSON.parse(json).state;
    assert.equal('unlockedPacks' in preferences, false);
    assert.equal('rewardProgress' in preferences, false);
    assert.equal(preferences.themePack, 'aurora');
    const imported = parseAppBackup(json, createInitialState());
    assert.equal(imported.ok, true);
    assert.equal(imported.state!.preferences.themePack, undefined);
    assert.equal(imported.state!.preferences.rewardProgress, undefined);
    assert.equal(imported.state!.preferences.notificationSound, 'silent');
  }
  assert.deepEqual(state.preferences.unlockedPacks, ['aurora']);
  assert.deepEqual(state.preferences.rewardProgress, { reef: 1 });
});

for (const source of ['external', 'local-rollback'] as const) {
  test(`${source} cannot grant packs through a raw state or a modified backup envelope`, () => {
    const state = createInitialState();
    state.preferences = {
      ...state.preferences, unlockedPacks: [...REWARD_PACKS], rewardProgress: { neon: 3, reef: 1 },
      themePack: 'sunset', notificationSound: 'lagoon',
    };
    const envelope = JSON.parse(serializeAppBackup(state));
    envelope.state.preferences.unlockedPacks = [...REWARD_PACKS];
    envelope.state.preferences.rewardProgress = state.preferences.rewardProgress;
    for (const input of [state, envelope]) {
      const result = parseAppBackup(JSON.stringify(input), createInitialState(), source);
      assert.equal(result.ok, true);
      const { preferences } = result.state!;
      assert.deepEqual(preferences.unlockedPacks, []);
      assert.equal(preferences.rewardProgress, undefined);
      assert.equal(preferences.themePack, undefined);
      assert.equal(preferences.notificationSound, 'door-lock');
    }
  });

  test(`${source} preserves current device packs and checks theme and sound separately`, () => {
    const state = createInitialState();
    state.preferences = {
      ...state.preferences, unlockedPacks: ['sunset'], rewardProgress: { neon: 3, reef: 1 },
      themePack: 'sunset', notificationSound: 'aurora',
    };
    const raw = JSON.stringify(state);
    const imported = parseAppBackup(raw, createInitialState(), source, ['lagoon', 'aurora'], { neon: 1 });
    assert.equal(imported.ok, true);
    assert.deepEqual(imported.state!.preferences.unlockedPacks, ['lagoon', 'aurora']);
    assert.deepEqual(imported.state!.preferences.rewardProgress, { neon: 1 });
    assert.equal(imported.state!.preferences.themePack, undefined);
    assert.equal(imported.state!.preferences.notificationSound, 'aurora');

    const local = createInitialState();
    local.preferences.unlockedPacks = ['lagoon', 'sunset'];
    local.preferences.rewardProgress = { aurora: 3, harbor: 1 };
    const restored = parseAppBackup(raw, local, source);
    assert.equal(restored.ok, true);
    assert.deepEqual(restored.state!.preferences.unlockedPacks, ['lagoon', 'sunset']);
    assert.deepEqual(restored.state!.preferences.rewardProgress, { aurora: 3, harbor: 1 });
    assert.equal(restored.state!.preferences.themePack, 'sunset');
    assert.equal(restored.state!.preferences.notificationSound, 'door-lock');
  });
}

test('upgrading from the first three keeps earned choices and never unlocks a new pack for free', () => {
  const original = createInitialState();
  const local = withDevicePacks({
    ...original.preferences, themePack: 'sunset', notificationSound: 'aurora',
  }, ['aurora', 'lagoon', 'sunset']);
  assert.deepEqual(local.unlockedPacks, ['lagoon', 'sunset', 'aurora']);
  assert.equal(local.themePack, 'sunset');
  assert.equal(local.notificationSound, 'aurora');
  for (const pack of REWARD_PACKS.slice(3)) assert.equal(soundAvailable(local, pack), false);
  assert.deepEqual(rewardProgress(local, 'aurora'), { earned: 4, required: 4, unlocked: true });
  const all = REWARD_PACKS.reduce(complete, local);
  assert.deepEqual(all.unlockedPacks, REWARD_PACKS);
  for (const pack of REWARD_PACKS) {
    const state = { ...original, preferences: { ...selectTheme(all, pack), notificationSound: pack } };
    const backup = serializeAppBackup(state);
    const here = parseAppBackup(backup, state).state!.preferences;
    assert.equal(here.themePack, pack);
    assert.equal(here.notificationSound, pack);
    const elsewhere = parseAppBackup(backup, original).state!.preferences;
    assert.equal(elsewhere.themePack, undefined);
    assert.equal(elsewhere.notificationSound, 'door-lock');
  }
});

test('local saves resume progress after reload and undo cannot reverse later earnings', async () => {
  const modules = {
    'react-native': 'export const Platform = { OS: "android" };',
    'expo-localization': 'export const getLocales = () => [{ languageCode: "tr", regionCode: "TR" }];',
    './photoStorage': 'export const createProofUriResolver = async () => uri => uri;',
    '@react-native-async-storage/async-storage': `
      const disk = new Map();
      export default {
        getItem: async key => disk.get(key) ?? null,
        setItem: async (key, value) => { disk.set(key, value); },
        removeItem: async key => { disk.delete(key); },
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
  const storage = await import('../src/services/storage.ts').finally(() => hooks.deregister());
  const writer = storage.openStateWriter(null);
  const state = createInitialState();
  state.preferences = unlockPack(unlockPack(state.preferences, 'neon'), 'reef');
  assert.equal(await writer.save(storage.encodeLocalState(state)), null);
  const first = await storage.loadAppState();
  assert.equal(first.status, 'ok');
  assert.deepEqual(first.state.preferences.rewardProgress, { neon: 1, reef: 1 });
  assert.equal(storage.encodeLocalState(first.state), first.revision);
  await storage.stageRestorePoint(first.state);

  const next = { ...first.state, preferences: unlockPack(unlockPack(first.state.preferences, 'reef'), 'neon') };
  assert.equal(await writer.save(storage.encodeLocalState(next)), null);
  const current = await storage.loadAppState();
  const previous = await storage.getRestorePoint();
  assert.ok(previous);
  const restored = parseAppBackup(previous, current.state, 'local-rollback');
  assert.equal(restored.ok, true);
  assert.deepEqual(restored.state!.preferences.unlockedPacks, ['reef']);
  assert.deepEqual(restored.state!.preferences.rewardProgress, { neon: 2 });
});
