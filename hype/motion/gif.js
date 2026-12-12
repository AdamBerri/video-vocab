// Encode a single deterministic study in memory. The offline player and the
// local skill use the same GIF89a writer. We never record the user's screen.
function gifPalette(rgba) {
  const reds = new Uint32Array(32768),
    greens = new Uint32Array(32768),
    blues = new Uint32Array(32768),
    counts = new Uint32Array(32768);
  const occupied = [];
  const bucket = (i) => ((rgba[i] >> 3) << 10) | ((rgba[i + 1] >> 3) << 5) | (rgba[i + 2] >> 3);
  const indices = new Uint8Array(rgba.length >> 2);
  for (let i = 0; i < rgba.length; i += 4) {
    const k = bucket(i);
    reds[k] += rgba[i];
    greens[k] += rgba[i + 1];
    blues[k] += rgba[i + 2];
    if (counts[k]++ === 0) occupied.push(k);
  }
  const channel = (n, bit) => (n >> bit) & 31;
  const analyze = (keys) => {
    let lo = [31, 31, 31],
      hi = [0, 0, 0],
      total = 0;
    for (const k of keys) {
      total += counts[k];
      for (let j = 0; j < 3; j++) {
        const v = channel(k, j * 5);
        if (lo[j] > v) lo[j] = v;
        if (hi[j] < v) hi[j] = v;
      }
    }
    const ranges = hi.map((v, i) => (v - lo[i]) * [0.82, 1, 0.96][i]);
    const span = Math.max(...ranges);
    return { keys, total, bit: ranges.indexOf(span) * 5, weight: span * Math.pow(total, 0.26) };
  };
  const bins = [analyze(occupied)];
  while (bins.length < 256) {
    let best = 0;
    for (let i = 1; i < bins.length; i++) if (bins[i].weight > bins[best].weight) best = i;
    const { keys, total, bit } = bins[best];
    if (keys.length < 2) break;
    keys.sort((m, n) => channel(m, bit) - channel(n, bit));
    let mid = 0,
      mass = 0;
    do mass += counts[keys[mid++]];
    while (mid < keys.length - 1 && mass < total / 2);
    bins[best] = analyze(keys.slice(0, mid));
    bins.push(analyze(keys.slice(mid)));
  }
  const colors = new Uint8Array(768),
    map = new Uint8Array(32768);
  for (const [i, { keys, total }] of bins.entries()) {
    let r = 0,
      g = 0,
      b = 0;
    for (const k of keys) {
      map[k] = i;
      r += reds[k];
      g += greens[k];
      b += blues[k];
    }
    colors.set([Math.round(r / total), Math.round(g / total), Math.round(b / total)], i * 3);
  }
  for (let i = 0; i < indices.length; i++) indices[i] = map[bucket(i * 4)];
  return { colors, indices };
}
function gifData(frame) {
  const bytes = [],
    table = new Map();
  let next = 258,
    bits = 9,
    n = 0,
    buf = 0;
  const emit = (code) => {
    buf |= code << n;
    n += bits;
    while (n >= 8) {
      bytes.push(buf & 255);
      n -= 8;
      buf >>>= 8;
    }
    if (next === 1 << bits && bits < 12) bits++;
  };
  emit(256);
  let prefix = frame[0];
  for (let i = 1; i < frame.length; i++) {
    const k = (prefix << 8) | frame[i];
    const code = table.get(k);
    if (code !== undefined) {
      prefix = code;
      continue;
    }
    emit(prefix);
    if (next < 4096) table.set(k, next++);
    else {
      emit(256);
      table.clear();
      next = 258;
      bits = 9;
    }
    prefix = frame[i];
  }
  emit(prefix);
  emit(257);
  if (n) bytes.push(buf & 255);
  const blocks = [8];
  for (let i = 0; i < bytes.length; i += 255)
    blocks.push(Math.min(255, bytes.length - i), ...bytes.slice(i, i + 255));
  blocks.push(0);
  return Uint8Array.from(blocks);
}
async function renderMotionGIF(id, level, seconds, progress, width = 480) {
  const h = Math.round((width * 9) / 16),
    w = width;
  const word = (n) => [n & 255, n >> 8];
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  const count = Math.round(15 * seconds),
    clock = (i) => Math.round((seconds * 100 * i) / count);
  const encoded = (s) => new TextEncoder().encode(s);
  const parts = [
    encoded('GIF89a'),
    Uint8Array.from([...word(w), ...word(h), 112, 0, 0, 33, 255, 11]),
    encoded('NETSCAPE2.0'),
    Uint8Array.from([3, 1, 0, 0, 0]),
  ];
  await document.fonts.ready;
  for (let j = 0; j < count; j++) {
    draw(canvas, id, j / count, level / 100);
    const frame = gifPalette(ctx.getImageData(0, 0, w, h).data);
    const delay = clock(j + 1) - clock(j);
    const header = [33, 249, 4, 4, ...word(delay), 0, 0, 44, 0, 0, 0, 0, ...word(w), ...word(h), 135];
    parts.push(Uint8Array.from(header), frame.colors, gifData(frame.indices));
    if (progress) await progress(j + 1, count);
  }
  parts.push(Uint8Array.of(59));
  return new Blob(parts, { type: 'image/gif' });
}
