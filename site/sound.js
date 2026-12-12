import { clamp, gradient, path, text } from './art.js';

const rates = 24000,
  tau = 2 * Math.PI,
  buffers = new Map();
let context;
function synthesize(mode) {
  if (buffers.has(mode)) return buffers.get(mode);
  const len = rates * 3.6,
    L = new Float32Array(len),
    R = new Float32Array(len);
  // Generate once so both the waveform and the listening example use the same samples.
  const sinus = (f, t) => Math.sin(tau * f * t);
  function pluck(t) {
    if (t < 0 || t > 0.48) return 0;
    return (
      (sinus(440, t) + 0.52 * sinus(660, t) + 0.27 * sinus(1320, t)) *
      Math.exp(-13 * t) *
      clamp(t / 0.005)
    );
  }
  let seed = 47;
  function noise() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  for (let i = 0; i < len; i++) {
    const t = i / rates,
      s = t / 3.6;
    const env = clamp(t / 0.045) * clamp((3.6 - t) / 0.06);
    let v = 0.52 * sinus(330, t),
      pan = 0,
      l = 0,
      r = 0;
    switch (mode) {
      case 'fadein':
      case 'fadeout':
        v =
          (0.46 * sinus(220, t) + 0.28 * sinus(330, t) + 0.24 * sinus(550, t)) *
          (mode === 'fadein' ? clamp(t / 3) : clamp((3.55 - t) / 3));
        break;
      case 'lowpass':
      case 'highpass': {
        const phase = t % 0.45;
        v =
          (0.52 * sinus(165, t) + 0.26 * sinus(330, t) + 0.26 * sinus(1320, t) + 0.16 * sinus(1760, t)) *
          Math.exp(-3 * phase) *
          clamp(phase / 0.01);
        break;
      }
      case 'slap':
      case 'ping':
      case 'reverb':
      case 'delay': {
        const q = (t % 1.8) - 0.11;
        v = pluck(q);
        if (mode === 'slap') v += 0.55 * pluck(q - 0.11);
        if (mode === 'delay' || mode === 'ping')
          for (let j = 1; j < 6; j++) {
            const echo = pluck(q - 0.32 * j) * 0.63 ** j;
            if (mode === 'delay') v += echo;
            else if (j % 2) l += echo;
            else r += echo;
          }
        if (mode === 'reverb')
          for (let j = 1; j <= 44; j++) {
            const u = q - 0.024 * j;
            if (u > 0)
              v += 0.13 * Math.sin(j * 71) * pluck(u) * Math.exp(-2.8 * u) * Math.exp(-0.038 * j);
          }
        if (mode === 'reverb' && q > 0) v += noise() * 0.035 * Math.exp(-4 * q);
        break;
      }
      case 'tremolo':
        v *= 0.55 + 0.45 * sinus(5, t);
        break;
      case 'vibrato':
        v = 0.52 * Math.sin(tau * 330 * t + 1.7 * sinus(5, t));
        break;
      case 'pitch':
      case 'stretch': {
        const d = mode === 'stretch' ? 1 : 0.5,
          j = Math.floor(t / d);
        v =
          j > 2
            ? 0
            : 0.62 *
              sinus([220, 277.18, 329.63][j] * (mode === 'pitch' ? 2 : 1), t) *
              Math.sin((Math.PI * (t % d)) / d);
        break;
      }
      case 'pan':
        pan = 2 * s - 1;
        break;
      case 'mono':
        break;
      case 'crescendo':
      case 'dim': {
        const j = Math.floor(t / 0.45);
        v =
          sinus(330, t) *
          Math.sin((Math.PI * (t % 0.45)) / 0.45) *
          (0.08 + 0.11 * (mode === 'dim' ? 7 - j : j));
        break;
      }
    }
    L[i] = 0.31 * env * (v * Math.sqrt(1 - pan) + l);
    R[i] = 0.31 * env * (v * Math.sqrt(1 + pan) + r);
  }
  if (mode === 'lowpass' || mode === 'highpass') {
    const f = mode === 'lowpass' ? 450 : 900,
      k = 1 - Math.exp((-tau * f) / rates);
    for (const data of [L, R])
      for (let pass = 0; pass < 3; pass++) {
        let z = 0;
        for (let i = 0; i < len; i++) {
          z += k * (data[i] - z);
          data[i] = mode === 'lowpass' ? z : data[i] - z;
        }
      }
  }
  const wave = [L, R].map((samples) =>
    Array.from({ length: 160 }, (_, j) => {
      let hi = 0;
      for (let i = j * 540; i < (j + 1) * 540; i += 2) hi = Math.max(hi, Math.abs(samples[i]));
      return hi;
    }),
  );
  const result = { L, R, wave };
  if (buffers.size > 12) buffers.delete(buffers.keys().next().value);
  buffers.set(mode, result);
  return result;
}
export function audition(mode) {
  context ??= new AudioContext();
  void context.resume();
  const { L, R } = synthesize(mode),
    buffer = context.createBuffer(2, L.length, rates);
  buffer.copyToChannel(L, 0);
  buffer.copyToChannel(R, 1);
  const node = context.createBufferSource();
  node.buffer = buffer;
  node.connect(context.destination);
  node.start();
  return () => {
    node.stop();
    node.disconnect();
  };
}
export function waveform(c, mode, t) {
  c.fillStyle = gradient(c, 20, 0, 450, 270, [
    [0, '#24184d'],
    [1, '#191634'],
  ]);
  c.fillRect(0, 0, 480, 270);
  const { wave } = synthesize(mode);
  const peak = Math.max(0.19, ...wave.flat());
  for (const [channel, y] of [89, 181].entries()) {
    text(c, channel ? 'R' : 'L', 18, y, 12, '#ccc2f1');
    for (let j = 0; j < 160; j++) {
      const h = Math.max(1, (wave[channel][j] * 42) / peak);
      c.fillStyle = j / 160 <= t ? '#aff9e0' : '#9980ea';
      c.fillRect(41 + j * 2.6, y - h, 1.7, h * 2);
    }
  }
  const x = 41 + t * 416;
  path(
    c,
    [
      [x, 29],
      [x, 241],
    ],
    '#fff',
    1.5,
  );
}
