import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { createRewardedAdFlow, type RewardMode } from '../src/services/rewardedAdFlow.ts';

function simulate(mode: RewardMode = 'test') {
  const events: Record<string, () => void> = {};
  const calls: string[] = [];
  const state = { active: true, canRequestAds: true, privacyOptionsRequirementStatus: 'REQUIRED' };
  const ad = {
    addAdEventListener(type: string, listener: () => void) { events[type] = listener; },
    load() { calls.push('load'); },
    async show() { calls.push('show'); },
    destroy() { calls.push('destroy'); },
  };
  const sdk = {
    AdsConsent: {
      async requestInfoUpdate() { calls.push('update'); return state; },
      async loadAndShowConsentFormIfRequired() { calls.push('consent'); return state; },
      async showPrivacyOptionsForm() { calls.push('privacy'); },
    },
    AdsConsentPrivacyOptionsRequirementStatus: { REQUIRED: 'REQUIRED' },
    MobileAds: () => ({
      async setRequestConfiguration({ maxAdContentRating }: { maxAdContentRating: string }) {
        calls.push(maxAdContentRating);
      },
      async initialize() { calls.push('init'); },
    }),
    MaxAdContentRating: { G: 'G' },
    TestIds: { REWARDED: 'sample' },
    RewardedAd: {
      createForAdRequest(unit: string, options: object) {
        calls.push(unit);
        assert.deepEqual(options, { requestNonPersonalizedAdsOnly: true });
        return ad;
      },
    },
    AdEventType: { ERROR: 'error', CLOSED: 'closed' },
    RewardedAdEventType: { LOADED: 'loaded', EARNED_REWARD: 'earned' },
  };
  const flow = createRewardedAdFlow(mode, 'configured',
    () => sdk as unknown as typeof import('react-native-google-mobile-ads'), () => state.active);
  return { ...flow, events, calls, state, ad, sdk };
}

test('Unsupported platforms, missing live unit IDs and missing native modules fail safely', async () => {
  let attempted = 0;
  for (const mode of ['unavailable', 'preview', 'live', 'test'] as const) {
    const flow = createRewardedAdFlow(mode, undefined, () => {
      attempted++;
      throw new Error('Missing native module');
    }, () => true);
    assert.equal(await flow.showRewardedAd(), 'unavailable');
    assert.equal(await flow.openAdPrivacyOptions(), false);
    assert.equal(attempted, mode === 'test' ? 2 : 0);
  }
});

test('Android test mode requires UMP before initialization and only an SDK reward during playback counts', async () => {
  const { showRewardedAd, openAdPrivacyOptions, events, calls } = simulate();
  const pending = showRewardedAd();
  assert.equal(await showRewardedAd(), 'unavailable');
  assert.equal(await openAdPrivacyOptions(), false);
  await setImmediate();
  assert.deepEqual(calls, ['update', 'consent', 'G', 'init', 'sample', 'load']);
  events.earned();
  events.loaded();
  events.loaded();
  events.closed();
  events.earned();
  assert.equal(await pending, 'closed');
  assert.deepEqual(calls.slice(6), ['show', 'destroy']);

  const controller = new AbortController();
  const next = showRewardedAd(controller.signal);
  await setImmediate();
  events.loaded();
  controller.abort();
  events.earned();
  events.closed();
  events.error();
  assert.equal(await next, 'earned');
  assert.deepEqual(calls.slice(8), ['update', 'consent', 'sample', 'load', 'show', 'destroy']);
});

test('credit the first earned signal immediately, keeping the ad locked through dismissal', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const end of ['closed', 'error', 'timeout']) {
    const { showRewardedAd, events, calls } = simulate('live');
    let credits = 0;
    const request = showRewardedAd(undefined, () => { credits++; });
    await setImmediate();
    events.earned();
    assert.equal(credits, 0);
    events.loaded();
    events.earned();
    assert.equal(credits, 1, 'credit cannot depend on a later close callback');
    events.earned();
    assert.equal(await showRewardedAd(), 'unavailable');
    assert.equal(calls.at(-1), 'show');
    if (end === 'timeout') t.mock.timers.tick(301_000);
    else events[end]();
    assert.equal(await request, 'earned');
    events.earned();
    assert.equal(credits, 1);
    assert.equal(calls.filter(call => call === 'destroy').length, 1);
  }
});

test('A failed or insufficient UMP check prevents any SDK initialization or ad load', async () => {
  const { showRewardedAd, calls, state, sdk } = simulate('live');
  state.canRequestAds = false;
  assert.equal(await showRewardedAd(), 'consent');
  sdk.AdsConsent.requestInfoUpdate = async () => { throw new Error('offline'); };
  assert.equal(await showRewardedAd(), 'consent');
  assert.deepEqual(calls, ['update', 'consent']);
});

test('Privacy options use UMP alone and only open where required', async () => {
  const { openAdPrivacyOptions, calls, state } = simulate();
  state.privacyOptionsRequirementStatus = 'NOT_REQUIRED';
  assert.equal(await openAdPrivacyOptions(), false);
  state.privacyOptionsRequirementStatus = 'REQUIRED';
  assert.equal(await openAdPrivacyOptions(), true);
  assert.deepEqual(calls, ['update', 'update', 'privacy']);
  assert.equal(await simulate('unavailable').openAdPrivacyOptions(), false);
});

