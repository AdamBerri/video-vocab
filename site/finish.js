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

export function product(c, mode, t) {
  const b = phase(t, 0.11, 0.43) * (1 - phase(t, 0.7, 0.96)),
    k = phase(t, 0.07, 0.94);
  backdrop(c, '#173329', '#4c6d4c');
  c.save();
  c.translate(240, 198);
  c.scale(1, 0.38);
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.arc(0, 0, 99 + i * 27, 0, Math.PI * 2);
    c.strokeStyle = '#d3eb8c36';
    c.lineWidth = 1.2;
    c.stroke();
  }
  c.restore();
  if (mode === 'liquid') {
    box(c, 165, 122, 150, 86, [4, 4, 18, 18], '#17545190', '#a8cec0');
    c.save();
    clip(c, 167, 122, 146, 84, [4, 4, 18, 18]);
    const y = 207 - 63 * k,
      pts = Array.from({ length: 41 }, (_, i) => [
        166 + i * 3.7,
        y + Math.sin(i * 0.45 - t * 22) * 4 * k,
      ]);
    path(c, [...pts, [314, 209], [166, 209]], '#dcf5ae', 2, true, '#97b869');
    c.restore();
    path(
      c,
      Array.from({ length: 21 }, (_, i) => [
        240 + Math.sin(i * 0.56 + t * 13) * 4,
        43 + (i * (80 + 63 * (1 - k))) / 20,
      ]),
      '#d9e89a',
      10,
    );
    for (let i = 0; i < 7; i++) dot(c, 214 + i * 9, 197 - 64 * ((t + i * 0.17) % 1), 1.6, '#ecf7c6');
    return;
  }
  if (mode === 'macro') {
    c.save();
    clip(c, 59, 48, 362, 174, 20);
    c.fillStyle = '#a79863';
    c.fillRect(59, 48, 362, 174);
    const sx = 7 + 6 * k;
    for (let i = -10; i < 80; i++)
      for (let j = 0; j < 15; j++) {
        const x = 59 + i * sx - 46 * k,
          y = 49 + j * 13;
        path(
          c,
          [
            [x, y],
            [x + sx * 0.65, y + 11],
          ],
          (i + j) % 2 ? '#ddcf9f' : '#64573a',
          1.5,
        );
      }
    c.fillStyle = gradient(c, 55, 0, 421, 0, [
      [0, '#293a26aa'],
      [0.45, '#f0dd9855'],
      [0.56, '#ead79933'],
      [1, '#27382baa'],
    ]);
    c.fillRect(59, 48, 362, 174);
    box(c, 182, 13, 118, 37, 8, '#152b22');
    text(c, 'MATERIAL DETAIL', 241, 32, 11, mint, 'center');
    c.restore();
    return;
  }
  let x = 240,
    y = 134,
    s = 1.13;
  if (mode === 'hero') {
    x = 249 + 16 * (1 - k);
    y = 139 + 8 * (1 - k);
    s = 1.02 + 0.11 * k;
  }
  if (mode === 'explode') {
    y = 150;
    s = 0.96;
    const split = b * 0.89;
    shadow(c, x, 226, 0.97, 0.31);
    bottle(c, x, y, s, { split, color: '#dfea96' });
    [45, 100, 175].forEach((yy, i) => {
      c.save();
      c.globalAlpha = split;
      const x0 = [280, 258, 304][i];
      path(
        c,
        [
          [x0, yy],
          [338, yy],
          [359, yy - 12],
        ],
        '#cae293a6',
        1,
      );
      text(c, ['Cap', 'Core', 'Label'][i], 362, yy - 13, 12, cream);
      c.restore();
    });
    return;
  }
  if (mode === 'cutaway' || mode === 'xray') {
    shadow(c, 240, 225, 0.9);
    bottle(c, x, y, s, { xray: k * 0.9, label: 'FIELD' });
    if (mode === 'cutaway') {
      c.save();
      c.beginPath();
      c.rect(0, 0, 240 + 40 * (1 - k), 270);
      c.clip();
      bottle(c, x, y, s, { label: 'FIELD' });
      c.restore();
      path(
        c,
        [
          [x + 40 * (1 - k), 83],
          [x + 40 * (1 - k), 229],
        ],
        '#dbe58a',
        2,
      );
    }
    return;
  }
  if (mode === 'spin') {
    shadow(c, x, 232, 0.93);
    const angle = t * Math.PI * 2;
    bottle(c, x, y, s, {
      rotate: angle,
      label: Math.cos(angle) > 0.05 ? 'FIELD' : Math.cos(angle) < -0.4 ? '03' : '',
    });
    ellipse(c, 240, 249, 78, 10, '#e3edd324');
    dot(c, 240 + 73 * Math.cos(angle), 249 + 8 * Math.sin(angle), 4, mint);
    return;
  }
  if (mode === 'hero' || mode === 'color') {
    shadow(c, x, 231, 1.06);
    bottle(c, x, y, s, {
      color:
        mode === 'color' ? ['#d5e688', '#f0a785', '#b7b9e5'][Math.min(2, Math.floor(t * 3))] : undefined,
    });
    if (mode === 'color')
      [0, 1, 2].forEach((i) => {
        dot(c, 21 + i * 24, 242, 6, ['#d5e688', '#f0a785', '#b7b9e5'][i]);
        if (i === Math.floor(t * 3)) dot(c, 21 + i * 24, 242, 2, ink);
      });
  }
}
export function light(c, mode, t) {
  const k = phase(t, 0.1, 0.84);
  backdrop(c, '#25302c', '#5d6d59', mode !== 'sweep');
  if (mode === 'sweep') {
    c.fillStyle = gradient(c, 0, 0, 0, 270, [
      [0, '#e2ded5'],
      [0.6, '#f7f2e6'],
      [1, '#d4cfc4'],
    ]);
    c.fillRect(0, 0, W, H);
    c.globalAlpha = 1 - k;
    path(
      c,
      [
        [0, 185],
        [480, 185],
      ],
      '#9b988a',
      2,
    );
    c.globalAlpha = 1;
  }
  if (mode === 'hdri') {
    c.save();
    c.translate(240, 122);
    c.rotate(k * 2.4);
    c.fillStyle = gradient(c, -150, 0, 150, 0, [
      [0, '#cfdcaa29'],
      [0.5, '#effccd99'],
      [1, '#2d482431'],
    ]);
    c.fillRect(-148, -145, 296, 290);
    c.restore();
  }
  if (mode === 'transmit') {
    for (let i = -3; i < 16; i++)
      path(
        c,
        [
          [i * 39, 31],
          [i * 39 - 48, 231],
        ],
        '#a8c58d75',
        5,
      );
    c.save();
    clip(c, 193, 91, 94, 126, 23);
    c.fillStyle = '#bdd9bf46';
    c.fillRect(190, 90, 101, 132);
    for (let i = 5; i < 11; i++) {
      const x = i * 35;
      path(
        c,
        [
          [x, k * 12 + 87],
          [x - 16, 148],
          [x - 12, 213],
        ],
        '#e9fceb',
        5,
      );
    }
    c.restore();
    box(c, 193, 91, 94, 126, 23, null, '#ebe8bd');
    return;
  }
  if (mode === 'focus') {
    [0, 1, 2].forEach((i) => {
      c.save();
      const a = Math.abs(i / 2 - k);
      c.filter = 'blur(' + Math.floor(a * 8) + 'px)';
      shadow(c, 120 + i * 120, 223 - i * 27, 0.68);
      bottle(c, 120 + i * 120, 148 - i * 19, 0.67, { color: ['#f0be89', '#dbe788', '#b5c9e4'][i] });
      c.restore();
    });
    progress(c, t, 239, ['NEAR', 'MID', 'FAR']);
    return;
  }
  if (mode === 'contact' || mode === 'catcher') {
    const x = 172 + 136 * k;
    shadow(c, x + 18, 215, 0.96, 0.33);
    if (t > 0.33) ellipse(c, x, 222, 41, 4, '#182723a6');
    if (mode === 'catcher') {
      c.save();
      c.setLineDash([3, 5]);
      box(c, 71, 184, 343, 57, 4, null, '#eff1d58b');
      c.restore();
      pill(c, 'SHADOW PASS', 25, 19);
    }
    bottle(c, x, 137, 1);
    return;
  }
  if (mode === 'negative' || mode === 'bounce' || mode === 'flag' || mode === 'diffuse') {
    const mark =
      mode === 'bounce'
        ? 'BOUNCE'
        : mode === 'negative'
          ? 'NEGATIVE FILL'
          : mode === 'flag'
            ? 'FLAG'
            : 'DIFFUSION';
    const edge = 90 + 35 * k;
    box(c, edge - 45, 58, 51, 139, 6, mode === 'bounce' || mode === 'diffuse' ? '#efe9cb' : '#17241d');
    path(
      c,
      [
        [edge + 13, 78],
        [211, 96],
        [edge + 13, 163],
      ],
      mode === 'bounce' ? '#f5e9a76f' : '#d9e0c248',
      2,
    );
    shadow(c, 272, 222, 0.9, mode === 'diffuse' ? 0.2 : 0.43);
    bottle(c, 272, 137, 1, {
      shine:
        mode === 'bounce'
          ? 0.45 + 0.55 * k
          : mode === 'flag'
            ? 1 - 0.88 * k
            : mode === 'diffuse'
              ? 0.75 - 0.36 * k
              : 0.55,
    });
    c.save();
    clip(c, 224, 101, 96, 124, 22);
    c.globalAlpha = 0.65 * k;
    c.fillStyle = gradient(c, 221, 0, 282, 0, [
      [0, mode === 'bounce' ? '#fbf5e3' : '#13271c'],
      [1, '#17291d00'],
    ]);
    c.fillRect(222, 100, 100, 126);
    c.restore();
    pill(c, mark, 22, 19);
    return;
  }
  shadow(c, 240, 224);
  bottle(c, 240, 140, 1, {
    rim: mode === 'rim' ? k * 0.95 : 0,
    shine: ['softbox', 'coat', 'rough', 'gradient', 'specular'].includes(mode)
      ? 0.15
      : mode === 'sss'
        ? 0.23
        : 1,
  });
  if (['softbox', 'coat', 'rough', 'gradient', 'specular', 'sss', 'hdri'].includes(mode)) {
    c.save();
    clip(c, 193, 104, 94, 124, 23);
    const x = 198 + k * 85,
      width =
        mode === 'rough'
          ? 6 + 31 * k
          : mode === 'coat'
            ? 9 + 21 * k
            : mode === 'gradient'
              ? 43
              : mode === 'softbox'
                ? 24
                : 12;
    const color = mode === 'sss' ? '#ffaf66' : '#fffad5';
    c.fillStyle = gradient(c, x - width, 0, x + width, 0, [
      [0, '#fff0'],
      [0.49, color],
      [0.58, color],
      [1, '#fff0'],
    ]);
    c.globalAlpha = mode === 'rough' ? 0.72 - 0.38 * k : 0.66;
    c.fillRect(x - width, mode === 'sss' ? 132 : 106, width * 2, mode === 'softbox' ? 93 : 120);
    c.restore();
  }
}

