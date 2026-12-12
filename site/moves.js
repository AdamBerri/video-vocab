import {
  W,
  H,
  mint,
  cream,
  orange,
  ink,
  clamp,
  mix,
  ease,
  phase,
  pulse,
  text,
  box,
  dot,
  ellipse,
  path,
  arrow,
  pill,
  gradient,
  backdrop,
  clip,
  shadow,
  bottle,
  panel,
  browser,
  pointer,
  figure,
  progress,
  compare,
} from './art.js';

export function motion(c, mode, t) {
  const k = phase(t, 0.11, 0.81),
    u = clamp((t - 0.1) / 0.8);
  backdrop(c, '#263451', '#40526b');
  if (
    [
      'speedgraph',
      'valuegraph',
      'spacing',
      'temporal',
      'linear',
      'stretch',
      'ramp',
      'remap',
      'hold',
    ].includes(mode)
  ) {
    let curve = (x) => {
      if (mode === 'linear') return x;
      if (mode === 'hold') return x < 0.55 ? 0.23 : 0.78;
      if (mode === 'stretch') return clamp(x * 0.69);
      if (mode === 'remap') return x < 0.32 ? x * 1.4 : x < 0.58 ? 0.448 : 0.448 + (x - 0.58) * 1.32;
      if (mode === 'ramp') return x ** 2.55;
      return ease(x);
    };
    const ticks = Array.from({ length: 9 }, (_, i) => 60 + 360 * curve(i / 8));
    path(
      c,
      [
        [60, 171],
        [420, 171],
      ],
      '#ddebf357',
      2,
    );
    ticks.forEach((x) => dot(c, x, 171, 3, '#e4eacd80'));
    dot(c, 60 + 360 * curve(u), 171, 12, mint);
    const pts = Array.from({ length: 51 }, (_, i) => {
      const x = i / 50,
        y = mode === 'speedgraph' ? (curve(Math.min(1, x + 0.02)) - curve(x)) / 0.029 : curve(x);
      return [60 + x * 360, 135 - 82 * clamp(y)];
    });
    if (mode !== 'spacing') path(c, pts, '#a5bffa', 3);
    if (mode === 'spacing')
      ticks.slice(0, -1).forEach((x, i) =>
        path(
          c,
          [
            [x, 126],
            [ticks[i + 1], 126],
          ],
          i % 2 ? orange : mint,
          3,
        ),
      );
    const at = pts[Math.min(50, Math.round(u * 50))];
    if (mode !== 'spacing') dot(c, ...at, 5, orange);
    pill(
      c,
      mode === 'speedgraph'
        ? 'SPEED'
        : mode === 'remap'
          ? 'SOURCE TIME'
          : mode === 'spacing'
            ? 'DISTANCE BETWEEN FRAMES'
            : 'POSITION',
      24,
      19,
    );
    progress(c, t, 231, ['START', 'TIME', 'END']);
    return;
  }
  if (['poses', 'straight', 'twos', 'posterize'].includes(mode)) {
    const quant =
      mode === 'twos' ? Math.floor(t * 43.2) / 43.2 : mode === 'posterize' ? Math.floor(t * 8) / 8 : t;
    const item = Math.floor(quant * 8),
      x = 65 + (mode === 'twos' ? quant * 350 : item * 47);
    progress(c, t, 229, ['01', '02', '03', '04', '05', '06', '07', '08']);
    if (mode === 'straight') {
      const points = Array.from({ length: 1 + Math.floor(u * 80) }, (_, i) => [
        68 + i * 4,
        133 + 31 * Math.sin(i / 9),
      ]);
      path(c, points, mint, 6);
      dot(c, ...points.at(-1), 6, cream);
    } else {
      [0, 1, 2].forEach((i) => {
        c.save();
        c.globalAlpha = 0.27;
        figure(c, 99 + i * 135, 132, 0.63, i * 1.45);
        c.restore();
      });
      figure(c, mode === 'poses' ? 65 + u * 350 : x, 133, 0.72, Math.sin(item) * 1.2, mint);
    }
    pill(
      c,
      mode === 'twos'
        ? '2 FRAMES PER DRAWING'
        : mode === 'posterize'
          ? 'STEPPED MOTION'
          : mode === 'poses'
            ? 'KEY POSES'
            : 'FRAME BY FRAME',
      24,
      20,
    );
    return;
  }
  if (mode === 'stagger') {
    for (let i = 0; i < 5; i++) {
      const y = mix(181, 91, phase(t, 0.1 + i * 0.085, 0.42 + i * 0.085));
      box(c, 68 + i * 73, y, 49, 49, 9, i % 2 ? orange : mint);
      text(c, String(i + 1), 92 + i * 73, y + 25, 15, ink, 'center');
    }
    return;
  }
  if (mode === 'anchor') {
    const angle = Math.sin(k * Math.PI * 2) * 0.9;
    c.save();
    c.translate(156, 146);
    c.rotate(angle);
    box(c, 0, -17, 162, 34, 7, mint);
    c.restore();
    dot(c, 156, 146, 8, orange);
    path(
      c,
      [
        [146, 146],
        [166, 146],
      ],
      ink,
      1,
    );
    path(
      c,
      [
        [156, 136],
        [156, 156],
      ],
      ink,
      1,
    );
    pill(c, 'PIVOT', 112, 181);
    return;
  }
  if (['arc', 'spatial', 'orient', 'cycle', 'pingpong'].includes(mode)) {
    const route = (x) =>
      mode === 'cycle'
        ? [240 + 134 * Math.cos(2 * Math.PI * x), 140 + 66 * Math.sin(2 * Math.PI * x)]
        : [65 + 350 * x, 177 - 95 * Math.sin(Math.PI * x)];
    const z = mode === 'pingpong' ? 1 - Math.abs(2 * u - 1) : u;
    path(
      c,
      Array.from({ length: 51 }, (_, i) => route(i / 50)),
      '#deebeb78',
      2,
    );
    if (mode === 'spatial')
      path(
        c,
        [
          [65, 177],
          [415, 177],
        ],
        '#eab4979b',
        2,
      );
    const [x, y] = route(z),
      [nx, ny] = route(z + 0.001);
    if (mode === 'orient') arrow(c, x, y, Math.atan2(ny - y, nx - x), 23);
    else dot(c, x, y, 14, mint);
    dot(c, 65, 177, 5, orange);
    if (mode !== 'cycle') dot(c, 415, 177, 5, orange);
    return;
  }
  const job = mode === 'exaggerate' ? 'exaggeration' : mode;
  if (job === 'exaggeration') {
    compare(c, 'Understated', 'Exaggerated');
    [0, 1].forEach((i) => {
      const x = 120 + i * 240;
      figure(
        c,
        x,
        164 - Math.sin(Math.PI * k) * (i ? 59 : 24),
        0.77,
        Math.sin(k * 4),
        i ? mint : orange,
      );
    });
    return;
  }
  if (mode === 'displace') {
    compare(c, 'Source time', 'Delayed region');
    [0, 1].forEach((i) => {
      for (let j = 0; j < 5; j++) {
        const x = 64 + i * 236 + j * 26;
        const m = clamp(u - (i && j > 1 ? 0.24 : 0));
        box(c, x, 152 - 48 * Math.sin(m * Math.PI * 2), 19, 69, 4, j % 2 ? mint : orange);
      }
    });
    return;
  }
  let x = mix(70, 410, k),
    y = 148;
  path(
    c,
    [
      [50, 200],
      [430, 200],
    ],
    '#efefe15c',
    2,
  );
  if (mode === 'anticipation') x -= 36 * pulse(t, 0.18, 0.15);
  if (mode === 'squash' || mode === 'secondary') y = 176 - 93 * Math.sin(Math.PI * k);
  if (['follow', 'overlap'].includes(mode)) {
    for (let i = 4; i >= 1; i--) {
      const xx =
        mode === 'follow'
          ? mix(70, 410, phase(t, 0.12 + i * 0.031, 0.72 + i * 0.048)) - i * 13
          : mix(70, 410, phase(t, 0.13 + i * 0.083, 0.67 + i * 0.072));
      dot(c, xx, y + 17 + i * 4, 13 - i * 1.5, '#a9c4f8');
    }
  }
  if (['echo', 'trail', 'blend'].includes(mode)) {
    [3, 2, 1].forEach((i) => {
      c.save();
      c.globalAlpha = mode === 'blend' ? 0.25 : 0.57 - i * 0.11;
      dot(c, mix(70, 410, phase(t, 0.11 + i * 0.035, 0.81 + i * 0.035)), y, 18, mint);
      c.restore();
    });
  }
  if (mode === 'secondary') {
    figure(c, x, y, 0.64, Math.sin(t * 21), mint);
    return;
  }
  const impact = pulse(t, 0.8, 0.09),
    stretch = mode === 'squash' ? pulse(t, 0.49, 0.31) : 0;
  ellipse(
    c,
    x,
    y + (mode === 'squash' ? impact * 8 : 0),
    18 + (mode === 'squash' ? 16 * impact - 4 * stretch : 0),
    18 - stretch * -9 - (mode === 'squash' ? 8 * impact : 0),
    mint,
  );
}

