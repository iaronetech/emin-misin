import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { DEFAULT_SCENARIOS } from '../src/domain/defaults.ts';
import { BUILT_IN_OPTIONAL_CATALOG } from '../src/domain/optionalCatalog.ts';
import { REWARD_PACKS } from '../src/domain/rewardPacks.ts';
import {
  getSoundPreset,
  NOTIFICATION_SOUND_PRESETS,
  resolveSmartSoundForItem,
} from '../src/domain/soundCatalog.ts';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url));

test('each notification channel is distinct and its web and native sound files match', () => {
  const { expo } = JSON.parse(read('app.json').toString());
  const [, { sounds }] = expo.plugins.find(([name]) => name === 'expo-notifications');
  const channels = new Set(NOTIFICATION_SOUND_PRESETS.map(preset => preset.channelId));
  assert.equal(channels.size, NOTIFICATION_SOUND_PRESETS.length);
  for (const { id, fileName, webPath } of NOTIFICATION_SOUND_PRESETS) {
    if (id === 'silent') continue;
    assert.ok(sounds.includes(`./assets/sounds/${fileName}`), id);
    assert.equal(webPath?.split('?')[0], `/sounds/${fileName}`);
    assert.ok(read(`assets/sounds/${fileName}`).equals(read(`public/sounds/${fileName}`)), id);
  }
});

test('all 12 reward packs have distinct short, unclipped mono PCM effects', () => {
  assert.equal(REWARD_PACKS.length, 12);
  const effects: Buffer[] = [];
  for (const id of REWARD_PACKS) {
    const { fileName } = getSoundPreset(id);
    assert.equal(fileName, `${id}.wav`);
    const wav = read(`assets/sounds/${fileName}`);
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
    assert.equal(wav.toString('ascii', 8, 16), 'WAVEfmt ');
    assert.equal(wav.readUInt16LE(20), 1);
    assert.equal(wav.readUInt16LE(22), 1);
    assert.equal(wav.readUInt32LE(24), 44100);
    assert.equal(wav.readUInt16LE(34), 16);
    assert.equal(wav.toString('ascii', 36, 40), 'data');
    assert.equal(wav.readUInt32LE(40), wav.length - 44);
    assert.ok((wav.length - 44) / (44100 * 2) < 1);
    assert.equal(wav.readInt16LE(44), 0);
    assert.equal(wav.readInt16LE(wav.length - 2), 0);
    let peak = 0;
    for (let i = 44; i < wav.length; i += 2) {
      peak = Math.max(peak, Math.abs(wav.readInt16LE(i)));
    }
    assert.ok(peak > 0 && peak < 32767, id);
    const samples = wav.subarray(44);
    assert.ok(!effects.some(previous => previous.equals(samples)), `Duplicate effect ${id}`);
    effects.push(samples);
  }
});

test('automatic item sounds never select reward effects', () => {
  const items = DEFAULT_SCENARIOS.flatMap(scenario => scenario.items);
  for (const item of [...items, ...BUILT_IN_OPTIONAL_CATALOG]) {
    const sound = resolveSmartSoundForItem(item);
    assert.ok(!REWARD_PACKS.some(id => id === sound), item.id);
  }
});