export function look(c, mode, t) {
  const k = phase(t, 0.08, 0.88);
  backdrop(c, '#75684e', '#b39c74', false);
  if (mode === 'parallax') {
    const g = 1 - Math.abs(2 * t - 1);
    dot(c, 328 - 24 * g, 83, 52, '#e8bf82');
    c.fillStyle = '#9b6955';
    c.fillRect(0, 204, W, 66);
    shadow(c, 285 - 51 * g, 223, 0.85);
    bottle(c, 285 - 51 * g, 145, 0.89);
    const x = 109 - 106 * g;
    path(
      c,
      [
        [x - 42, 270],
        [x + 51, 120],
      ],
      '#467254',
      8,
    );
    for (let i = 0; i < 6; i++)
      ellipse(c, x - 25 + i * 13, 249 - i * 23, 31, 9, i % 2 ? '#41744e' : '#598954');
    return;
  }
  if (mode === 'iso') {
    for (let x = -300; x < 730; x += 40) {
      path(
        c,
        [
          [x, 5],
          [x + 480, 265],
        ],
        '#e4c39384',
        1,
      );
      path(
        c,
        [
          [x + 480, 5],
          [x, 265],
        ],
        '#e4c39384',
        1,
      );
    }
    const x = 115 + 223 * k,
      y = 101 + 88 * k;
    path(
      c,
      [
        [x, y],
        [x + 58, y - 29],
        [x + 117, y],
        [x + 60, y + 28],
      ],
      null,
      1,
      true,
      '#dbec97',
    );
    path(
      c,
      [
        [x, y],
        [x + 60, y + 28],
        [x + 60, y + 55],
        [x, y + 29],
      ],
      null,
      1,
      true,
      '#657e4a',
    );
    path(
      c,
      [
        [x + 60, y + 28],
        [x + 117, y],
        [x + 117, y + 29],
        [x + 60, y + 55],
      ],
      null,
      1,
      true,
      '#3e624b',
    );
    return;
  }
  if (mode === 'white') {
    c.fillStyle = '#f8f0df';
    c.fillRect(0, 0, W, H);
    const points = [
      [65, 184],
      [65, 91],
      [145, 91],
      [145, 164],
      [202, 164],
      [232, 140],
      [202, 116],
      [264, 116],
      [281, 82],
      [322, 82],
      [322, 159],
      [400, 159],
    ];
    path(c, points.slice(0, Math.max(1, Math.floor(k * 12))), ink, 5);
    if (k > 0.68) text(c, 'THE PLAN', 243, 206, 23, '#4d775c', 'center', 900);
    return;
  }
  if (mode === 'collage') {
    const cards = [
      [126, 110, -0.23, '#d4b765'],
      [240, 147, 0.2, '#aebc86'],
      [341, 120, -0.13, '#e6a274'],
    ];
    cards.forEach(([x, y, a, col], i) => {
      const b = phase(t, 0.04 + i * 0.13, 0.35 + i * 0.13);
      c.save();
      c.translate(x + (1 - b) * 56, y + (1 - b) * 83);
      c.rotate(a);
      c.globalAlpha = b;
      path(
        c,
        [
          [-63, -52],
          [-34, -59],
          [26, -55],
          [62, -48],
          [57, 47],
          [39, 52],
          [-56, 47],
        ],
        null,
        0,
        true,
        col,
      );
      if (i === 0) text(c, 'Aa', 0, 0, 64, ink, 'center', 400, 'Georgia');
      if (i === 1) bottle(c, 0, 0, 0.48, { label: 'FIELD' });
      if (i === 2)
        for (let z = 0; z < 7; z++)
          path(
            c,
            [
              [-37, z * 10 - 29],
              [38, z * 10 - 22],
            ],
            '#f6ddae',
            2,
          );
      c.restore();
    });
    return;
  }
  if (mode === 'paper' || mode === 'cutout') {
    const p = mode === 'paper' ? Math.sin(t * 4) * 26 : k * 44;
    c.save();
    c.translate(240 + p, 137);
    c.rotate(0.14 + p * 0.001);
    path(
      c,
      [
        [-108, -69],
        [-47, -75],
        [83, -69],
        [107, -63],
        [113, 62],
        [94, 70],
        [-88, 66],
        [-111, 58],
      ],
      null,
      0,
      true,
      '#e6d49e',
    );
    for (let i = 0; i < 155; i++) {
      let x = ((i * 73) % 204) - 102,
        y = ((i * 117) % 120) - 60;
      path(
        c,
        [
          [x, y],
          [x + 4 + (i % 8), y + 0.6],
        ],
        i % 2 ? '#9d8e6055' : '#f8efd9b0',
        0.7,
      );
    }
    if (mode === 'cutout') {
      c.save();
      c.translate(14, -24);
      c.rotate(-0.32 - 0.58 * Math.sin(k * 3));
      box(c, -20, -8, 93, 20, 9, '#4f785e');
      dot(c, 0, 2, 6, orange);
      dot(c, 61, 2, 6, orange);
      c.restore();
      figure(c, -6, 8, 0.77, 0, '#834f45');
    } else {
      text(c, 'CUT PAPER', 0, 5, 37, ink, 'center', 900, 'Georgia');
    }
    c.restore();
    return;
  }
  if (mode === 'boil') {
    const frame = Math.floor(t * 16);
    const points = Array.from({ length: 101 }, (_, i) => {
      const a = (i / 100) * 2 * Math.PI,
        r = 69 + Math.sin(i * 0.86 + frame * 0.9) * 2.8 + Math.cos(i * 1.58 - frame) * 1.7;
      return [240 + r * Math.cos(a), 139 + r * Math.sin(a)];
    });
    path(c, points, ink, 4, true, '#c1c799');
    text(c, 'HELD', 240, 139, 26, ink, 'center');
    return;
  }
  if (mode === 'stop' || mode === 'clay') {
    const x = 88 + Math.floor(k * 7) * 44,
      y = 164 - 58 * Math.abs(Math.sin(Math.floor(k * 7) * 0.47));
    shadow(c, x, 207, 0.63);
    if (mode === 'clay') {
      const g = c.createRadialGradient(x - 12, y - 15, 2, x, y, 44);
      g.addColorStop(0, '#eeb487');
      g.addColorStop(1, '#9c4c44');
      ellipse(c, x, y, 42, 28 + 10 * Math.abs(Math.cos(k * 8)), g);
      c.save();
      c.globalAlpha = 0.2;
      for (let i = 0; i < 45; i++)
        dot(c, x - 25 + ((i * 16) % 49), y - 20 + ((i * 39) % 40), 0.7 + (i % 3) * 0.22, cream);
      c.restore();
    } else {
      c.save();
      c.translate(x, y);
      c.rotate(Math.floor(k * 7) * 0.35);
      box(c, -32, -26, 64, 52, 9, '#ecac78', ink);
      dot(c, 12, -10, 8, cream);
      c.restore();
    }
    return;
  }
  const x = 90 + 300 * (mode === 'pixel' ? Math.floor(k * 5) / 5 : k);
  if (mode === 'roto') {
    c.save();
    c.globalAlpha = 0.38;
    figure(c, x + 9, 152, 1.28, k * 12, '#553d40');
    c.restore();
    figure(c, x, 151, 1.06, k * 12, '#ffe8ae');
    pill(c, 'REFERENCE + DRAWN POSE', 23, 18);
  } else {
    c.fillStyle = '#527a64';
    c.fillRect(0, 180, W, 90);
    figure(
      c,
      x,
      139,
      1.04,
      mode === 'pixel' ? Math.floor(k * 6) * 1.2 : k * 13,
      mode === 'cel' ? '#f7cca1' : '#303b35',
    );
  }
}

