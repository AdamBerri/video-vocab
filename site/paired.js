import {
  W,
  H,
  clamp,
  mix,
  phase,
  pulse,
  text,
  box,
  dot,
  ellipse,
  path,
  arrow,
  gradient,
  clip,
} from './art.js';

const ink = '#17353a',
  teal = '#14706a',
  cream = '#f8eacb',
  sand = '#eacfac',
  coral = '#db8c68',
  clay = '#bb8c76',
  brown = '#815548';
function fill(c, color) {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
}
function packageArt(c, x, y, { color = coral, scale = 1, width = 1, label = 'FIELD' } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(scale * width, scale);
  box(c, -48, -47, 96, 112, 20, color, ink);
  box(c, -39, -69, 78, 34, 7, ink);
  box(c, -34, -12, 68, 52, 3, cream);
  text(c, label, 0, 14, 15, ink, 'center', 800);
  c.restore();
}
function bench(c, t, { offset = 0, layered = false, color = coral, swap = false } = {}) {
  fill(c, swap ? '#c3d9c9' : sand);
  c.fillStyle = swap ? '#739b8c' : clay;
  c.fillRect(0, 194, W, 76);
  const far = layered ? offset * 0.26 : offset,
    near = layered ? offset * 2.1 : offset;
  dot(c, 328 - far, 129, 54, cream);
  ellipse(c, 266 - offset, 219, 76, 12, swap ? '#45675d' : brown);
  packageArt(c, 266 - offset, 151, { color });
  const x = 112 - near;
  path(
    c,
    [
      [x - 56, 255],
      [x + 63, 135],
    ],
    teal,
    7,
  );
  for (let i = 0; i < 5; i++) {
    c.save();
    c.translate(x - 35 + i * 19, 231 - i * 17);
    c.rotate(-0.11 + (i % 2) * 0.26);
    ellipse(c, 0, 0, 44 - i * 3, 10, teal);
    c.restore();
  }
}
function differentScene(c, second, t, shift = 0) {
  c.save();
  c.translate(shift, 0);
  bench(c, t, { color: second ? '#e8b65f' : coral, swap: second });
  c.restore();
}
function shapeMark(c, x, y, kind, t) {
  if (kind === 'tag') {
    path(
      c,
      [
        [x - 58, y - 24],
        [x + 36, y - 24],
        [x + 62, y],
        [x + 36, y + 24],
        [x - 58, y + 24],
      ],
      null,
      0,
      true,
      coral,
    );
    dot(c, x + 39, y, 5, cream);
  } else if (kind === 'ball') {
    dot(c, x, y, 22, teal);
  } else {
    box(c, x - 26, y - 20, 52, 40, 8, teal);
    text(c, 'FIELD', x, y, 10, cream, 'center', 800);
  }
}
function decorate(c) {
  fill(c, '#f4e9d7');
  path(
    c,
    [
      [43, 195],
      [437, 195],
    ],
    '#c7ad95',
    2,
  );
}
function smallCard(c, x, y, label = 'FIELD', color = coral, w = 132, h = 65) {
  box(c, x - w / 2, y - h / 2, w, h, 12, color, ink);
  text(c, label, x, y, 18, ink, 'center', 800);
}
function trace(c, pts, color = teal, width = 2) {
  c.save();
  c.setLineDash([5, 7]);
  path(c, pts, color, width);
  c.restore();
}
function stamp(c, t, impact) {
  fill(c, impact && t > 0.487 && t < 0.505 ? '#f5c473' : '#eee1c8');
  box(c, 94, 145, 290, 79, 8, '#faf1da');
  const y = mix(60, 145, phase(t, 0.1, 0.49)) - 35 * phase(t, 0.54, 0.72);
  box(c, 178, y - 14, 124, 39, 8, ink);
  box(c, 208, y - 36, 64, 32, 9, teal);
  if (t > 0.492) {
    c.save();
    c.translate(240, 185);
    c.rotate(-0.04);
    box(c, -45, -15, 90, 30, 6, null, brown);
    text(c, 'APPROVED', 0, 0, 12, brown, 'center', 800);
    c.restore();
  }
  if (impact && t > 0.481 && t < 0.54) {
    path(
      c,
      [
        [158, 149],
        [137, 142],
      ],
      brown,
      4,
    );
    path(
      c,
      [
        [321, 149],
        [345, 143],
      ],
      brown,
      4,
    );
  }
}
function compareMask(c, t, outside) {
  fill(c, '#f2e3cd');
  const x = 105 + 270 * phase(t, 0.1, 0.85),
    pos = 135,
    r = 62;
  c.save();
  c.beginPath();
  if (outside) c.rect(0, 0, W, H);
  c.arc(x, pos, r, 0, Math.PI * 2);
  c.clip('evenodd');
  fill(c, teal);
  for (let i = -8; i < 22; i++) {
    const xx = i * 40 - 60 * t;
    path(
      c,
      [
        [xx + 75, 0],
        [xx, 270],
      ],
      i % 3 === 0 ? '#efb174' : '#bad6b9',
      14,
    );
  }
  c.restore();
  c.beginPath();
  c.arc(x, pos, r, 0, Math.PI * 2);
  c.strokeStyle = ink;
  c.lineWidth = 2;
  c.stroke();
}
function lightFinish(c, t, rough) {
  fill(c, '#e6dfcb');
  box(c, 173, 90, 134, 122, 25, coral, ink);
  box(c, 185, 69, 110, 32, 8, ink);
  c.save();
  clip(c, 174, 91, 132, 120, 24);
  const x = 176 + 131 * phase(t, 0.11, 0.83),
    width = rough ? 58 : 18;
  c.fillStyle = gradient(c, x - width, 0, x + width, 0, [
    [0, '#fff1cc00'],
    [0.42, rough ? '#fff0bc50' : '#fff9de'],
    [0.55, rough ? '#fff0bc70' : '#fff9de'],
    [1, '#fff1cc00'],
  ]);
  c.fillRect(x - width, 90, width * 2, 122);
  c.restore();
  ellipse(c, 240, 222, 67, 8, '#a98d75');
}