function radial(c, x, y, r, kind, t) {
  const points = Array.from({ length: 151 }, (_, i) => {
    const a = (i / 150) * Math.PI * 2;
    const z =
      kind === 'wiggle'
        ? 1 + 0.15 * Math.sin(a * 7 + t * 16) + 0.07 * Math.cos(a * 11 - t * 14)
        : kind === 'pucker'
          ? 1 + 0.33 * Math.cos(a * 6) * Math.sin(t * Math.PI * 2)
          : 1;
    return [x + Math.cos(a) * r * z, y + Math.sin(a) * r * z];
  });
  path(c, points, '#e8edbf', 3, true, '#688846');
}
function pattern(c, t) {
  c.fillStyle = gradient(c, -30, 0, 510, 270, [
    [0, '#295144'],
    [0.28, '#8fac83'],
    [0.55, '#f4b27e'],
    [0.82, '#bf6868'],
    [1, '#523a5a'],
  ]);
  c.fillRect(0, 0, W, H);
  for (let i = -4; i < 17; i++)
    path(
      c,
      [
        [i * 34 - t * 68, 0],
        [i * 34 + 115 - t * 68, 270],
      ],
      '#f7f6de53',
      6,
    );
}
export function shape(c, mode, t) {
  backdrop(c, '#384b2d', '#627741');
  const k = phase(t, 0.08, 0.82);
  if (['alpha', 'luma', 'inverse', 'travel', 'mask', 'gradient'].includes(mode)) {
    c.save();
    if (mode === 'gradient') {
      pattern(c, t);
      c.restore();
      return;
    }
    if (mode === 'luma') {
      const radius = 82 + k * 44;
      c.beginPath();
      c.arc(240, 135, radius, 0, Math.PI * 2);
      c.clip();
      pattern(c, t);
      const radialGlow = c.createRadialGradient(240, 135, 8, 240, 135, radius);
      radialGlow.addColorStop(0, '#243c2c00');
      radialGlow.addColorStop(0.7, '#243c2c55');
      radialGlow.addColorStop(1, '#304b31');
      c.fillStyle = radialGlow;
      c.fillRect(0, 0, W, H);
      c.restore();
      pill(c, 'BRIGHTER = MORE REVEAL', 23, 20);
      return;
    }
    if (mode === 'inverse') {
      c.beginPath();
      c.rect(0, 0, W, H);
      c.arc(111 + 258 * k, 143, 54, 0, Math.PI * 2, true);
      c.clip('evenodd');
    } else {
      c.beginPath();
      if (mode === 'travel') c.roundRect(20 + 263 * k, 50, 155, 165, 12);
      else if (mode === 'mask')
        c.roundRect(240 - 125 * k, 137 - 92 * k, Math.max(4, 250 * k), Math.max(4, 184 * k), 12);
      else c.roundRect(153, 52, 174, 168, Math.max(4, 80 - 60 * k));
      c.clip();
    }
    pattern(c, t);
    c.restore();
    if (mode === 'inverse') dot(c, 111 + 258 * k, 143, 8, '#d5df9c');
    return;
  }
  if (mode === 'repeat' || mode === 'twist') {
    for (let i = 0; i < 10; i++) {
      c.save();
      if (mode === 'repeat') {
        c.translate(64 + i * 35, 137 + Math.sin(i * 0.5 + t * 6) * 34);
        c.rotate(i * 0.16 + k);
        box(c, -14, -14, 28, 28, 4, i % 2 ? mint : orange);
      } else {
        c.translate(240, 134);
        c.rotate(i * 0.2 + (0.95 * k * i) / 8);
        const s = 150 - i * 13;
        box(c, -s / 2, -s / 2, s, s, 7, null, i % 2 ? mint : orange);
      }
      c.restore();
    }
    return;
  }
  if (mode === 'wiggle' || mode === 'pucker') {
    radial(c, 240, 134, 67, mode, t);
    return;
  }
  if (mode === 'morph') {
    const pts = Array.from({ length: 101 }, (_, i) => {
      const a = (i / 100) * Math.PI * 2,
        x = Math.cos(a),
        y = Math.sin(a),
        m = 1 / Math.max(Math.abs(x), Math.abs(y));
      return [240 + 72 * x * mix(1, m, k), 136 + 72 * y * mix(1, m, k)];
    });
    path(c, pts, cream, 3, true, mint);
    return;
  }
  if (mode === 'merge') {
    box(c, 154 + 70 * k, 87, 104, 95, 16, mint);
    ellipse(c, 333 - 91 * k, 133, 48, 48, t > 0.48 ? mint : orange);
    pill(c, t > 0.48 ? 'UNION' : 'TWO PATHS', 24, 19);
    return;
  }
  if (mode === 'round' || mode === 'offset' || mode === 'sweep') {
    box(
      c,
      151 - 22 * (mode === 'offset' ? k : 0),
      76 - 22 * (mode === 'offset' ? k : 0),
      178 + 44 * (mode === 'offset' ? k : 0),
      119 + 44 * (mode === 'offset' ? k : 0),
      mode === 'round' ? 2 + 53 * k : 12,
      '#a9cc7c',
      cream,
    );
    if (mode === 'offset') box(c, 151, 76, 178, 119, 9, null, '#5a7959');
    if (mode === 'sweep') {
      c.save();
      clip(c, 151, 76, 178, 119, 12);
      let x = 89 + 263 * k;
      c.fillStyle = gradient(c, x - 24, 0, x + 24, 0, [
        [0, '#fff0'],
        [0.5, '#fffbc1'],
        [1, '#fff0'],
      ]);
      c.fillRect(x - 24, 76, 48, 119);
      c.restore();
    }
    text(c, 'FIELD', 240, 136, 22, '#263b2d', 'center', 900);
    return;
  }
  if (mode === 'trim') {
    c.lineWidth = 4;
    c.strokeStyle = '#dfedb85b';
    c.beginPath();
    c.arc(240, 135, 70, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = mint;
    c.lineCap = 'round';
    c.lineWidth = 12;
    c.beginPath();
    c.arc(240, 135, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k);
    c.stroke();
    dot(c, 240 + 70 * Math.sin(k * 2 * Math.PI), 135 - 70 * Math.cos(k * 2 * Math.PI), 5, cream);
    return;
  }
  const points =
    mode === 'write'
      ? [
          [114, 151],
          [166, 189],
          [218, 131],
          [268, 100],
          [320, 109],
          [365, 74],
        ]
      : Array.from({ length: 17 }, (_, i) => [65 + 22 * i, 137 + (i % 2 ? -1 : 1) * 31 * k]);
  if (mode === 'write') {
    const end = k * (points.length - 1),
      i = Math.floor(end),
      extra = end - i;
    const shown = points.slice(0, i + 1);
    if (i + 1 < points.length) shown.push(points[i].map((n, j) => mix(n, points[i + 1][j], extra)));
    path(c, points, '#dbe9bd40', 4);
    path(c, shown, mint, 8);
    dot(c, ...shown.at(-1), 5, cream);
  } else {
    path(c, points, mint, 6);
  }
}

export function type(c, mode, t) {
  backdrop(c, '#493c54', '#665a77');
  const k = phase(t, 0.11, 0.79),
    style = 'Georgia';
  if (mode === 'knockout') {
    c.font = '900 120px Arial';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = cream;
    c.fillText('FIELD', 240, 143);
    const art = document.createElement('canvas');
    art.width = W;
    art.height = H;
    const m = art.getContext('2d');
    pattern(m, t);
    m.globalCompositeOperation = 'destination-in';
    text(m, 'FIELD', 240, 143, 120, cream, 'center', 900);
    c.drawImage(art, 0, 0);
    return;
  }
  if (mode === 'path') {
    const letters = 'TAKE IT SLOW';
    for (let i = 0; i < letters.length; i++) {
      const a = -1.06 + i * 0.18 + k * 0.5;
      c.save();
      c.translate(240 + Math.sin(a) * 141, 221 - Math.cos(a) * 141);
      c.rotate(a);
      text(c, letters[i], 0, 0, 33, mint, 'center', 700, style);
      c.restore();
    }
    return;
  }
  if (['characters', 'tracking', 'range', 'animator', 'wordmark'].includes(mode)) {
    const word = mode === 'wordmark' ? 'FIELD' : 'MOTION';
    for (let i = 0; i < word.length; i++) {
      const spread = mode === 'tracking' ? 27 + 24 * k : 49;
      const x = 240 + (i - (word.length - 1) / 2) * spread;
      const b = phase(t, 0.08 + i * 0.058, 0.32 + i * 0.058);
      let y = 132;
      if (mode === 'characters' || mode === 'wordmark') y += 63 * (1 - b);
      if (mode === 'animator' || mode === 'range') y -= 25 * pulse(t, 0.18 + i * 0.105, 0.15);
      text(c, word[i], x, y, 49, b > 0.4 ? mint : cream, 'center', 800, style);
      if (mode === 'range' && Math.abs(y - 132) > 9) box(c, x - 19, y + 30, 38, 4, 2, orange);
    }
    return;
  }
  if (['assembly', 'reveal', 'lockup'].includes(mode)) {
    const x = mode === 'lockup' ? 167 : 240;
    for (let i = 0; i < 3; i++) {
      c.save();
      c.translate(x + (i - 1) * 27 + (i - 1) * 116 * (1 - k), 137 + (i === 1 ? -22 : 18) * (1 - k));
      c.rotate((i - 1) * 1.2 * (1 - k));
      box(c, -10, -26, 20, 52, 10, i === 1 ? orange : mint);
      c.restore();
    }
    if (mode === 'lockup' || mode === 'reveal') {
      c.save();
      c.globalAlpha = k;
      text(
        c,
        'FIELD',
        mode === 'lockup' ? 277 : 240,
        mode === 'lockup' ? 139 : 192,
        38,
        cream,
        'center',
        900,
        style,
      );
      c.restore();
    }
    return;
  }
  if (mode === 'comment') {
    box(c, 69, 56 - k * 10, 342, 67, 12, cream);
    dot(c, 99, 78 - k * 10, 12, '#618775');
    text(c, '@viewermakes', 120, 73 - k * 10, 12, '#4a6457');
    text(c, 'Does it actually fit?', 120, 95 - k * 10, 19, ink);
    c.save();
    c.globalAlpha = phase(t, 0.4, 0.67);
    text(c, 'Watch it click in.', 240, 187, 34, mint, 'center', 700, style);
    c.restore();
    return;
  }
  const rows =
    mode === 'break'
      ? ['MADE FOR', 'THE LONG RUN']
      : mode === 'hierarchy'
        ? ['THE FIELD KIT', 'Built for a slower pace.']
        : mode === 'weight'
          ? ['MAKE IT', 'COUNT.']
          : mode === 'dwell'
            ? ['READ IT FIRST.', 'Then let it leave.']
            : mode === 'lines'
              ? ['MAKE THE', 'GOOD STUFF.']
              : ['MAKE', 'IT MOVE.'];
  for (let i = 0; i < 2; i++) {
    const b = phase(t, 0.08 + i * 0.16, 0.36 + i * 0.16);
    c.save();
    c.globalAlpha = mode === 'dwell' ? phase(t, 0.06, 0.15) * (1 - phase(t, 0.83, 0.97)) : b;
    const y = 110 + 57 * i + (mode === 'kinetic' ? Math.sin(5 * b) * 15 : 0) + (1 - b) * 32;
    text(
      c,
      rows[i],
      240,
      y,
      i === 1 && mode === 'hierarchy' ? 23 : 46,
      i === 0 ? cream : mint,
      'center',
      mode === 'weight' && i === 1 ? (k > 0.6 ? 900 : 300) : 700,
      style,
    );
    c.restore();
  }
  if (mode === 'dwell') progress(c, clamp((t - 0.15) / 0.68), 229, ['READABLE HOLD']);
}