export function transition(c, mode, t) {
  const k = phase(t, 0.1, 0.86),
    cut = t > 0.5;
  backdrop(c, cut ? '#674552' : '#284a45', cut ? '#b37b71' : '#6f9483');
  if (['smear', 'lines', 'impact'].includes(mode)) {
    const x = 81 + 318 * k,
      f = pulse(t, 0.49, 0.09);
    path(
      c,
      [
        [48, 190],
        [432, 190],
      ],
      '#e3ebd67a',
      2,
    );
    if (mode === 'impact' && t > 0.49 && t < 0.53) {
      c.fillStyle = cream;
      c.fillRect(0, 0, W, H);
      dot(c, x, 141, 29, ink);
      return;
    }
    if (mode === 'smear') ellipse(c, x, 142, 21 + 58 * f, 21 - 8 * f, mint);
    else {
      dot(c, x, 143, 21, orange);
      if (mode === 'lines')
        for (let i = 0; i < 4; i++)
          path(
            c,
            [
              [x - 19, 118 + i * 16],
              [x - 31 - (23 + i * 13) * f, 118 + i * 16],
            ],
            mint,
            2,
          );
    }
    return;
  }
  if (mode === 'luma') {
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 16; j++) {
        const l = (i + j) / 23,
          on = k > l;
        c.fillStyle = on ? (i % 2 ? '#e0a873' : '#f4c79b') : l < 0.5 ? '#324a3c' : '#667964';
        c.fillRect(j * 30, i * 30, 30, 30);
      }
    text(c, k > 0.65 ? 'LIGHT AREAS' : 'DARK AREAS', 240, 139, 26, cream, 'center');
    return;
  }
  if (mode === 'match') {
    if (!cut) {
      dot(c, 240, 136, 59, orange);
      dot(c, 240, 136, 48, '#d97e56');
      path(
        c,
        [
          [201, 132],
          [279, 132],
        ],
        '#f3ad6a',
        5,
      );
    } else {
      dot(c, 240, 136, 59, '#c6dfa1');
      for (let i = 0; i < 6; i++) {
        let a = (i * Math.PI) / 3;
        path(
          c,
          [
            [240, 136],
            [240 + 57 * Math.cos(a), 136 + 57 * Math.sin(a)],
          ],
          '#4a6b50',
          2,
        );
      }
    }
    return;
  }
  if (mode === 'morph') {
    figure(c, 230 + 31 * k, 140, 1.5, k * 0.72, orange);
    c.save();
    c.globalAlpha = 0.24 * pulse(t, 0.5, 0.32);
    figure(c, 233 + 26 * k, 140, 1.5, (k - 0.1) * 0.61, cream);
    c.restore();
    progress(c, t, 235, ['POSE A', 'INTERPOLATED', 'POSE B']);
    return;
  }
  const effect = pulse(t, 0.5, 0.14);
  c.save();
  if (mode === 'whip' || mode === 'zoom') {
    if (mode === 'whip') {
      c.translate((cut ? 1 : -1) * 294 * effect ** 2, 0);
      c.filter = 'blur(' + Math.floor(effect * 12) + 'px)';
    } else {
      c.translate(240, 135);
      let z = 1 + effect * 2.7;
      c.scale(z, z);
      c.translate(-240, -135);
    }
  }
  for (let i = -5; i < 13; i++)
    path(
      c,
      [
        [i * 53, 0],
        [i * 53 - 107, 270],
      ],
      '#edead33b',
      4,
    );
  box(c, 172, 91, 136, 88, 15, cream);
  text(c, cut ? 'RESULT' : 'SETUP', 240, 134, 21, ink, 'center');
  c.restore();
  if (mode === 'wipe') {
    const x = 685 - 900 * phase(t, 0.19, 0.81);
    box(c, x - 205, 0, 410, 270, 0, '#172c27');
    path(
      c,
      [
        [x + 182, 0],
        [x + 182, 270],
      ],
      '#32504a',
      13,
    );
  }
  if (mode === 'flash' || mode === 'leak') {
    c.save();
    c.globalAlpha = mode === 'flash' ? 0.77 * pulse(t, 0.5, 0.055) : 0.9 * effect;
    c.fillStyle =
      mode === 'flash'
        ? '#fff4d4'
        : gradient(c, 0, 0, W, 0, [
            [0, '#f6a18600'],
            [0.56, '#f2ac7560'],
            [1, '#fff3ba'],
          ]);
    c.fillRect(0, 0, W, H);
    c.restore();
  }
}