const cameraModes = new Set([
  'focus-rack',
  'focus-deep',
  'focus-shallow',
  'focus-split',
  'dolly-zoom',
  'optical-zoom',
  'eye-level',
  'low-angle',
  'high-angle',
  'overhead',
  'dutch',
  'pov',
  'shoulder',
  'extreme',
  'wide',
  'insert',
  'reaction',
  'pedestal',
  'tilt',
  'truck',
]);
function camera(c, mode, t) {
  const k = phase(t, 0.12, 0.8);
  if (mode.startsWith('focus-')) {
    fill(c, sand);
    box(c, 58, 157, 366, 77, 5, clay);
    const a = mode === 'focus-rack' ? k : 0;
    const movement = mode === 'focus-rack' ? 0 : Math.sin(t * Math.PI * 2) * 10;
    const backBlur = mode === 'focus-rack' ? (1 - a) * 8 : mode === 'focus-shallow' ? 8 : 0;
    c.save();
    c.filter = backBlur ? 'blur(' + backBlur + 'px)' : 'none';
    box(c, 111 + movement * 0.35, 91, 96, 88, 8, '#8ba994', ink);
    text(c, 'BOX', 159 + movement * 0.35, 130, 19, cream, 'center', 800);
    c.restore();
    if (mode === 'focus-split') {
      c.save();
      c.filter = 'blur(7px)';
      box(c, 220, 94, 76, 75, 4, '#b3986e');
      c.restore();
    }
    c.save();
    c.filter = a ? 'blur(' + a * 8 + 'px)' : 'none';
    packageArt(c, 322 + movement, 155, { scale: 1.08 });
    c.restore();
    return;
  }
  if (mode === 'truck') {
    bench(c, t, { offset: 76 * k, layered: true });
    return;
  }
  if (mode === 'overhead') {
    fill(c, '#d8bf9a');
    box(c, 64, 45, 352, 182, 9, '#b98167');
    c.save();
    c.translate(178 + 23 * k, 134);
    c.rotate(-0.55 + 0.35 * k);
    packageArt(c, 0, 0, { scale: 0.92 });
    c.restore();
    box(c, 288, 85, 80, 93, 7, cream, ink);
    dot(c, 325, 126, 17, teal);
    return;
  }
  if (mode === 'insert' || mode === 'reaction') {
    if (t < 0.31 || t > 0.78) {
      bench(c, t, { offset: 0 });
      return;
    }
    fill(c, mode === 'insert' ? '#dfccb0' : '#b8d4c1');
    if (mode === 'insert') {
      box(c, 130, 136, 220, 192, 30, coral, ink);
      const y = 110 - 53 * phase(t, 0.32, 0.65);
      box(c, 146, y, 188, 54, 12, ink);
      for (let i = 0; i < 14; i++)
        path(
          c,
          [
            [157 + i * 12, 137],
            [157 + i * 12, 152],
          ],
          '#b97757',
          1,
        );
    } else {
      ellipse(c, 240, 135, 86, 100, coral);
      dot(c, 212, 113, 7, ink);
      dot(c, 270, 113, 7, ink);
      const smile = phase(t, 0.33, 0.68);
      path(
        c,
        [
          [218, 155],
          [235, 155 + 15 * smile],
          [251, 154 + 16 * smile],
          [265, 153],
        ],
        ink,
        5,
      );
    }
    return;
  }
  if (mode === 'low-angle' || mode === 'high-angle') {
    fill(c, sand);
    const h = mode === 'low-angle' ? 215 : 139;
    c.fillStyle = clay;
    c.fillRect(0, h, W, H - h);
    path(
      c,
      [
        [35, 266],
        [224, h],
        [445, 266],
      ],
      '#dcb298',
      2,
    );
    packageArt(c, 240, mode === 'low-angle' ? 132 : 144, {
      scale: mode === 'low-angle' ? 1.33 : 0.98,
      width: 1 + 0.07 * k,
    });
    if (mode === 'low-angle') ellipse(c, 240, 217, 60, 9, '#a66f58');
    else {
      ellipse(c, 240, 78, 39, 12, ink);
      ellipse(c, 240, 75, 31, 6, '#36615b');
    }
    return;
  }
  if (mode === 'dolly-zoom') {
    bench(c, t, { offset: 0 });
    fill(c, sand);
    c.save();
    c.translate(240, 135);
    c.scale(1 + 0.9 * k, 1 + 0.9 * k);
    c.translate(-240, -135);
    c.fillStyle = clay;
    c.fillRect(-W, 193, W * 3, W);
    dot(c, 338, 114, 48, cream);
    box(c, 61, 80, 109, 113, 9, '#b7b994');
    c.restore();
    ellipse(c, 245, 213, 66, 10, brown);
    packageArt(c, 245, 147);
    return;
  }
  if (mode === 'pov' || mode === 'shoulder') {
    bench(c, t, { offset: 14 * k });
    if (mode === 'pov') {
      path(
        c,
        [
          [136, 293],
          [193 + 37 * k, 221],
          [216 + 24 * k, 172],
        ],
        '#d19674',
        36,
      );
      path(
        c,
        [
          [359, 292],
          [324 - 24 * k, 224],
          [316 - 18 * k, 174],
        ],
        '#d19674',
        36,
      );
    } else {
      c.save();
      c.filter = 'blur(4px)';
      ellipse(c, 49, 251, 98, 69, '#354f4b');
      ellipse(c, 37, 156, 46, 55, '#a88568');
      c.restore();
    }
    return;
  }
  fill(c, sand);
  c.save();
  c.translate(240, 135);
  if (mode === 'dutch') c.rotate(0.23 * k);
  if (mode === 'pedestal') c.translate(0, 36 - 67 * k);
  if (mode === 'tilt') {
    c.translate(0, 37 - 67 * k);
    c.transform(1, -0.11 + 0.22 * k, 0, 1, 0, 0);
  }
  const scale =
    mode === 'extreme'
      ? 2.23 + 0.45 * k
      : mode === 'wide'
        ? 0.64
        : mode === 'optical-zoom'
          ? 1 + 0.62 * k
          : 1 + 0.023 * k;
  c.scale(scale, scale);
  c.translate(-240, -135);
  box(c, -120, 166, 718, 108, 0, clay);
  box(c, 59, 66, 111, 103, 7, '#a6bb9b');
  box(c, 321, 114, 81, 51, 9, '#aaddb7');
  const subjectX = mode === 'wide' ? 189 + 93 * k : 240;
  ellipse(c, subjectX, 220, 69, 13, brown);
  packageArt(c, subjectX, 152);
  c.restore();
}