test('leaving Profile cancels a pending privacy check and a late UMP response cannot present a form', async () => {
  const { openAdPrivacyOptions, calls, state, sdk } = simulate();
  const controller = new AbortController();
  const update = Promise.withResolvers<typeof state>();
  sdk.AdsConsent.requestInfoUpdate = () => update.promise;
  const pending = openAdPrivacyOptions(controller.signal);
  controller.abort();
  assert.equal(await pending, false);
  update.resolve(state);
  await setImmediate();
  assert.deepEqual(calls, []);
  assert.equal(await openAdPrivacyOptions(controller.signal), false);
  assert.equal(await openAdPrivacyOptions(), true);
  assert.deepEqual(calls, ['privacy']);
});

test('Aborting or leaving the foreground before playback prevents even a late load callback from showing the ad', async () => {
  for (const abort of [true, false]) {
    const { showRewardedAd, calls, state, events } = simulate('live');
    const controller = new AbortController();
    let credits = 0;
    const pending = showRewardedAd(controller.signal, () => { credits++; });
    await setImmediate();
    if (abort) controller.abort();
    else state.active = false;
    events.loaded();
    events.earned();
    assert.equal(await pending, 'closed');
    assert.equal(credits, 0);
    assert.deepEqual(calls.slice(-3), ['configured', 'load', 'destroy']);
  }
});

test('A timed-out UMP update cannot trigger a late form or ad', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { showRewardedAd, calls, state, sdk } = simulate();
  const request = Promise.withResolvers<typeof state>();
  sdk.AdsConsent.requestInfoUpdate = () => request.promise;
  const pending = showRewardedAd();
  t.mock.timers.tick(21_000);
  assert.equal(await pending, 'consent');
  request.resolve(state);
  await setImmediate();
  assert.deepEqual(calls, []);
});

test('Missing load and close callbacks time out and release resources without inferring a reward', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const loaded of [false, true]) {
    const { showRewardedAd, calls, events } = simulate();
    const pending = showRewardedAd();
    await setImmediate();
    if (loaded) events.loaded();
    t.mock.timers.tick(301_000);
    events.loaded();
    assert.equal(await pending, 'failed');
    assert.equal(calls.filter(c => c === 'show').length, loaded ? 1 : 0);
    assert.equal(calls.at(-1), 'destroy');
  }
});

test('Both synchronous and asynchronous native show failures settle and clean up once', async () => {
  for (const sync of [true, false]) {
    const { showRewardedAd, calls, events, ad } = simulate();
    ad.show = () => {
      if (sync) throw new Error('destroyed');
      return Promise.reject(new Error('declined'));
    };
    const pending = showRewardedAd();
    await setImmediate();
    events.loaded();
    assert.equal(await pending, 'failed');
    events.error();
    assert.equal(calls.filter(c => c === 'destroy').length, 1);
  }
});

test('Android configuration uses only the sample app by default and removes metadata when off', (t) => {
  const configure = createRequire(import.meta.url)('../app.config.js');
  const env = { ...process.env };
  delete env.EMIN_ANDROID_PREVIEW;
  delete env.ADMOB_MODE;
  delete env.ADMOB_ANDROID_APP_ID;
  delete env.ADMOB_ANDROID_REWARDED_ID;
  t.mock.property(process, 'env', env);
  const config = { plugins: ['expo-router'], extra: { keep: true } };
  const sample = configure({ config });
  assert.deepEqual(sample.extra, { keep: true, rewardedAds: { mode: 'test' } });
  assert.deepEqual(sample.plugins.at(-1), [
    './plugins/withAndroidRewardedAds.js', { androidAppId: 'ca-app-pub-3940256099942544~3347511713' },
  ]);
  process.env.ADMOB_MODE = 'off';
  assert.deepEqual(configure({ config }).plugins, ['expo-router']);
  process.env.ADMOB_MODE = 'live';
  assert.throws(() => configure({ config }), /non-test publisher/);
  process.env.ADMOB_ANDROID_APP_ID = 'ca-app-pub-3940256099942544~3347511713';
  process.env.ADMOB_ANDROID_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';
  assert.throws(() => configure({ config }), /non-test publisher/);
  process.env.ADMOB_MODE = 'typo';
  assert.throws(() => configure({ config }), /ADMOB_MODE/);
});

test('standalone preview has separate storage and deep links and cannot use live ads', (t) => {
  const require = createRequire(import.meta.url);
  const configure = require('../app.config.js');
  const config = require('../app.json').expo;
  t.mock.property(process, 'env', { ...process.env, EMIN_ANDROID_PREVIEW: '1', ADMOB_MODE: 'test' });
  const preview = configure({ config });
  assert.equal(preview.android.package, 'com.eminmisin.app.preview');
  assert.notEqual(preview.scheme, config.scheme);
  assert.equal(preview.locales.tr.android.app_name, 'Emin misin? Test');
  assert.equal(preview.extra.rewardedAds.mode, 'test');
  process.env.ADMOB_MODE = 'live';
  assert.throws(() => configure({ config }), /Preview APKs/);
  process.env.ADMOB_MODE = 'test';
  delete process.env.EMIN_ANDROID_PREVIEW;
  const normal = configure({ config });
  assert.equal(normal.android.package, 'com.eminmisin.app');
  assert.equal(normal.locales.tr, './locales/tr.json');
  assert.equal(normal.name, 'Emin misin?');
});
