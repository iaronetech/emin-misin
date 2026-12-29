import test from 'node:test';
import assert from 'node:assert/strict';
import { swatches, themeFor } from '../src/theme/rewardThemes.ts';
import { REWARD_PACKS } from '../src/domain/rewardPacks.ts';
import { registerHooks } from 'node:module';
import { createInitialState } from '../src/domain/defaults.ts';
import { buildWidgetSnapshot } from '../src/domain/widgetLogic.ts';

const mocks = {
  'react-native': 'export const Platform = { OS: "android" };',
  'expo-modules-core': `
    export const bridge = { available: true };
    export const requireOptionalNativeModule = () => bridge.available ? {} : null;
  `,
  'expo-location': `
    export const calls = [];
    export const getForegroundPermissionsAsync = async () => {
      calls.push('check');
      return { granted: false };
    };
    export const requestForegroundPermissionsAsync = async () => {
      calls.push('request');
      return { granted: false };
    };
  `,
};

const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (Object.hasOwn(mocks, specifier)) {
      const body = mocks[specifier as keyof typeof mocks];
      return { url: 'data:text/javascript,' + encodeURIComponent(body), shortCircuit: true };
    }
    if (context.parentURL?.endsWith('/services/weather.ts') && specifier.startsWith('.')) {
      return next(specifier + '.ts', context);
    }
    return next(specifier, context);
  },
});
const { Platform } = await import('react-native');
const { calls } = await import('expo-location');
const { bridge } = await import('expo-modules-core');
const { pushWidgetSnapshot } = await import('../src/services/widgets.ts');
const { LIGHT_PALETTE, DARK_PALETTE } = await import('../src/theme/tokens.ts');
const { resolveWeatherLocation, fetchOpenMeteoForecast } = await import('../src/services/weather.ts');
hooks.deregister();

test('automatic weather refresh checks existing permission without prompting', async () => {
  const empty = { latitude: null, longitude: null };
  assert.equal(await resolveWeatherLocation('tr', empty, false), null);
  assert.deepEqual(calls, ['check']);
  const home = { latitude: 41.1277, longitude: 29.1155 };
  const place = await resolveWeatherLocation('tr', home, true);
  assert.equal(place?.latitude, home.latitude);
  assert.deepEqual(calls, ['check', 'request']);
});

test('invalid forecast cannot create a freezing alert, both requests are cancellable', async (t) => {
  const controller = new AbortController();
  const signals = [];
  t.mock.method(globalThis, 'fetch', async (_url, { signal }) => {
    signals.push(signal);
    return Response.json({ current: { temperature_2m: null } });
  });
  assert.equal(await fetchOpenMeteoForecast(40, 28, 'Home', controller.signal), null);
  assert.deepEqual(signals, [controller.signal, controller.signal]);
});

test('widget reports preview and native failures without advancing its timestamp', (t) => {
  const state = createInitialState('tr');
  const snapshot = buildWidgetSnapshot({
    activeScenario: state.scenarios[0], active: state.active, completedSession: null,
    weatherItems: [], weatherForecast: null, showWeatherHint: false, language: 'tr', darkTheme: true,
  });
  const preview = { nativeSupported: false, synced: false, syncedAt: null };
  Platform.OS = 'web';
  assert.deepEqual(pushWidgetSnapshot(snapshot), preview);
  Platform.OS = 'android';
  bridge.available = false;
  assert.deepEqual(pushWidgetSnapshot(snapshot), preview);
  bridge.available = true;
  const original = globalThis.require;
  t.after(() => {
    if (original) globalThis.require = original;
    else delete globalThis.require;
  });
  let received;
  globalThis.require = () => ({
    departureStatusAndroidWidget: { updateSnapshot: () => { throw new Error('bridge unavailable'); } },
    departureStatusIosWidget: { updateSnapshot: (payload) => { received = payload; } },
  });
  assert.deepEqual(pushWidgetSnapshot(snapshot), { nativeSupported: true, synced: false, syncedAt: null });
  Platform.OS = 'ios';
  const sent = pushWidgetSnapshot(snapshot);
  assert.equal(sent.synced, true);
  assert.ok(sent.syncedAt);
  assert.equal(received.status, snapshot.status);
  assert.equal(Object.hasOwn(received, 'weatherHint'), false);
});

test('all twelve packs have distinct light and dark actions, art swatches and backgrounds', () => {
  assert.equal(REWARD_PACKS.length, 12);
  assert.equal(new Set(REWARD_PACKS).size, 12);
  for (const base of [LIGHT_PALETTE, DARK_PALETTE]) {
    for (const token of ['primary', 'background', 'primarySoft'] as const) {
      const values = REWARD_PACKS.map((pack) => themeFor(base, pack)[token].toUpperCase());
      assert.equal(new Set(values).size, REWARD_PACKS.length, base.mode + ' ' + token);
    }
    for (const pack of REWARD_PACKS) {
      assert.equal(new Set(swatches[pack]).size, 4);
      const theme = themeFor(base, pack);
      assert.equal(theme.mode, base.mode);
      for (const prev of REWARD_PACKS) {
        assert.deepEqual(themeFor(themeFor(base, prev), pack), theme);
      }
    }
  }
});

test('card text and action labels meet 4.5:1 in every light and dark theme', () => {
  function luminance(hex: string) {
    const channels = hex.slice(1).match(/../g)!.map((s) => parseInt(s, 16) / 255);
    const [r, g, b] = channels.map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const palettes = [LIGHT_PALETTE, DARK_PALETTE].flatMap((base) => [
    base, ...REWARD_PACKS.map((id) => themeFor(base, id)),
  ]);
  for (const p of palettes) {
    for (const pair of [
      [p.textMuted, p.surface], [p.textSecondary, p.background], [p.textOnPrimary, p.primary], ['#FFFFFF', p.primaryDark],
      ...(p.primarySoft.startsWith('#') ? [[p.primary, p.primarySoft], [p.textSecondary, p.primarySoft]] : []),
      [p.textOnPrimary, p.danger], [p.danger, p.surface],
      [p.textOnPrimary, p.success], [p.textSecondary, p.border], [p.textSecondary, p.surfaceMuted],
      ...(p.mode === 'dark' ? [['#FFFFFF', p.surfaceElevated]] : []),
      ['#FFFFFF', p.successSolid], [p.success, p.surface], [p.warning, p.surface],
    ]) {
      const [low, high] = pair.map(luminance).sort((a, b) => a - b);
      assert.ok((high + 0.05) / (low + 0.05) >= 4.5, pair.join(' / '));
    }
  }
});