export function paired(c, mode, t) {
  const k = phase(t, 0.14, 0.8),
    u = clamp((t - 0.12) / 0.76);
  if (cameraModes.has(mode)) {
    camera(c, mode, t);
    return;
  }
  if (mode === 'flat' || mode === 'parallax') {
    bench(c, t, { offset: 51 * Math.sin(Math.PI * k), layered: mode === 'parallax' });
    return;
  }
  if (['hard-cut', 'dissolve', 'wipe', 'whip'].includes(mode)) {
    const second = t >= 0.5;
    if (mode === 'dissolve') {
      differentScene(c, false, t);
      c.save();
      c.globalAlpha = phase(t, 0.31, 0.65);
      differentScene(c, true, t);
      c.restore();
      return;
    }
    if (mode === 'whip') {
      const amount = pulse(t, 0.5, 0.19);
      fill(c, second ? '#b0c5af' : '#d6b798');
      c.save();
      c.filter = 'blur(' + Math.floor(amount * 9) + 'px)';
      differentScene(c, second, t, (second ? 1 : -1) * amount * amount * 290);
      c.restore();
      if (amount > 0.73)
        for (let j = 0; j < 6; j++)
          path(
            c,
            [
              [j * 85 - 27, 68 + j * 23],
              [j * 85 + 93, 68 + j * 23],
            ],
            '#f6e6c05e',
            4,
          );
      return;
    }
    differentScene(c, second, t);
    if (mode === 'wipe') {
      const xx = mix(W + 180, -180, phase(t, 0.23, 0.77));
      box(c, xx - 249, -35, 498, 340, 4, ink);
      path(
        c,
        [
          [xx + 199, -35],
          [xx + 199, 290],
        ],
        '#356567',
        15,
      );
    }
    return;
  }
  if (mode === 'match' || mode === 'morph') {
    fill(c, t < 0.5 ? sand : '#c3d9c9');
    if (mode === 'match') {
      dot(c, 240, 134, 84, t < 0.5 ? coral : teal);
      if (t < 0.5) {
        dot(c, 240, 134, 64, '#f0b385');
        box(c, 202, 130, 76, 8, 2, brown);
      } else
        for (let i = 0; i < 5; i++) {
          const a = 0.2 + i * 1.26;
          path(
            c,
            [
              [240, 134],
              [240 + 83 * Math.cos(a), 134 + 83 * Math.sin(a)],
            ],
            cream,
            3,
          );
        }
    } else {
      const points = Array.from({ length: 113 }, (_, i) => {
        const a = (i / 112) * Math.PI * 2;
        const r = mix(80, 68 + 17 * Math.cos(a * 5), k);
        return [240 + r * Math.cos(a), 134 + r * Math.sin(a)];
      });
      path(c, points, ink, 3, true, k > 0.7 ? teal : coral);
    }
    return;
  }
  if (mode === 'stamp' || mode === 'impact') {
    stamp(c, t, mode === 'impact');
    return;
  }
  if (mode === 'mask-in' || mode === 'mask-out') {
    compareMask(c, t, mode === 'mask-out');
    return;
  }
  if (mode === 'gloss' || mode === 'rough') {
    lightFinish(c, t, mode === 'rough');
    return;
  }
  if (mode === 'offset' || mode === 'scale-label') {
    fill(c, '#d9e6cf');
    const w = 165 + 70 * k,
      h = 66 + 45 * k;
    box(c, 240 - w / 2, 132 - h / 2, w, h, 15, cream, ink);
    trace(
      c,
      [
        [158, 96],
        [322, 96],
        [322, 166],
        [158, 166],
        [158, 96],
      ],
      '#759284',
      1,
    );
    text(c, 'FIELD', 240, 134, mode === 'offset' ? 27 : 27 + 15 * k, ink, 'center', 800);
    return;
  }
  if (['letters', 'lines', 'tracking', 'weight'].includes(mode)) {
    fill(c, '#e8e1ee');
    const words = ['MAKE IT', 'MOVE.'];
    words.forEach((s, i) => {
      if (mode === 'letters' || mode === 'tracking') {
        const width = 33 + (mode === 'tracking' ? 12 * k : 0);
        [...s].forEach((letter, j) => {
          const p =
            mode === 'tracking' ? 1 : phase(t, 0.09 + i * 0.14 + j * 0.07, 0.22 + i * 0.14 + j * 0.07);
          c.save();
          c.globalAlpha = p;
          text(
            c,
            letter,
            240 + (j - (s.length - 1) / 2) * width,
            109 + i * 64 + (1 - p) * 39,
            50,
            ink,
            'center',
            800,
          );
          c.restore();
        });
      } else {
        const p = mode === 'lines' ? phase(t, 0.1 + i * 0.3, 0.27 + i * 0.3) : 1;
        c.save();
        c.globalAlpha = p;
        text(
          c,
          s,
          240,
          109 + i * 64 + (1 - p) * 37,
          50,
          ink,
          'center',
          mode === 'weight' && i === 1 ? Math.round(300 + 500 * k) : 800,
        );
        c.restore();
      }
    });
    return;
  }
  if (mode === 'together' || mode === 'stagger') {
    decorate(c);
    for (let i = 0; i < 3; i++) {
      const offset = mode === 'stagger' ? i * 0.13 : 0,
        y = mix(213, 125, phase(t, 0.11 + offset, 0.61 + offset));
      smallCard(c, 119 + i * 121, y, '0' + (i + 1), [coral, '#e6bd72', '#97c3a6'][i], 87, 76);
    }
    return;
  }
  if (mode === 'cycle' || mode === 'ping') {
    decorate(c);
    const route = (x) =>
      mode === 'cycle'
        ? [240 + 144 * Math.cos(2 * Math.PI * x), 129 + 56 * Math.sin(2 * Math.PI * x)]
        : [90 + 300 * x, 129];
    trace(
      c,
      Array.from({ length: 60 }, (_, i) => route(i / 59)),
      '#789076',
    );
    const [x, y] = route(mode === 'cycle' ? t : 1 - Math.abs(2 * t - 1));
    dot(c, x, y, 17, teal);
    return;
  }
  decorate(c);
  if (mode === 'anticipation' || mode === 'follow') {
    const movement = k;
    const start = mode === 'anticipation' ? -38 * pulse(t, 0.17, 0.12) : 0;
    const x = 111 + 250 * movement + start,
      tail = mode === 'follow' ? phase(t, 0.22, 0.9) : movement;
    path(
      c,
      [
        [x - 17, 142],
        [87 + 247 * tail, 147],
        [71 + 240 * tail, 171 + 20 * pulse(t, 0.69, 0.18)],
      ],
      teal,
      9,
    );
    ellipse(c, x, 136, 31, 26, coral);
    dot(c, x + 13, 130, 4, ink);
    return;
  }
  let pos =
    mode === 'linear' ? u : mode === 'ramp' ? u ** 2.35 : mode === 'step' ? Math.floor(u * 7) / 7 : k;
  let x = 67 + 346 * pos,
    y = 139;
  if (mode === 'arc' || mode === 'straight') {
    const curve = mode === 'arc' ? 75 : 0;
    trace(
      c,
      Array.from({ length: 41 }, (_, i) => [
        67 + (346 * i) / 40,
        139 - Math.sin((Math.PI * i) / 40) * curve,
      ]),
      '#789076',
    );
    y -= Math.sin(Math.PI * k) * curve;
    shapeMark(c, x, y, 'tag');
    return;
  }
  if (mode === 'smear' || mode === 'trail' || mode === 'blend') {
    const fast = pulse(t, 0.47, 0.24);
    if (mode === 'smear') {
      ellipse(c, x, y, 19 + 56 * fast, 19 - 8 * fast, teal);
      return;
    }
    [3, 2, 1].forEach((i) => {
      c.save();
      c.globalAlpha = 0.38 - 0.078 * i;
      dot(c, x - i * (mode === 'blend' ? 7 : 13) * fast, y, 21, teal);
      c.restore();
    });
  }
  [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => dot(c, 67 + (i * 346) / 7, 195, 3, '#a98d75'));
  shapeMark(c, x, y, 'ball');
}
