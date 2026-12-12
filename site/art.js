export const W = 480,
  H = 270;
export const mint = '#cffa83',
  cream = '#fff3da',
  orange = '#efad86',
  ink = '#1b2d26';
export const clamp = (n, l = 0, h = 1) => Math.max(l, Math.min(h, n));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (n) => {
  n = clamp(n);
  return n * n * (3 - 2 * n);
};
export const phase = (t, a, b) => ease((t - a) / (b - a));
export const pulse = (t, center, width) => Math.max(0, 1 - Math.abs(t - center) / width);
export function text(
  c,
  s,
  x,
  y,
  size = 17,
  color = cream,
  align = 'left',
  weight = 700,
  font = 'Arial',
) {
  c.font = weight + ' ' + size + 'px ' + font;
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
export function box(c, x, y, w, h, r = 12, fill = cream, stroke) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 1.4;
    c.stroke();
  }
}
export function dot(c, x, y, r, fill = cream) {
  c.beginPath();
  c.ellipse(x, y, r, r, 0, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}
export function ellipse(c, x, y, rx, ry, fill) {
  c.beginPath();
  c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}
export function path(c, points, color, width = 2, close = false, fill) {
  c.beginPath();
  c.moveTo(...points[0]);
  points.slice(1).forEach((p) => c.lineTo(...p));
  if (close) c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (color) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.stroke();
  }
}
export function arrow(c, x, y, angle = 0, size = 14, color = mint) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  path(
    c,
    [
      [-size * 0.65, -size * 0.55],
      [size * 0.65, 0],
      [-size * 0.65, size * 0.55],
      [-size * 0.25, 0],
    ],
    null,
    0,
    true,
    color,
  );
  c.restore();
}
export function pill(c, s, x, y, color = mint, background = '#152720') {
  c.font = '700 10px Arial';
  const width = c.measureText(s).width + 18;
  box(c, x, y, width, 22, 6, background);
  text(c, s, x + 9, y + 11, 10, color);
}
export function gradient(c, x, y, x2, y2, stops) {
  const g = c.createLinearGradient(x, y, x2, y2);
  stops.forEach(([a, b]) => g.addColorStop(a, b));
  return g;
}
export function backdrop(c, col = '#22392f', bright = '#395347', grid = false) {
  c.fillStyle = gradient(c, 0, 270, 480, 0, [
    [0, col],
    [1, bright],
  ]);
  c.fillRect(0, 0, W, H);
  if (grid) {
    c.fillStyle = '#f5ffdc24';
    for (let x = 16; x < W; x += 16) for (let y = 14; y < H; y += 16) c.fillRect(x, y, 1, 1);
  }
}
export function clip(c, x, y, w, h, r = 12) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.clip();
}
export function shadow(c, x, y, s = 1, alpha = 0.32) {
  c.save();
  c.globalAlpha = alpha;
  c.filter = 'blur(' + Math.round(5 * s) + 'px)';
  ellipse(c, x, y, 67 * s, 12 * s, '#040f0a');
  c.restore();
}
export function bottle(c, x, y, s = 1, opts = {}) {
  const {
    color = '#d5e688',
    cap = ink,
    label = 'FIELD',
    split = 0,
    rotate = 0,
    open = 0,
    xray = 0,
    rim = 0,
    shine = 0.6,
    ghost = false,
  } = opts;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const factor = 1 - 0.25 * Math.abs(Math.sin(rotate));
  c.scale(factor, 1);
  if (ghost) c.globalAlpha = 0.28;
  if (split > 0) {
    c.save();
    c.setLineDash([3, 4]);
    path(
      c,
      [
        [0, -150],
        [0, 68],
      ],
      '#dbeec26a',
      1,
    );
    c.restore();
  }
  const body = gradient(c, -52, 0, 52, 0, [
    [0, '#19382d'],
    [0.18, color],
    [0.43, color],
    [0.62, '#edf3af'],
    [0.95, '#637b4c'],
    [1, '#263a2d'],
  ]);
  c.save();
  if (xray) c.globalAlpha = 1 - 0.65 * xray;
  box(c, -47, -36, 94, 124, 23, body, '#e0f3a092');
  if (shine > 0) {
    c.save();
    clip(c, -47, -36, 94, 124, 23);
    c.globalAlpha = 0.3 * shine;
    c.fillStyle = gradient(c, -48, 0, 18, 0, [
      [0, '#ffffff00'],
      [0.38, '#fffce1'],
      [0.84, '#ffffff00'],
    ]);
    c.fillRect(-47, -42, 77, 140);
    c.restore();
  }
  c.restore();
  if (xray || split > 0) {
    c.save();
    c.globalAlpha = clamp(xray + split);
    c.translate(0, -4 - 38 * split);
    box(c, -14, -38, 28, 83, 8, '#c7ede0', '#e5ffe7');
    box(c, -6, 19, 12, 36, 4, '#618477');
    path(
      c,
      [
        [-9, -15],
        [8, -15],
        [8, -5],
        [-9, -5],
        [-9, 7],
        [8, 7],
      ],
      '#5e927b',
      2,
    );
    c.restore();
  }
  const capY = -62 - 60 * split - 36 * open;
  box(
    c,
    -34,
    capY,
    68,
    34,
    7,
    gradient(c, -38, 0, 36, 0, [
      [0, '#0f2119'],
      [0.52, cap],
      [1, '#10261b'],
    ]),
    '#b0c19b6a',
  );
  for (let i = -26; i < 30; i += 5)
    path(
      c,
      [
        [i, capY + 3],
        [i, capY + 17],
      ],
      '#a6c09d34',
      1,
    );
  if (label && !xray) {
    const lx = -35 + 38 * split + 15 * Math.sin(rotate);
    box(c, lx, 10 + 12 * split, 70, 44, 3, '#f1efd2');
    text(c, label, lx + 35, 30 + 12 * split, 12, '#244232', 'center', 900);
    path(
      c,
      [
        [lx + 15, 41 + 12 * split],
        [lx + 55, 41 + 12 * split],
      ],
      '#7c9366',
      1,
    );
  }
  if (rim > 0) {
    c.globalAlpha = rim;
    path(
      c,
      [
        [42, -20],
        [47, -9],
        [47, 68],
        [37, 82],
      ],
      '#dcfb8e',
      3,
    );
  }
  c.restore();
}
export function panel(c, x, y, w, h, title = 'Dashboard', color = '#f3eedc') {
  box(c, x, y, w, h, 12, color);
  box(c, x, y, w, 27, [12, 12, 0, 0], '#243a30');
  dot(c, x + 13, y + 14, 3, mint);
  dot(c, x + 24, y + 14, 3, '#8aa486');
  dot(c, x + 35, y + 14, 3, '#a4b898');
  text(c, title, x + w / 2, y + 14, 11, '#e9f1d9', 'center');
  return { x: x + 14, y: y + 39, w: w - 28, h: h - 49 };
}
export function browser(c, x = 94, y = 47, w = 292, h = 170, state = 0, title = 'Workspace') {
  const p = panel(c, x, y, w, h, title);
  box(c, p.x, p.y, 51, p.h, 5, '#d9e2c9');
  [0, 1, 2, 3].forEach((i) => box(c, p.x + 8, p.y + 10 + 15 * i, 28 + (i % 2) * 4, 4, 2, '#76917e'));
  text(
    c,
    state === 2 ? 'Export ready' : state === 1 ? 'Working…' : 'Your report',
    p.x + 64,
    p.y + 13,
    16,
    ink,
  );
  path(
    c,
    [
      [p.x + 68, p.y + 69],
      [p.x + 88, p.y + 59],
      [p.x + 115, p.y + 66],
      [p.x + 144, p.y + 38],
      [p.x + 169, p.y + 44],
    ],
    '#6e9069',
    3,
  );
  box(c, x + w - 90, y + h - 36, 69, 23, 5, state === 2 ? '#669b61' : '#27543e');
  text(
    c,
    state === 2 ? '✓ Done' : state === 1 ? 'Wait…' : 'Export',
    x + w - 55,
    y + h - 24,
    11,
    '#fff',
    'center',
  );
}
export function pointer(c, x, y, s = 1, color = '#172820') {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  path(
    c,
    [
      [0, 0],
      [3, 24],
      [8, 17],
      [14, 22],
      [17, 20],
      [11, 14],
      [22, 13],
    ],
    cream,
    1.3,
    true,
    color,
  );
  c.restore();
}
export function figure(c, x, y, s = 1, pose = 0, fill = '#efb790') {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  dot(c, 0, -44, 14, fill);
  path(
    c,
    [
      [0, -25],
      [0, 10],
    ],
    fill,
    15,
  );
  path(
    c,
    [
      [0, -16],
      [-25, 1 - 10 * Math.sin(pose)],
      [-30, 15 - 11 * Math.sin(pose)],
    ],
    fill,
    7,
  );
  path(
    c,
    [
      [0, -16],
      [24, -7 - 22 * Math.sin(pose)],
      [31, -10 - 25 * Math.sin(pose)],
    ],
    fill,
    7,
  );
  path(
    c,
    [
      [0, 7],
      [-14 - 15 * Math.sin(pose), 42],
      [-4 - 15 * Math.sin(pose), 42],
    ],
    fill,
    8,
  );
  path(
    c,
    [
      [0, 7],
      [18 + 16 * Math.sin(pose), 42],
      [28 + 16 * Math.sin(pose), 42],
    ],
    fill,
    8,
  );
  c.restore();
}
export function progress(c, t, y = 242, labels = []) {
  const x = 42,
    w = 396;
  path(
    c,
    [
      [x, y],
      [x + w, y],
    ],
    '#eff7db40',
    2,
  );
  path(
    c,
    [
      [x, y],
      [x + w * t, y],
    ],
    mint,
    2,
  );
  dot(c, x + w * t, y, 4, mint);
  labels.forEach((s, i) =>
    text(c, s, x + (w * (i + 0.5)) / labels.length, y + 14, 10, '#eeeecf', 'center'),
  );
}
export function compare(c, labelA = 'Before', labelB = 'After') {
  pill(c, labelA, 24, 19);
  pill(c, labelB, 264, 19);
  path(
    c,
    [
      [240, 24],
      [240, 243],
    ],
    '#e3e2c947',
    1,
  );
}
