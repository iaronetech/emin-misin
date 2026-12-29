// Run with Node. All effects are generated from damped impulses and seeded noise.
import { writeFileSync } from 'node:fs';

const rate = 44100;
const tau = 2 * Math.PI;
const decay = (t, seconds) => Math.exp(-t / seconds);

// Each mode is a frequency (Hz), amplitude and decay time (seconds).
function resonance(t, modes) {
  return modes.reduce((sum, [hz, amplitude, seconds]) =>
    sum + amplitude * Math.sin(tau * hz * t) * decay(t, seconds), 0);
}

// Peaks are calibrated for approx. -22 LUFS with a half-second silent tail.
function render(name, duration, peak, effect) {
  const frames = Math.round(duration * rate);
  const samples = new Float64Array(frames);
  let seed = 2718;
  let noise = 0;
  let max = 0;
  for (let i = 0; i < frames; i++) {
    const t = i / rate;
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    noise = 0.71 * noise + 0.29 * (seed / 2 ** 31 - 1);
    const fade = Math.min(1, t / 0.002, (frames - 1 - i) / (rate * 0.015));
    samples[i] = effect(t, noise) * fade;
    max = Math.max(max, Math.abs(samples[i]));
  }

  const wav = Buffer.alloc(44 + frames * 2);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(1, 22); // mono
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(frames * 2, 40);
  samples.forEach((value, i) => {
    wav.writeInt16LE(Math.round(32767 * peak * value / max), 44 + 2 * i);
  });
  for (const dir of ['assets', 'public']) {
    writeFileSync(new URL(`../${dir}/sounds/${name}.wav`, import.meta.url), wav);
  }
}

// A shrinking air bubble raises the frequency continuously as it collapses.
render('lagoon', 0.39, 0.556, (t, noise) => {
  const bubble = 1170 * t - 840 * 0.046 * (1 - decay(t, 0.046));
  const splash = 0.47 * noise * decay(t, 0.021);
  return Math.sin(tau * bubble) * (1 - decay(t, 0.008)) * decay(t, 0.056) + splash;
});

// The brief contact transient excites the walls of a hollow wooden block.
render('sunset', 0.34, 0.7, (t, noise) =>
  0.67 * noise * decay(t, 0.009) + resonance(t, [
    [428, 0.75, 0.048], [776, 0.54, 0.033], [1693, 0.32, 0.018], [2870, 0.18, 0.008],
  ])
);

// A single glassy impact with close, inharmonic resonances and a soft shimmering tail.
render('aurora', 0.78, 0.543, (t, noise) =>
  (1 - decay(t, 0.006)) * resonance(t, [
    [1371, 0.82, 0.11], [1387, 0.41, 0.09], [2234, 0.34, 0.132],
    [2261, 0.28, 0.105], [3584, 0.23, 0.055], [5311, 0.08, 0.031],
  ]) + 0.11 * noise * decay(t, 0.046)
);

// Subtract two low-pass filters to give each noise texture a different colour.
function noiseBand(low, high) {
  const slow = 1 - Math.exp(-tau * low / rate);
  const fast = 1 - Math.exp(-tau * high / rate);
  let lower = 0;
  let upper = 0;
  return (input) => {
    lower += slow * (input - lower);
    upper += fast * (input - upper);
    return upper - lower;
  };
}

function puff(t, rise, fall) {
  return t > 0 ? (1 - decay(t, rise)) * decay(t, fall) : 0;
}

// A light flutter of petals around a delicate porcelain tap.
const petals = noiseBand(1900, 5800);
render('blossom', 0.46, 0.586, (t, noise) => {
  const flutter = puff(t, 0.014, 0.052) + 0.54 * puff(t - 0.085, 0.032, 0.068);
  return 1.55 * petals(noise) * flutter + (1 - decay(t, 0.004)) * resonance(t, [
    [1743, 0.56, 0.064], [3025, 0.31, 0.032], [4284, 0.13, 0.026],
  ]);
});

