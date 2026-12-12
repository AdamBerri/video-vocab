import { phase, clamp, ellipse, box, path, dot, gradient } from './art.js';

const TAU = Math.PI * 2;
const photo = {},
  cache = new Map();
export const artworkReady = Promise.all(
  ['bottle', 'fern'].map(async (key) => {
    const im = new Image();
    im.src = '/studio/' + key + '.webp';
    await im.decode();
    photo[key] = im;
  }),
);

function surface(w = 960, h = 540) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.scale(w / 480, w / 480);
  return ctx;
}
function ramp(c, x, y, r, ...colors) {
  const gradient = c.createRadialGradient(x, y, 0, x, y, r);
  colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
  return gradient;
}
function wall(c, far, cool) {
  c.fillStyle = gradient(
    c,
    0,
    0,
    480,
    200,
    cool
      ? [
          [0, '#4b7182'],
          [0.65, '#cbe0e3'],
          [1, '#648094'],
        ]
      : [
          [0, '#b98258'],
          [0.62, '#f2d096'],
          [1, '#a16545'],
        ],
  );
  c.fillRect(0, 0, 540, 270);
  c.fillStyle = ramp(c, 338 - far, 80, 190, '#fff4caee', '#fff4ca62', '#fee4bd00');
  c.fillRect(0, 0, 540, 270);
  // The projected pool of light sits on the most distant plane.
  dot(c, 366 - far, 99, 74, cool ? '#fbffff59' : '#fff8d875');
  c.fillStyle = gradient(
    c,
    0,
    186,
    0,
    270,
    cool
      ? [
          [0, '#627d8a'],
          [1, '#b8c7c4'],
        ]
      : [
          [0, '#a46a44'],
          [1, '#e5b886'],
        ],
  );
  c.fillRect(0, 189, 540, 81);
  c.fillStyle = ramp(c, 320 - far, 197, 144, '#fff3cf70', '#fff1bf00');
  c.fillRect(0, 189, 540, 81);
  c.fillStyle = gradient(c, 0, 0, 420, 0, [
    [0, '#311b1566'],
    [0.45, '#281d1c00'],
    [0.82, '#28171a00'],
    [1, '#210e1426'],
  ]);
  c.fillRect(0, 0, 540, 270);
}
function bottle(c, x) {
  c.save();
  c.translate(x, 229);
  c.scale(1, 0.26);
  ellipse(c, 15, 0, 96, 97, ramp(c, 15, 0, 96, '#31160cd6', '#361e1660', '#29160c00'));
  ellipse(c, 0, 0, 51, 52, ramp(c, 0, 0, 51, '#1b130ad9', '#2c170daf', '#30160e00'));
  c.restore();
  c.drawImage(photo.bottle, x - 72, 25, 144, 216);
}
function setup(
  c,
  { x = 266, far = 0, near = 0, plant = true, cool = false, lines = false, frame = false } = {},
) {
  wall(c, far, cool);
  if (lines)
    for (const a of [0, 80, 400, 480])
      path(
        c,
        [
          [a, 270],
          [x + (a - 240) * 0.11, 212],
        ],
        '#4b291790',
        1.6,
      );
  bottle(c, x);
  if (plant) c.drawImage(photo.fern, -24 - near, 73, 192, 288);
  if (frame) {
    c.beginPath();
    c.rect(0, 0, 480, 270);
    c.moveTo(x - 124, 270);
    c.arc(x, 136, 124, Math.PI, TAU);
    c.lineTo(x + 124, 270);
    c.fillStyle = '#2a1e1b';
    c.fill('evenodd');
  }
}
function graded(mode) {
  if (cache.has(mode)) return cache.get(mode);
  const c = surface();
  setup(c, mode === 'second' ? { cool: true, x: 190, plant: false } : {});
  if (mode === 'bloom') {
    c.save();
    c.globalCompositeOperation = 'screen';
    c.filter = 'contrast(2.4) brightness(1.3) blur(24px)';
    c.globalAlpha = 0.74;
    c.drawImage(c.canvas, 0, 0, 480, 270);
    c.restore();
  } else if (mode === 'vignette') {
    c.fillStyle = ramp(c, 266, 135, 251, '#190c0400', '#190c0404', '#190c04b0', '#120901fa');
    c.fillRect(0, 0, 480, 270);
  } else if (mode !== 'base' && mode !== 'second') {
    const { width: w, height: h } = c.canvas,
      image = c.getImageData(0, 0, w, h),
      data = image.data;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i],
        g = data[i + 1],
        b = data[i + 2],
        lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const f = lum / 255,
        sat = (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
      let R = r,
        G = g,
        B = b;
      switch (mode) {
        case 'mono':
          R = G = B = lum;
          break;
        case 'split':
          R = lum * 1.22 - 40 * (1 - f);
          G = lum + 18 * (1 - f);
          B = lum * 0.72 + 46 * (1 - f);
          break;
        case 'sat':
        case 'vib': {
          const amount = mode === 'sat' ? 2.2 : 1 + 1.3 * (1 - sat) ** 3;
          R = lum + (r - lum) * amount;
          G = lum + (g - lum) * amount;
          B = lum + (b - lum) * amount;
          break;
        }
        case 'lift':
          R += 66 * (1 - f);
          G += 66 * (1 - f);
          B += 66 * (1 - f);
          break;
        case 'gain':
          R *= 1.24;
          G *= 1.24;
          B *= 1.24;
          break;
        case 'black':
        case 'white': {
          const a = mode === 'black' ? -86 : 0;
          const s = mode === 'black' ? clamp((135 - lum) / 70) : clamp((lum - 110) / 75);
          R = r + (r * 0.5 + a) * s;
          G = g + (g * 0.5 + a) * s;
          B = b + (b * 0.5 + a) * s;
          break;
        }
        case 'warm':
          R *= 1.14;
          G *= 0.95;
          B *= 0.63;
          break;
        case 'cool':
          R *= 0.73;
          G *= 0.97;
          B *= 1.38;
          break;
        case 'bleach':
          R = (lum * 0.68 + r * 0.32) * 1.36 - 54;
          G = (lum * 0.68 + g * 0.32) * 1.36 - 54;
          B = (lum * 0.68 + b * 0.32) * 1.36 - 54;
          break;
        case 'cross':
          R = r * 1.38 - 82;
          G = g * 1.15 + 18;
          B = b * 0.78 + 13;
          break;
        case 'high':
          R = 115 + r * 0.66;
          G = 111 + g * 0.69;
          B = 115 + b * 0.75;
          break;
        case 'low': {
          const x = ((i / 4) % w) / w,
            k = 0.075 + 0.82 * Math.exp(-(((x - 0.49) / 0.099) ** 2));
          R *= k;
          G *= k;
          B *= k;
          break;
        }
      }
      data[i] = R;
      data[i + 1] = G;
      data[i + 2] = B;
    }
    c.putImageData(image, 0, 0);
  }
  cache.set(mode, c.canvas);
  if (cache.size > 10) cache.delete(cache.keys().next().value);
  return c.canvas;
}
const grades = new Set(
  'split mono sat vib lift gain black white warm cool vignette bloom bleach cross high low'.split(' '),
);
const motion = new Set('easein easeout bounce elastic rotate orbit damp sine blur strobe'.split(' '));
function bounce(p) {
  if (p < 1 / 2.75) return 7.5625 * p * p;
  if (p < 2 / 2.75) return 7.5625 * (p - 1.5 / 2.75) ** 2 + 0.75;
  if (p < 2.5 / 2.75) return 7.5625 * (p - 2.25 / 2.75) ** 2 + 0.9375;
  return 7.5625 * (p - 2.625 / 2.75) ** 2 + 0.984375;
}
function kinetic(c, m, t) {
  c.fillStyle = gradient(c, 0, 0, 480, 270, [
    [0, '#0b193b'],
    [1, '#263679'],
  ]);
  c.fillRect(0, 0, 480, 270);
  for (let y = 15; y < 270; y += 20) for (let x = 0; x <= 480; x += 20) dot(c, x, y, 0.8, '#bcd7ff42');
  const p = clamp((t - 0.09) / 0.79),
    gold = '#ff8956',
    ice = '#dcefff';
  const ball = (x, y, a = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    dot(c, 0, 0, 22, ramp(c, -7, -9, 33, '#ffdaa4', gold, '#dc4529'));
    dot(c, 0, -12, 3.5, '#57241a');
    c.restore();
  };
  if (m === 'rotate' || m === 'orbit') {
    c.strokeStyle = '#bdcaff85';
    c.lineWidth = 1;
    c.beginPath();
    c.arc(240, 135, 88, 0, TAU);
    c.stroke();
    dot(c, 240, 135, 9, ice);
    const a = m === 'orbit' ? TAU * p : 0;
    ball(240 + 88 * Math.cos(a), 135 + 88 * Math.sin(a), m === 'rotate' ? TAU * p : 0);
    return;
  }
  if (m === 'bounce') {
    path(
      c,
      [
        [60, 223],
        [420, 223],
      ],
      ice,
      1.5,
    );
    ball(240, 43 + 158 * bounce(p));
    return;
  }
  path(
    c,
    [
      [55, 135],
      [425, 135],
    ],
    '#b5dbff7f',
    1.5,
  );
  for (let i = 0; i <= 10; i++)
    path(
      c,
      [
        [70 + 34 * i, 128],
        [70 + 34 * i, 142],
      ],
      '#bdd3ffb3',
      1,
    );
  if (m === 'sine' || m === 'damp') {
    path(
      c,
      [
        [240, 70],
        [240, 200],
      ],
      ice,
      1,
    );
    ball(240 - 155 * Math.cos(TAU * 3 * p) * (m === 'damp' ? Math.exp(-4 * p) : 1), 135);
    return;
  }
  if (m === 'elastic') {
    path(
      c,
      [
        [320, 70],
        [320, 200],
      ],
      ice,
      1,
    );
    ball(320 - 250 * Math.pow(2, -9 * p) * Math.cos(TAU * 3 * p), 135);
    return;
  }
  if (m === 'strobe') {
    for (let i = 0; i < 6 && i <= p * 6; i++) ball(70 + i * 68, 135);
    return;
  }
  if (m === 'blur') {
    for (let i = 0; i <= 36; i++) {
      c.globalAlpha = 0.09;
      ball(70 + 340 * clamp(p - i * 0.015), 135);
    }
    c.globalAlpha = 1;
    return;
  }
  ball(70 + 340 * (m === 'easein' ? p ** 3 : 1 - (1 - p) ** 3), 135);
}
export function studio(c, m, t) {
  if (!photo.fern || !photo.bottle) return;
  const a = phase(t, 0.07, 0.7),
    p = phase(t, 0.25, 0.77),
    travel = (1 - Math.cos(t * TAU)) / 2;
  const draw = (id = 'base', x = 0) => c.drawImage(graded(id), x, 0, 480, 270);
  if (motion.has(m)) return kinetic(c, m, t);
  if (m === 'flat' || m === 'parallax') {
    const flat = m === 'flat';
    if (flat) {
      c.save();
      c.translate(-52 * travel, 0);
      setup(c, { x: 295, near: -24 });
      c.restore();
      return;
    }
    return setup(c, { x: 295 - 52 * travel, near: 104 * travel - 24, far: 15 * travel });
  }
  if (grades.has(m)) {
    draw();
    c.globalAlpha = phase(t, 0.04, 0.47) * (1 - phase(t, 0.8, 1));
    draw(m);
    c.globalAlpha = 1;
    return;
  }
  if (m === 'center' || m === 'third') {
    setup(c, { x: 205 + (m === 'third' ? 115 : 35) * a, plant: false });
    c.save();
    c.setLineDash([4, 3]);
    const f = m === 'third' ? [1 / 3, 2 / 3] : [0.5];
    for (const n of f) {
      path(
        c,
        [
          [480 * n, 0],
          [480 * n, 270],
        ],
        '#fff',
        1.2,
      );
      path(
        c,
        [
          [0, 270 * n],
          [480, 270 * n],
        ],
        '#fff',
        1.2,
      );
    }
    c.restore();
    return;
  }
  if (m === 'space' || m === 'frame' || m === 'lines') {
    return setup(c, {
      x: m === 'space' ? 265 + 84 * a : 240,
      plant: false,
      lines: m === 'lines',
      frame: m === 'frame',
      far: 45 * a,
    });
  }
  if (m === 'fill' || m === 'zoom' || m === 'spin') {
    draw();
    const n = m === 'fill' ? 1 : 15;
    for (let i = 1; i <= n; i++) {
      c.save();
      c.translate(266, 157);
      const k = m === 'fill' ? 1 + a * 2.25 : m === 'zoom' ? 1 + (0.5 * travel * i) / n : 1;
      c.scale(k, k);
      if (m === 'spin') c.rotate((0.52 * travel * i) / n);
      c.translate(-266, -157);
      c.globalAlpha = 1 / i;
      draw();
      c.restore();
    }
    return;
  }
  if (m === 'letter' || m === 'pillar') {
    draw();
    const x = m === 'pillar' ? 60 * a : 0,
      y = m === 'letter' ? 34 * a : 0;
    for (const [l, u, w, h] of [
      [0, 0, 480, y],
      [0, 270 - y, 480, y],
      [0, 0, x, 270],
      [480 - x, 0, x, 270],
    ]) {
      c.fillStyle = '#08090b';
      c.fillRect(l, u, w, h);
    }
    return;
  }
  if (m === 'dipblack' || m === 'dipwhite') {
    c.fillStyle = m === 'dipblack' ? '#090909' : '#fff';
    c.fillRect(0, 0, 480, 270);
    c.globalAlpha = Math.abs(1 - 2 * p);
    draw(p < 0.5 ? 'base' : 'second');
    c.globalAlpha = 1;
    return;
  }
  if (m === 'push') {
    draw('base', 480 * p);
    draw('second', 480 * (p - 1));
    return;
  }
  const single = ['in', 'out', 'clip', 'mask'].includes(m);
  if (single) {
    c.fillStyle = '#10172b';
    c.fillRect(0, 0, 480, 270);
  } else draw();
  c.save();
  c.beginPath();
  if (m === 'in' || m === 'out') c.arc(266, 145, 320 * (m === 'in' ? p : 1 - p), 0, TAU);
  if (m === 'wipe') c.rect(0, 0, 480 * p, 270);
  if (m === 'doors') c.rect(240 - 240 * p, 0, 480 * p, 270);
  if (m === 'clock') {
    c.moveTo(240, 135);
    c.arc(240, 135, 300, -Math.PI / 2, TAU * p - Math.PI / 2);
    c.closePath();
  }
  if (m === 'blinds') for (let y = 0; y < 8; y++) c.rect(0, y * 33.75, 480, 33.75 * p);
  if (m === 'checker')
    for (let i = 0; i < 32; i++) {
      const x = i % 8,
        y = Math.floor(i / 8);
      c.rect(x * 60, y * 67.5, 60, 67.5 * clamp(2 * p - ((x + y) % 2)));
    }
  if (m === 'clip') c.arc(90 + 280 * a, 136, 99, 0, TAU);
  if (m === 'mask') {
    const x = 80 + 295 * a;
    draw();
    c.fillStyle = gradient(c, x - 133, 0, x + 133, 0, [
      [0, '#10172b'],
      [0.36, '#10172b00'],
      [0.64, '#10172b00'],
      [1, '#10172b'],
    ]);
    c.fillRect(0, 0, 480, 270);
  } else {
    c.clip();
    draw(single ? 'base' : 'second');
  }
  c.restore();
}
