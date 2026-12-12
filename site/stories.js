import {
  W,
  H,
  mint,
  cream,
  orange,
  ink,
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

const hues = ['#d6e690', '#ec9c77', '#b6a8de'];
function beats(c, t, steps) {
  const active = Math.min(steps.length - 1, Math.floor(t * steps.length));
  const w = 392 / steps.length;
  steps.forEach((s, i) => {
    box(c, 44 + i * w, 205, w - 5, 22, 5, i === active ? mint : '#d6e4bc25');
    text(c, s, 44 + i * w + (w - 5) / 2, 216, 10, i === active ? ink : cream, 'center');
  });
  progress(c, t, 241);
  return active;
}
function adShot(c, title, sub, opts = {}) {
  const { item = 1, color = undefined, brand = 'FIELD', x = 349 } = opts;
  if (item) {
    shadow(c, x, 205, 0.79);
    bottle(c, x, 137, 0.72, { label: brand, color });
  }
  text(c, title, 36, 115, title.length > 18 ? 23 : 35, cream, 'left', 700, 'Georgia');
  if (sub) text(c, sub, 37, 150, 13, mint);
}
export function ad(c, mode, t) {
  const k = phase(t, 0.06, 0.52);
  backdrop(c, '#294335', '#587859');
  if (['three', 'four', 'bumper', 'picks'].includes(mode)) {
    const steps =
      mode === 'four'
        ? ['HOOK', 'PROBLEM', 'SOLUTION', 'CTA']
        : mode === 'picks'
          ? ['PICK 01', 'PICK 02', 'PICK 03']
          : ['HOOK', 'DEMO', 'ACTION'];
    const index = beats(c, t, steps);
    const titles =
      mode === 'four'
        ? ['Desk chaos?', 'Too much clutter.', 'Put it in its place.', 'Shop Field.']
        : mode === 'picks'
          ? ['The daily pick.', 'The bright pick.', 'The travel pick.']
          : ['A cleaner desk.', 'Watch it click in.', 'Meet the Field Kit.'];
    adShot(
      c,
      titles[index],
      index === steps.length - 1
        ? 'Explore the kit →'
        : mode === 'bumper'
          ? '00:0' + Math.min(6, Math.floor(t * 7))
          : '',
      { color: hues[index % 3] },
    );
    return;
  }
  if (mode === 'safe') {
    c.fillStyle = '#172a23';
    c.fillRect(162, 16, 156, 239);
    box(c, 171, 25, 138, 220, 8, '#84a77a');
    bottle(c, 242, 132, 0.48);
    c.save();
    c.setLineDash([5, 5]);
    box(c, 181, 53, 100, 149, 5, null, cream);
    c.restore();
    [105, 128, 152].forEach((y) => dot(c, 296, y, 7, '#edf1d1'));
    box(c, 181, 207, 95, 8, 3, '#e2edc7');
    box(c, 181, 220, 71, 6, 3, '#e2edc79c');
    pill(c, 'KEEP COPY HERE', 235 - 40 + Math.sin(t * 6) * 7, 72);
    return;
  }
  if (mode === 'end' || mode === 'close') {
    c.save();
    c.globalAlpha = phase(t, 0.03, 0.27);
    shadow(c, 343, 212, 0.55);
    bottle(c, 343, 148, 0.62);
    text(c, 'FIELD', 43, 101, 44, cream, 'left', 900, 'Georgia');
    text(c, mode === 'end' ? 'The everyday kit.' : 'Make space for better.', 44, 134, 15, mint);
    box(c, 43, 157, 119, 35, 8, mint);
    text(c, 'Explore the kit', 103, 176, 13, ink, 'center');
    c.restore();
    if (mode === 'close') progress(c, t, 230, ['CLOSING HOLD']);
    return;
  }
  if (mode === 'cue') {
    adShot(c, 'See the kit.', 'Tap the product card →');
    box(c, 43, 181, 168, 38, 8, cream);
    text(c, 'FIELD KIT  •  VIEW', 126, 200, 12, ink, 'center');
    arrow(c, 210 - 13 * Math.sin(t * Math.PI), 223, -2.5, 18, orange);
    return;
  }
  if (mode === 'visual' || mode === 'surprise') {
    const q = phase(t, 0.2, 0.41),
      x = mode === 'surprise' ? 244 : 276 - 49 * k;
    box(c, 119, 159, 243, 45, 9, '#151c29', cream);
    bottle(c, x, 160 - 66 * q, 0.67, { open: mode === 'surprise' ? q * 0.2 : 0 });
    if (q > 0.05 && q < 0.95)
      for (let i = 0; i < 7; i++)
        arrow(
          c,
          240 + 97 * Math.cos(i * 0.42 + 3.2),
          155 + 75 * Math.sin(i * 0.42 + 3.2),
          i * 0.42 + 3.2,
          10,
          orange,
        );
    pill(c, t < 0.27 ? 'OPENING SHOT' : 'THE REVEAL', 23, 20);
    return;
  }
  const openings = {
    question: ['Where’s the space?', 'Watch it click in.'],
    early: ['FIELD', 'A clean start.'],
    verbal: ['See the kit.', ''],
    offer: ['20% off today.', 'Meet the Field Kit.'],
    overlay: ['A quiet upgrade.', 'Organize the everyday.'],
    sticker: ['Meet your kit.', 'Snap it into place.'],
    integrated: ['Pack lighter.', 'Look at the mark on the bottle.'],
    headline: ['Five minutes to tidy.', 'A kit for the everyday.'],
  };
  const [first, last] = openings[mode] || ['FIELD', 'Meet your kit.'];
  adShot(
    c,
    mode === 'overlay' ? '' : t < 0.46 || !last ? first : last,
    mode === 'integrated' ? 'Brand on the object' : '',
    {
      x: 332 + Math.sin(t * 5) * 11,
      brand: mode === 'early' || mode === 'integrated' ? 'FIELD' : 'KIT',
    },
  );
  if (mode === 'overlay') {
    box(c, 31, 143, 369, 65, 10, '#16271edb');
    text(c, first, 46, 175, 31, cream, 'left', 700, 'Georgia');
  }
  if (mode === 'sticker') {
    const p = phase(t, 0.24, 0.46);
    c.save();
    c.translate(358, 75);
    c.rotate(-0.15);
    c.scale(Math.max(0.02, p), Math.max(0.02, p));
    dot(c, 0, 0, 33, orange);
    text(c, 'NEW', 0, 0, 14, ink, 'center');
    c.restore();
  }
  if (mode === 'verbal') {
    pill(c, '♪ SPOKEN CTA', 39, 153);
    progress(c, t, 230, ['“SEE THE KIT.”']);
  }
}

function sampleScene(c, start = 0, w = W) {
  c.fillStyle = gradient(c, start, 0, start + w, H, [
    [0, '#41604d'],
    [1, '#738367'],
  ]);
  c.fillRect(start, 24, w, 220);
  box(c, start + 21, 172, w - 42, 31, 4, '#d3c6a6');
  [0, 1, 2].forEach((j) =>
    path(
      c,
      [
        [start + 38 + j * 32, 42],
        [start + 38 + j * 32, 172],
      ],
      '#eaf3d148',
      2,
    ),
  );
}
export function proof(c, mode, t) {
  backdrop(c, '#2c4137', '#657b5d');
  const k = phase(t, 0.09, 0.8);
  if (['before', 'split', 'comparison'].includes(mode)) {
    if (mode === 'before') {
      c.save();
      c.beginPath();
      c.rect(0, 0, W, H);
      c.clip();
      sampleScene(c);
      for (let j = 0; j < 5; j++) {
        c.save();
        c.translate(125 + j * 50, 153);
        c.rotate((j % 2 ? 1 : -1) * 0.4);
        box(c, -18, -16, 35, 31, 3, '#eed49a');
        c.restore();
      }
      c.save();
      c.beginPath();
      c.rect(0, 0, 480 * k, 270);
      c.clip();
      sampleScene(c);
      box(c, 120, 110, 244, 64, 10, '#284b36');
      for (let j = 0; j < 5; j++) box(c, 135 + j * 45, 123, 31, 32, 4, mint);
      c.restore();
      path(
        c,
        [
          [480 * k, 25],
          [480 * k, 245],
        ],
        cream,
        3,
      );
      c.restore();
      pill(c, 'START', 362, 20);
      pill(c, 'AFTER', 24, 20);
      return;
    }
    [0, 1].forEach((i) => {
      c.save();
      c.beginPath();
      c.rect(i * 240, 0, 240, 270);
      c.clip();
      sampleScene(c, i * 240, 240);
      bottle(c, 122 + i * 239, 116, 0.59, { color: hues[i], open: i ? k : 0.2 * k });
      box(c, 65 + i * 240, 216, 104, 9, 3, '#ceddc14b');
      box(c, 65 + i * 240, 216, (i ? k : Math.min(0.78, k * 0.7)) * 104, 9, 3, i ? mint : orange);
      c.restore();
    });
    compare(c, mode === 'split' ? 'Test A' : 'Option A', mode === 'split' ? 'Test B' : 'Option B');
    return;
  }
  if (['creator', 'testimonial', 'talk', 'greenscreen', 'duet', 'podcast'].includes(mode)) {
    const side = t > 0.5 && (mode === 'podcast' || mode === 'talk');
    const personX = mode === 'greenscreen' || mode === 'duet' ? 108 : 240 + 13 * Math.sin(t * 11);
    if (mode === 'greenscreen' || mode === 'duet')
      browser(
        c,
        179,
        48,
        247,
        160,
        t > 0.56 ? 2 : 0,
        mode === 'duet' ? 'Original clip' : 'The breakdown',
      );
    if (mode === 'talk' && side) bottle(c, 239, 123, 0.9, { open: 0.5 * k });
    else figure(c, personX, 128, 1.7, t * 4, side ? mint : orange);
    if (mode === 'podcast') {
      box(c, 275, 123, 25, 54, 8, ink);
      path(
        c,
        [
          [287, 171],
          [269, 208],
          [252, 208],
        ],
        cream,
        3,
      );
      pill(c, side ? 'CAMERA B' : 'CAMERA A', 27, 21);
    } else if (mode === 'testimonial') {
      box(c, 60, 197, 360, 44, 8, '#1b3228');
      text(c, '“I use it every morning.”', 240, 218, 21, cream, 'center', 700, 'Georgia');
    } else
      pill(
        c,
        mode === 'talk' && side
          ? 'FEATURE CLOSE-UP'
          : mode === 'duet'
            ? 'CREATOR RESPONSE'
            : mode === 'greenscreen'
              ? 'PRESENTER + INSERT'
              : 'DIRECT TO CAMERA',
        19,
        18,
      );
    return;
  }
  sampleScene(c);
  if (mode === 'unboxing') {
    const x = 240,
      lid = phase(t, 0.14, 0.45);
    box(c, 133, 153, 214, 66, 8, '#ac835b');
    bottle(c, x, 167 - 75 * phase(t, 0.43, 0.78), 0.55);
    box(c, 133, 166, 214, 53, 4, '#a8774b');
    c.save();
    c.translate(133, 154);
    c.rotate(-1.15 * lid);
    box(c, 0, -10, 214, 17, 4, '#eacd9b');
    c.restore();
    return;
  }
  if (mode === 'problem' || mode === 'objection' || mode === 'how' || mode === 'demo') {
    const steps =
      mode === 'problem'
        ? ['PROBLEM', 'SOLUTION']
        : mode === 'objection'
          ? ['WILL IT FIT?', 'PROOF']
          : mode === 'how'
            ? ['01 ALIGN', '02 CLICK', '03 READY']
            : ['SETUP', 'ACTION', 'RESULT'];
    const index = beats(c, t, steps);
    box(c, 115, 157, 238, 33, 7, '#264439');
    bottle(c, mix(155, 275, k), 111, 0.5, { open: index === 1 ? 0.5 : 0 });
    if (index === 0 && mode === 'problem')
      for (let i = 0; i < 4; i++) box(c, 245 + i * 22, 117 - i * 8, 21, 28, 3, orange);
    if (index === steps.length - 1) text(c, '✓', 352, 125, 29, mint, 'center');
    return;
  }
  if (
    mode === 'mid' ||
    mode === 'use' ||
    mode === 'context' ||
    mode === 'social' ||
    mode === 'lifestyle' ||
    mode === 'close' ||
    mode === 'reveal'
  ) {
    const move = mode === 'mid' ? phase(t, 0, 0.57) : k;
    let x = mode === 'lifestyle' ? 131 + 218 * k : mode === 'context' ? mix(146, 240, k) : 240;
    const s = mode === 'close' ? mix(0.85, 1.7, k) : 0.76;
    if (mode === 'context') {
      box(c, 175, 99, 130, 110, 15, '#a58061');
      box(c, 184, 112, 111, 76, 11, '#6c5340');
      box(c, 192, 181, 96, 16, 6, '#cb9f73');
    }
    shadow(c, x, 211, s);
    bottle(c, x, 151, s, { open: mode === 'use' || mode === 'mid' ? move : 0.08 });
    if (mode === 'use' || mode === 'mid')
      path(
        c,
        [
          [292 - 34 * move, 154],
          [350 - 34 * move, 119],
          [417, 140],
        ],
        orange,
        24,
      );
    if (mode === 'reveal') {
      c.fillStyle = '#182e26';
      c.fillRect(0, 0, 480 * (1 - k), 270);
    }
    if (mode === 'social' && t > 0.29) {
      box(c, 34, 46, 137, 57, 8, cream);
      text(c, '★★★★★', 101, 68, 17, '#2a503f', 'center');
      text(c, '“Fits perfectly.”', 101, 89, 12, ink, 'center');
    }
    if (mode === 'close') pill(c, 'PACKAGING DETAIL', 29, 20);
    return;
  }
}

export function ui(c, mode, t) {
  backdrop(c, '#273c48', '#4d6f72');
  const a = phase(t, 0.12, 0.68),
    state = t > 0.68 ? 2 : t > 0.45 ? 1 : 0;
  if (['fade', 'scale', 'axis', 'direction', 'group', 'shared', 'container'].includes(mode)) {
    if (mode === 'container') {
      const x = mix(114, 74, a),
        y = mix(83, 43, a),
        w = mix(128, 332, a),
        h = mix(91, 187, a);
      browser(c, 75, 46, 330, 180, 0, 'Library');
      const p = panel(c, x, y, w, h, 'Details', '#d6edbc');
      box(c, p.x, p.y, 42, 30, 8, '#678962');
      text(c, 'FIELD', p.x + 21, p.y + 15, 9, cream, 'center');
      return;
    }
    if (mode === 'fade') {
      c.save();
      c.globalAlpha = t < 0.5 ? 1 - phase(t, 0.17, 0.47) : phase(t, 0.53, 0.82);
      browser(c, 91, 44, 298, 180, t < 0.5 ? 0 : 2, t < 0.5 ? 'Library' : 'Saved');
      c.restore();
      return;
    }
    if (mode === 'scale') {
      c.save();
      c.translate(240, 135);
      const scale = 0.52 + 0.48 * a;
      c.scale(scale, scale);
      browser(c, -146, -88, 292, 176, 2, 'Report');
      c.restore();
      return;
    }
    if (mode === 'group') {
      [0, 1, 2].forEach((i) => {
        box(c, 68 + i * 124, 105 - 48 * a, 100, 77, 8, i === 1 ? mint : cream);
        text(c, String(i + 1), 118 + i * 124, 142 - 48 * a, 22, ink, 'center');
      });
      return;
    }
    if (mode === 'shared') {
      browser(c, 88, 48, 304, 175, t > 0.52 ? 2 : 0, t > 0.52 ? 'Details' : 'Library');
      box(c, 117 + 190 * a, 82 + 57 * a, 49, 28, 7, orange);
      text(c, 'FIELD', 141 + 190 * a, 96 + 57 * a, 10, ink, 'center');
      return;
    }
    const slide = 353 * a;
    browser(c, 80 - slide, 48, 290, 177, 0, 'Step ' + (mode === 'direction' ? '01' : 'A'));
    browser(c, 433 - slide, 48, 290, 177, 2, 'Step ' + (mode === 'direction' ? '02' : 'B'));
    arrow(c, 242, 235, Math.PI, 20);
    return;
  }
  const x = mix(146, 331, a),
    y = mix(87, 185, a);
  c.save();
  if (mode === 'zoom' || mode === 'punch') {
    const z = mode === 'punch' ? (t > 0.44 ? 1.65 : 1) : 1 + 0.65 * a;
    c.translate(x, y);
    c.scale(z, z);
    c.translate(-x, -y);
  }
  browser(
    c,
    92,
    45,
    295,
    174,
    mode === 'result' && t < 0.27
      ? 2
      : mode === 'proof' || mode === 'walk' || mode === 'state' || mode === 'result' || mode === 'record'
        ? state
        : 0,
  );
  if (mode === 'callout') {
    path(
      c,
      [
        [327, 187],
        [348, 144],
        [389, 144],
      ],
      orange,
      2,
    );
    pill(c, 'EXPORT CONTROL', 340, 121, ink, mint);
  }
  if (mode === 'click') {
    let p = pulse(t, 0.5, 0.19);
    if (p) {
      c.beginPath();
      c.strokeStyle = '#5fa967';
      c.lineWidth = 3;
      c.arc(330, 185, 10 + 24 * (1 - p), 0, Math.PI * 2);
      c.stroke();
    }
  }
  if (mode === 'cursor-path' || mode === 'cursor-smooth') {
    path(
      c,
      [
        [146, 87],
        [212, 129],
        [274, 162],
        [331, 185],
      ],
      '#629a64',
      2,
    );
    if (mode === 'cursor-smooth')
      path(
        c,
        [
          [146, 87],
          [172, 129],
          [205, 119],
          [231, 160],
          [268, 145],
          [284, 180],
          [331, 185],
        ],
        '#a96378',
        1.5,
      );
    else
      [
        [146, 87],
        [212, 129],
        [274, 162],
        [331, 185],
      ].forEach((p) => dot(c, ...p, 4, '#517d5d'));
  }
  if (mode !== 'cursor-hide' || t < 0.57)
    pointer(
      c,
      x + (mode === 'cursor-smooth' ? 0 : mode === 'record' ? Math.sin(t * 29) * 3 : 0),
      y,
      mode === 'cursor-size' ? 1 + 1.6 * a : 1,
    );
  c.restore();
  if (mode === 'record') pill(c, '● RECORDING', 22, 20, orange);
  if (mode === 'state' || mode === 'walk' || mode === 'proof')
    progress(c, t, 232, ['READY', 'WORKING', 'DONE']);
}

function shotCard(c, x, y, w, h, number, styled = true) {
  box(c, x, y, w, h, 7, styled ? ['#849876', '#daaf87', '#aba7cf'][number % 3] : '#e9e5d4');
  if (styled) {
    shadow(c, x + w * 0.54, y + h * 0.81, 0.3);
    bottle(c, x + w * 0.55, y + h * 0.52, h / 215, { open: number === 1 ? 0.6 : 0, label: 'FIELD' });
  } else {
    path(
      c,
      [
        [x + 7, y + h * 0.78],
        [x + w - 7, y + h * 0.78],
      ],
      '#34433b',
      1.5,
    );
    box(c, x + w * 0.43, y + h * 0.32, w * 0.19, h * 0.41, 3, null, ink);
    path(
      c,
      [
        [x + w * 0.39, y + h * 0.33],
        [x + w * 0.66, y + h * 0.33],
      ],
      ink,
      2,
    );
  }
  pill(c, String(number + 1).padStart(2, '0'), x + 7, y + 6, styled ? mint : cream);
}
export function process(c, mode, t) {
  const k = phase(t, 0.12, 0.75);
  backdrop(c, '#464a4e', '#626e6e');
  if (mode === 'style' || mode === 'look' || mode === 'test' || mode === 'block') {
    if (mode === 'block') {
      path(
        c,
        [
          [55, 187],
          [439, 187],
        ],
        '#e7eac8',
        2,
      );
      figure(c, 100 + 261 * k, 144, 0.9, Math.sin(k * 5), mint);
      [100, 240, 361].forEach((x, i) => pill(c, 'MARK ' + (i + 1), x - 28, 196));
      return;
    }
    const color = mode === 'look' ? hues[Math.min(2, Math.floor(t * 3))] : '#b8d780';
    if (mode === 'style') {
      box(c, 72, 44, 336, 177, 12, '#d6cdb1');
      box(c, 83, 55, 314, 155, 8, null, '#516c5140');
      c.save();
      c.globalAlpha = phase(t, 0.06, 0.3);
      bottle(c, 309, 133, 0.62, { color });
      c.restore();
      c.save();
      c.globalAlpha = phase(t, 0.27, 0.53);
      text(c, 'FIELD', 120, 113, 45, '#2b4d38', 'left', 800, 'Georgia');
      text(c, 'FOR EVERYDAY', 122, 157, 11, '#617860');
      c.restore();
      return;
    }
    bottle(c, 194 + 79 * k, 135 - 27 * (mode === 'test' ? Math.sin(k * Math.PI) : 0), 0.74, {
      color,
      open: mode === 'test' ? 0.5 * k : 0,
    });
    progress(c, t, 235, [
      mode === 'test' ? 'ONE MOTION TEST' : 'MATERIAL A',
      mode === 'test' ? 'HOLD' : 'MATERIAL B',
    ]);
    return;
  }
  if (mode === 'mood') {
    for (let i = 0; i < 6; i++) {
      const x = 64 + 121 * (i % 3),
        y = 42 + 89 * Math.floor(i / 3);
      c.save();
      c.globalAlpha = phase(t, 0.05 + 0.08 * i, 0.22 + 0.08 * i);
      box(c, x, y, 103, 76, 5, ['#e1bb9c', '#7a987a', '#b1aacd', '#97a384', '#ecd5a4', '#56725b'][i]);
      if (i === 0) text(c, 'Aa', x + 50, y + 40, 38, ink, 'center', 500, 'Georgia');
      if (i === 2)
        for (let j = 0; j < 8; j++)
          path(
            c,
            [
              [x + 7, y + j * 9],
              [x + 95, y + j * 9 + 7],
            ],
            '#f0dbe5',
            1,
          );
      if (i === 4) dot(c, x + 53, y + 40, 22, '#ebac79');
      c.restore();
    }
    return;
  }
  const current = Math.min(2, Math.floor(t * 3));
  for (let i = 0; i < 3; i++) {
    c.save();
    c.globalAlpha =
      mode === 'animatic' || mode === 'scratch'
        ? i === current
          ? 1
          : 0.48
        : phase(t, 0.03 + i * 0.07, 0.16 + i * 0.09);
    shotCard(c, 31 + i * 143, 60, 130, 103, i, !['story', 'animatic', 'scratch'].includes(mode));
    c.restore();
  }
  if (mode === 'scratch' || mode === 'animatic') {
    for (let i = 0; i < 80; i++) {
      const x = 41 + i * 5,
        h = 2 + Math.abs(Math.sin(i * 1.67) * Math.cos(i * 0.28)) * 18;
      path(
        c,
        [
          [x, 195 - h],
          [x, 195 + h],
        ],
        i < 80 * t ? orange : '#e7e0c65b',
        2,
      );
    }
  }
  progress(c, t, 231, mode === 'scratch' ? ['SCRATCH VO'] : ['HOOK', 'PROOF', 'CLOSE']);
}
export function delivery(c, mode, t) {
  backdrop(c, '#254049', '#526a69');
  const k = phase(t, 0.12, 0.78);
  if (mode === 'frame' || mode === 'manual') {
    sampleScene(c, 40, 400);
    const x = 101 + 251 * k;
    bottle(c, x, 121, 0.67);
    c.save();
    c.fillStyle = '#142c27a3';
    const frameX = mode === 'manual' ? Math.round((x - 55) / 34) * 34 : x - 55;
    c.fillRect(40, 24, frameX - 40, 220);
    c.fillRect(frameX + 110, 24, 440 - (frameX + 110), 220);
    c.restore();
    box(c, frameX, 30, 110, 210, 8, null, mint);
    pill(c, '9:16 CROP', frameX + 11, 37);
    if (mode === 'manual') progress(c, t, 253);
    return;
  }
  if (['textless', 'locale', 'burn', 'sidecar'].includes(mode)) {
    sampleScene(c);
    bottle(c, mode === 'burn' ? mix(369, 319, k) : 348, 130, 0.77);
    const on = t > 0.46;
    const title =
      mode === 'locale' ? (on ? 'Faites de la place.' : 'Make more space.') : 'Make more space.';
    if (
      (mode === 'textless' && !on) ||
      (mode === 'sidecar' && on) ||
      mode === 'locale' ||
      mode === 'burn'
    ) {
      box(c, 35, 168, 264, 48, 7, '#192c25d9');
      text(c, title, 52, 193, 23, cream, 'left', 700, 'Georgia');
    }
    pill(
      c,
      mode === 'textless'
        ? on
          ? 'TEXTLESS MASTER'
          : 'WITH TITLE'
        : mode === 'sidecar'
          ? on
            ? 'CC ON • SRT'
            : 'CC OFF'
          : mode === 'locale'
            ? on
              ? 'FR VERSION'
              : 'EN VERSION'
            : 'CAPTION IN PICTURE',
      24,
      26,
    );
    return;
  }
  if (['stems', 'me'].includes(mode)) {
    ['DIALOGUE', 'MUSIC', 'EFFECTS'].forEach((s, i) => {
      const y = 75 + i * 54,
        off = mode === 'me' && i === 0 && t > 0.43;
      box(c, 38, y - 14, 406, 40, 6, off ? '#182926' : '#314e43');
      text(c, s, 52, y + 5, 10, off ? '#9ba7a0' : cream);
      for (let j = 0; j < 64; j++) {
        const x = 131 + j * 4.65,
          h = 2 + Math.abs(Math.sin(j * 0.63 + i) * Math.cos(j * 0.24 + i)) * 12;
        path(
          c,
          [
            [x, y + 5 - h],
            [x, y + 5 + h],
          ],
          off ? '#95a6a650' : j / 64 < t ? mint : '#d6e0c94e',
          1.6,
        );
      }
    });
    progress(c, t, 239);
    return;
  }
  let seq =
    mode === 'cut'
      ? ['HOOK', 'DEMO', 'PROOF', 'CTA']
      : mode === 'end'
        ? ['HOOK', 'DEMO', 'EN CTA']
        : ['HOOK A', 'DEMO', 'CTA'];
  if (t > 0.5) {
    if (mode === 'cut') seq = ['HOOK', 'PROOF', 'CTA'];
    if (mode === 'end') seq = ['HOOK', 'DEMO', 'FR CTA'];
    if (mode === 'hook') seq = ['HOOK B', 'DEMO', 'CTA'];
    if (mode === 'module') seq = ['HOOK C', 'PROOF B', 'CTA'];
  }
  const w = 382 / seq.length;
  seq.forEach((s, i) => {
    const x = 48 + w * i;
    shotCard(c, x, 53, w - 9, 91, i, true);
    box(
      c,
      x,
      164,
      w - 9,
      30,
      6,
      (mode === 'hook' && i === 0) ||
        (mode === 'end' && i === seq.length - 1) ||
        (mode === 'module' && i < 2)
        ? orange
        : mint,
    );
    text(c, s, x + (w - 9) / 2, 179, 12, ink, 'center');
  });
  progress(c, (t * 2) % 1, 233, [
    mode === 'cut' ? (t > 0.5 ? '06 SECOND CUT' : '15 SECOND MASTER') : 'CUT SEQUENCE',
  ]);
}