// A little branch flexes and snaps among rustling pine needles.
const needles = noiseBand(920, 4250);
render('forest', 0.52, 0.42, (t, noise) => {
  const snap = Math.max(0, t - 0.063);
  const rustle = puff(t, 0.021, 0.072) + 0.52 * puff(t - 0.097, 0.014, 0.086);
  const brush = needles(noise) * (rustle + 1.35 * puff(snap, 0.0006, 0.014));
  const twig = resonance(snap, [
    [837, 0.3, 0.026], [2569, 0.17, 0.011], [464, 0.18, 0.04],
  ]);
  return Math.tanh(5 * (brush + twig));
});

// A bronze buoy rings once over a low wash of water.
const surf = noiseBand(110, 870);
render('harbor', 0.91, 0.635, (t, noise) =>
  1.35 * surf(noise) * puff(t, 0.08, 0.16) + (1 - decay(t, 0.008)) * resonance(t, [
    [322, 0.59, 0.174], [678, 0.38, 0.13], [911, 0.16, 0.117], [1542, 0.14, 0.049],
  ])
);

// A sweep across sand starts with sharp grains and fades into a dry whisper.
const grit = noiseBand(2700, 8700);
const sand = noiseBand(580, 2300);
render('dunes', 0.61, 0.579, (t, noise) => {
  const grains = grit(noise) * (1 + 6 * noise ** 2);
  const sheet = sand(noise);
  return Math.tanh(4 * (grains * puff(t, 0.034, 0.065) + sheet * puff(t - 0.038, 0.089, 0.092)));
});

// A fast electronic discharge with a continuously falling frequency.
render('neon', 0.31, 0.33, (t, noise) => {
  const phase = tau * (495 * t + 1650 * 0.03 * (1 - decay(t, 0.03)));
  const current = Math.sin(phase + 0.43 * Math.sin(2.47 * phase) * decay(t, 0.027));
  return Math.tanh(1.55 * current) * puff(t, 0.005, 0.05) + 0.46 * noise * decay(t, 0.009);
});

// A tiny glass bottle opens with a muted cork pop and a breath of air.
const breath = noiseBand(360, 1750);
render('lavender', 0.58, 0.586, (t, noise) => {
  const cork = resonance(t, [
    [529, 0.53, 0.032], [1250, 0.17, 0.023], [234, 0.41, 0.037],
  ]);
  return Math.tanh(2 * (1.62 * breath(noise) * puff(t, 0.031, 0.105) + cork));
});

// Irregular bursts of small, rising air bubbles under water.
const water = noiseBand(110, 580);
const bubbles = [
  [0, 1010, 0.61], [0.022, 1605, 0.35], [0.069, 803, 0.93],
  [0.105, 1422, 0.47], [0.183, 1287, 0.33], [0.257, 1775, 0.15],
];
render('reef', 0.49, 0.607, (t, noise) => {
  let sample = 1.7 * water(noise) * puff(t, 0.023, 0.079);
  for (const [start, hz, volume] of bubbles) {
    const age = t - start;
    if (age < 0) continue;
    const phase = tau * hz * (age + 2.78 * age ** 2);
    sample += volume * Math.sin(phase) * puff(age, 0.003, 0.024);
  }
  return sample;
});

// Packed snow compresses in uneven layers with a bright crack of ice.
const frost = noiseBand(1500, 6450);
const snow = noiseBand(130, 740);
render('alpine', 0.44, 0.573, (t, noise) => {
  const pressure = puff(t, 0.004, 0.027) + puff(t - 0.024, 0.008, 0.035)
    + 0.73 * puff(t - 0.087, 0.015, 0.052);
  const crunch = Math.tanh(4 * (snow(noise) + 0.63 * frost(noise)));
  return pressure * crunch + resonance(t, [
    [2984, 0.24, 0.028], [4362, 0.13, 0.018], [1275, 0.13, 0.049],
  ]);
});

// A balloon burner valve clicks, followed by a short, low rush of flame.
const flame = noiseBand(125, 495);
const jet = noiseBand(690, 2400);
render('cappadocia', 0.81, 0.501, (t, noise) => {
  const roar = Math.tanh(7 * flame(noise)) * puff(t - 0.021, 0.063, 0.143);
  const air = jet(noise) * puff(t - 0.009, 0.017, 0.094);
  return roar + 1.76 * air + resonance(t, [
    [732, 0.32, 0.013], [1292, 0.24, 0.008], [2173, 0.16, 0.012],
  ]);
});