function projection(c, t, mode) {
  const dx = Math.sin(t * 6) * 20,
    shift = 38 * phase(t, 0.12, 0.88);
  const pts = [
    [112 + dx, 72 + shift * 0.12],
    [360 + dx, 56 - shift * 0.11],
    [377 - dx * 0.43, 202 + shift * 0.2],
    [125 - dx * 0.45, 215 - shift * 0.11],
  ];
  path(c, pts, '#c1d3b180', 6, true, ink);
  const base = mode === 'replace' && t < 0.42 ? '#5f8e65' : '#dce6ca';
  const inside = pts.map(([x, y], i) => [x + (i === 0 || i === 3 ? 12 : -12), y + (i < 2 ? 11 : -11)]);
  path(c, inside, '#dce9c1', 2, true, base);
  const [a, b, d, e] = inside;
  if (mode === 'replace' && t < 0.42) text(c, 'PLATE', 241 + dx * 0.2, 132, 23, cream, 'center');
  else {
    for (let i = 0; i < 4; i++) {
      const q = 0.3 + i * 0.15;
      path(
        c,
        [
          [mix(a[0], e[0], q) + 22, mix(a[1], e[1], q)],
          [mix(b[0], d[0], q) - 23, mix(b[1], d[1], q)],
        ],
        '#62856a',
        i === 2 ? 8 : 3,
      );
    }
  }
  if (mode === 'track' || mode === 'pin')
    inside.forEach(([x, y], i) => {
      box(c, x - 4, y - 4, 8, 8, 2, mint);
      if (mode === 'pin') text(c, String(i + 1), x + (i % 2 ? 16 : -13), y - 12, 12, mint, 'center');
    });
  if (mode === 'holdout') {
    const x = 61 + 344 * phase(t, 0.15, 0.83);
    path(
      c,
      [
        [x - 72, 270],
        [x + 10, 145],
        [x + 31, 106],
      ],
      '#e4aa87',
      29,
    );
    c.save();
    c.setLineDash([3, 4]);
    path(
      c,
      [
        [x + 18, 209],
        [x + 43, 144],
        [x + 55, 110],
      ],
      mint,
      2,
    );
    c.restore();
  }
}
export function comp(c, mode, t) {
  backdrop(c, '#293d39', '#526f60');
  const k = phase(t, 0.08, 0.85);
  if (['track', 'pin', 'replace', 'holdout'].includes(mode)) {
    projection(c, t, mode);
    return;
  }
  if (mode === 'camera' || mode === 'ground') {
    const vanish = 240 + Math.sin(t * 6) * 47;
    for (let i = 0; i < 12; i++)
      path(
        c,
        [
          [vanish, 78],
          [i * 80 - 194, 269],
        ],
        '#dce8a64f',
        1,
      );
    for (let i = 0; i < 8; i++) {
      const y = 84 + i * i * 3;
      path(
        c,
        [
          [0, y],
          [480, y],
        ],
        '#dbefb557',
        1,
      );
    }
    const x = vanish + 45,
      y = 176;
    bottle(c, x, y - 38, 0.53);
    path(
      c,
      [
        [x + 16, y - 37],
        [x + 75, y - 65],
        [x + 129, y - 65],
      ],
      mint,
      2,
    );
    pill(c, mode === 'ground' ? 'GROUND PLANE' : 'TRACKED LABEL', x + 64, y - 90);
    return;
  }
  if (mode === 'lens') {
    for (let j = 0; j < 9; j++) {
      const pts = Array.from({ length: 41 }, (_, i) => {
        const x = 38 + i * 10;
        return [x, 49 + j * 22 + k * Math.sin((i / 40) * Math.PI) * (j < 4 ? -1 : 1) * 17];
      });
      path(c, pts, '#c8e0a478', 1.4);
    }
    const x = 315 + 80 * k;
    box(c, x - 33, 93, 65 - 20 * k, 70, 10, orange);
    text(c, 'LOGO', x - 8 * k, 129, 12, ink, 'center');
    return;
  }
  if (mode === 'occlusion') {
    bottle(c, 73 + 328 * k, 128, 0.68);
    box(c, 186, 44, 109, 190, 6, '#6e7965', cream);
    pill(c, 'FOREGROUND', 195, 55);
    return;
  }
  if (mode === 'waveform' || mode === 'scope') {
    const cols = ['#efbd79', '#91c68f', '#a4a4d7'];
    cols.forEach((col, i) => box(c, 56 + i * 43, 101, 43, 57, 4, col));
    box(c, 200, 43, 235, 178, 10, '#152a24', '#89a382');
    if (mode === 'scope') {
      const q = k * 1.6 + 1.2;
      c.beginPath();
      c.arc(317, 130, 70, 0, 2 * Math.PI);
      c.strokeStyle = '#6b8d77';
      c.stroke();
      path(
        c,
        [
          [247, 130],
          [387, 130],
        ],
        '#92a68767',
        1,
      );
      path(
        c,
        [
          [317, 60],
          [317, 200],
        ],
        '#92a68767',
        1,
      );
      for (let i = 0; i < 42; i++)
        dot(
          c,
          317 + Math.cos(q + i * 0.08) * i * 1.3,
          130 + Math.sin(q + i * 0.08) * i,
          1.4 + (i % 3) * 0.7,
          mint,
        );
    } else {
      for (let j = 0; j < 5; j++)
        path(
          c,
          [
            [219, 68 + j * 30],
            [419, 68 + j * 30],
          ],
          '#7eaa7b65',
          1,
        );
      for (let i = 0; i < 80; i++) {
        const x = 221 + i * 2.4,
          y = 159 - 37 * k - 22 * Math.floor(i / 28) + 4 * Math.sin(i);
        dot(c, x, y, 1.8, mint);
      }
    }
    return;
  }
  if (mode === 'match') {
    compare(c, 'Reference', 'Matched shot');
    bottle(c, 118, 138, 0.79, { color: '#e7ca9f' });
    bottle(c, 357, 138, 0.79, { color: k > 0.55 ? '#e7ca9f' : '#c0bdef' });
    return;
  }
  if (mode === 'garbage') {
    box(c, 68, 44, 345, 169, 9, '#6aa86c');
    figure(c, 244, 131, 1.12, 0, orange);
    box(c, 97, 83, 18, 96, 7, ink);
    box(c, 355, 71, 18, 104, 7, ink);
    c.save();
    c.setLineDash([6, 4]);
    path(
      c,
      [
        [163, 55],
        [309, 55],
        [329, 201],
        [148, 200],
      ],
      cream,
      2,
      true,
      k > 0.52 ? '#243a2f42' : null,
    );
    c.restore();
    if (k > 0.58) {
      box(c, 68, 44, 75, 169, 8, '#293d39');
      box(c, 330, 44, 83, 169, 8, '#293d39');
    }
    return;
  }
  compare(c, 'Before', 'Adjusted');
  [0, 1].forEach((i) => {
    const x = 120 + i * 240;
    const adjusted = i === 1 && k > 0.44;
    if (mode === 'grain') {
      box(c, x - 64, 72, 128, 125, 11, '#8b9c7a');
      for (let j = 0; j < 300; j++) {
        let xx = x - 60 + ((j * 79) % 120),
          y = 77 + ((j * 53) % 113);
        if ((i === 0 && xx > x) || (i === 1 && adjusted)) dot(c, xx, y, 0.65, '#d2dbafad');
      }
      path(
        c,
        [
          [x, 76],
          [x, 194],
        ],
        '#dee9be63',
        1,
      );
    } else {
      if (mode === 'feather' && adjusted) c.filter = 'blur(4px)';
      if (mode === 'spill' && !adjusted) {
        c.shadowColor = '#f0ff76';
        c.shadowBlur = 12;
      }
      if (mode === 'premult' && !adjusted) {
        c.shadowColor = cream;
        c.shadowBlur = 8;
      }
      bottle(c, x, 135, 0.77, { rim: mode === 'spill' && !adjusted ? 1 : 0 });
      c.filter = 'none';
      c.shadowBlur = 0;
    }
  });
}
