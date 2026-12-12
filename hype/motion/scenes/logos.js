scenes.logos = ({
  c,
  id,
  t,
  u,
  H,
  X,
  Y,
  S,
  rect,
  fill,
  disk,
  poly,
  lin,
  type,
  shadow,
  ball,
  landscape,
  pi,
  a,
  p,
  ink,
  white,
  lime,
  orange,
  mix,
  mod,
  hold,
  seq,
  scene,
  mask,
  line,
  ring,
  box,
  glow,
  fade,
  star,
}) => {
  const ivory = '#f7f4e9';
  switch (id) {
    case 'grid-lockup': {
      fill(ivory);
      scene(() => {
        const unit = 51 + u * 36,
          k = hold(0.11, 0.5, 0.865),
          word = hold(0.465, 0.68, 0.85),
          guide = 1 - ease(t, 0.52, 0.73) + ease(t, 0.87, 1);
        local(c, -157 * word, 0, 0, () => {
          fade(guide, () => {
            for (let i = -10; i <= 10; i++) {
              const v = i * unit;
              line(
                [
                  [v, -530],
                  [v, 530],
                ],
                i % 2 ? '#3640cb59' : '#204cb62d',
                1,
              );
              line(
                [
                  [-1100, v],
                  [1100, v],
                ],
                i % 2 ? '#3640cb59' : '#204cb62d',
                1,
              );
              if (abs(i) <= 2)
                for (let j = -2; j <= 2; j++) {
                  line(
                    [
                      [v - 4, j * unit],
                      [v + 4, j * unit],
                    ],
                    '#3742ce',
                    1.25,
                  );
                  line(
                    [
                      [v, j * unit - 4],
                      [v, j * unit + 4],
                    ],
                    '#3742ce',
                    1.25,
                  );
                }
            }
            ring(0, 0, unit * 1.415, '#17238a77', 1.3);
          });
          for (let i = 0; i < 4; i++) {
            local(c, 0, 0, (i * pi) / 2, () => {
              const d = (1 - k) * (unit * 2.4 + 18);
              c.fillStyle = ['#1533e7', '#4553fe', '#1931b9', '#123ade'][i];
              c.beginPath();
              c.moveTo(-unit - 3 - d, -unit - 3 - d * 0.3);
              c.lineTo(-3 - d, -unit - 3 - d * 0.3);
              c.lineTo(-3 - d, -3 - d * 0.3);
              c.bezierCurveTo(
                -3 - 0.57 * unit - d,
                -3 - d * 0.3,
                -unit - 3 - d,
                -0.45 * unit - 3 - d * 0.3,
                -unit - 3 - d,
                -unit - 3 - d * 0.3,
              );
              c.closePath();
              c.fill();
            });
          }
        });
        mask(-51, -82, word * 295, 166, () => type('Forma', 98, 0, 122, '#192785', 850, 285));
      });
      break;
    }
    case 'spark-construction': {
      fill('#151520');
      scene(() => {
        const reach = 93 + 92 * u;
        glow(0, 0, 292, '255,69,19', 0.18 + 0.17 * p);
        for (let j = 0; j < 16; j++) {
          const long = j % 2 === 1;
          const k = hold(0.1 + (long ? 0.195 : 0), 0.5 + (long ? 0.14 : 0), 0.83);
          const gap = (1 - k) * reach;
          local(c, 0, 0, (tau * j) / 16 + (1 - k) * 0.29, () => {
            const h = (long ? 172 : 118) * (0.67 + 0.33 * k);
            const color = lin(
              gap,
              0,
              gap + h,
              0,
              '#fffcdd',
              long ? '#ff7d31' : '#ffba60',
              long ? '#fa411f' : '#ff7b26',
            );
            poly(
              [
                [gap - 1, 0],
                [gap + 0.87 * h, -16],
                [gap + h, 0],
                [gap + 0.87 * h, 16],
              ],
              color,
            );
          });
        }
        if (t > 0.46) fade(hold(0.52, 0.62, 0.81), () => glow(0, 0, 108, '255,248,188', 0.64));
      });
      break;
    }
    case 'loop-monogram': {
      fill('#12112a');
      scene(() => {
        const thickness = 32 + u * 47;
        const steps = [
          [
            [-219, 114],
            [-196, -37],
            [-139, -245],
            [-83, -76],
          ],
          [
            [-83, -76],
            [-19, 126],
            [22, 111],
            [78, -79],
          ],
          [
            [78, -79],
            [138, -244],
            [182, -53],
            [223, 117],
          ],
        ];
        const path = ([b, d, e, f], h) =>
          seq(55, (_, k) => {
            const v = k * h,
              w = 1 - v;
            return [0, 1].map(
              (i) => b[i] * w ** 3 + 3 * d[i] * v * w * w + 3 * e[i] * v * v * w + f[i] * v ** 3,
            );
          });
        const k = hold(0.005, 0.78, 0.87) * 3;
        const col = [
          lin(-200, 94, -80, -130, '#5a5bff', '#9a83ff', '#d5d4ff'),
          lin(-88, -100, 59, 118, '#37208b', '#5b35d5', '#9070ff'),
          lin(110, -134, 171, 122, '#f4fbff', '#a18bff', '#545ff6'),
        ];
        const ribbon = (i) => {
          if (k < i) return;
          const h = clamp(k - i),
            pts = path(steps[i], h);
          line(pts, col[i], thickness);
          line(
            pts.map(([x, y]) => [x - 6, y - 4]),
            '#eee9ff5e',
            2.5,
          );
        };
        ribbon(1);
        ribbon(0);
        ribbon(2);
        if (k > 0 && k < 3) {
          const step = Math.floor(k);
          const [x, y] = path(steps[step], mod(k)).pop();
          disk(x, y, thickness / 2, col[step]);
          ring(x, y, thickness * 0.3, '#ffffff55', 2);
        }
      });
      break;
    }
    case 'stamp-mark': {
      fill('#f2ecdc');
      scene(() => {
        const wax = '#bd3228',
          hit = ease(t, 0.06, 0.35),
          rebound = ease(t, 0.46, 0.77),
          force = sin(pi * phase(t, 0.286, 0.49));
        const alpha = hold(0.29, 0.39, 0.87);
        fade(alpha, () => {
          const r = 125 + u * 24;
          ring(0, 12, r, wax, 10);
          ring(0, 12, r - 17, wax, 3);
          type('PROOF', 0, 13, 66, wax, 945, 2 * r - 51);
          for (const sign of [-1, 1]) {
            star(0, 12 + 65 * sign, 22, 0.43, 5, wax, -pi / 2);
            for (const k of [-1, 1]) disk(k * 47, 12 + 65 * sign, 4, wax);
          }
          c.drawImage(grainLayer('stamp', 345, 345, 13500, ['#f2ecdc', '#f4efe2ba'], 1.65), -165, -168);
        });
        const y = -219 * (1 - hit) - 474 * rebound + 12;
        const x = 98 * (1 - hit) - 149 * rebound;
        const r = 159 * (1 + force * (0.04 + 0.16 * u));
        fade(1 - ease(t, 0.64, 0.81) + ease(t, 0.9, 1), () => {
          shadow(x + 7, y + 36 + 48 * (1 - hit + rebound), r * 1.34, 128, 0.46);
          local(
            c,
            x,
            y + 255 * ease(t, 0.9, 1),
            0.42 * (1 - hit) - 0.23 * rebound,
            () => {
              const g = lin(-r, 0, r, 0, '#1c1619', '#524242', '#1a191c', '#161517', '#0a0708');
              disk(0, 0, r, '#422021', r * 0.72);
              disk(0, -22, r, g, r * 0.73);
              disk(0, -41, r, '#2e2a2a', r * 0.7);
              rect(-52, -127, 104, 99, g);
              ball(0, -129, 94, ['#a48872', '#674137', '#341e19', '#190f11', '#3e2b25']);
            },
            1,
            1 - force * u * 0.21,
          );
        });
      });
      break;
    }
    case 'logo-shutter': {
      fill(ivory);
      const rise = hold(0.11, 0.42, 0.92),
        open = hold(0.235, 0.79, 0.85),
        gap = (X + 65) * Math.pow(open, 1.22 - 0.66 * u);
      const h = mix(132, 737, rise) * S;
      mask(X - gap, 0, 2 * gap, H, () => landscape(-440 * t));
      for (const sign of [-1, 1]) box(X + sign * (gap + 33 * S) - 23 * S, Y - h / 2, 46 * S, h, 6 * S, ink);
      break;
    }
    case 'dot-to-word': {
      fill('#f6eecf');
      scene(() => {
        const step = hold(0.12, 0.5, 0.88),
          jump = hold(0.28, 0.54, 0.85),
          settle = hold(0.47, 0.733, 0.86);
        const x = -345 + step * 192,
          y = 107 - 216 * jump - (15 + u * 79) * sin(pi * phase(t, 0.28, 0.56));
        fade(1 - step, () =>
          line(
            [
              [-344, 136],
              [280, 136],
            ],
            '#2727403d',
            2,
          ),
        );
        fade(hold(0.29, 0.53, 0.86), () => box(-178, -58, 50, 190, 7, ink));
        mask(-119, -164, 410, 334, () => type('nka', 66 - (1 - settle) * 390, 20, 281, ink, 850, 359));
        disk(x, y, 29, orange);
        if (t < 0.52) ring(x, y, 17, '#ffddab', 3, t * 20, t * 20 + pi * 0.79);
      });
      break;
    }
    case 'orbit-lock': {
      fill('#2f2183');
      scene(() => {
        const lock = hold(0.13, 0.68, 0.85),
          reveal = hold(0.48, 0.74, 0.85);
        const scale = 42 + (0.42 + 0.58 * u) * 166 * (1 - lock);
        local(c, -169 * reveal, 0, 0, () => {
          for (let i = 0; i < 3; i++) {
            const b = (i * tau) / 3 - pi / 2 - tau * (1 - lock) * 1.09 - 0.45 * (1 - lock) * cos(a);
            const r = scale + (i - 1) * (1 - lock) * 31;
            fade(1 - lock, () => ring(0, 0, r, '#d0c9ff47', 1.5));
            disk(cos(b) * r, sin(b) * r, 33, ['#baffce', '#fec264', '#ff774d'][i]);
          }
        });
        mask(-77, -72, 336 * reveal, 144, () => type('Trio', 68, 0, 161, white, 825, 275));
      });
      break;
    }
    case 'outline-fill': {
      fill('#101214');
      scene(() => {
        const q = hold(0.015, 0.54, 0.91),
          rise = hold(0.55, 0.79, 0.84);
        const pts = [
          [0, 179],
          [-192, -148],
          [-94, -148],
          [0, 17],
          [94, -148],
          [192, -148],
          [0, 179],
        ];
        const w = 3 + 19 * u;
        c.save();
        c.lineJoin = 'miter';
        const path = new Path2D();
        for (const [x, y] of pts) path.lineTo(x, y);
        const length = pts.slice(1).reduce((s, [x, y], j) => s + Math.hypot(x - pts[j][0], y - pts[j][1]), 0);
        c.setLineDash([q * length, length + 20]);
        c.lineWidth = w;
        c.strokeStyle = lime;
        c.stroke(path);
        c.restore();
        clipShape(c, pts, () => rect(-231, 199 - 400 * rise, 462, 400 * rise, lime));
      });
      break;
    }
    case 'negative-space': {
      fill('#fff5dc');
      scene(() => {
        const k = hold(0.05, 0.595, 0.84),
          gap = (1 - k) * (67 + u * 108);
        for (const dir of [-1, 1]) {
          const contour = [
            [-220, 0],
            [-126, 0],
            [-126, 28],
            [20, 28],
            [20, 86],
            [128, 0],
            [220, 0],
            [220, 145],
            [-220, 145],
          ];
          poly(
            contour.map(([x, y]) => [x, dir * (y + gap)]),
            dir > 0 ? '#ec4419' : '#17171a',
          );
        }
      });
      break;
    }
    case 'tile-logo': {
      fill('#132b8f');
      const pattern = [
        '00111100',
        '01111110',
        '11100011',
        '11001111',
        '11001111',
        '11100011',
        '01111110',
        '00111100',
      ];
      scene(() => {
        for (let j = 0; j < 64; j++) {
          const row = j >> 3,
            col = j % 8;
          if (pattern[row][col] === '0') continue;
          const x = (col - 3.5) * 45,
            y = (row - 3.5) * 45;
          const delay = 0.04 + (0.338 * Math.hypot(x, y)) / 194;
          const k = 1 - hold(delay, delay + 0.312, 0.85);
          const b = rand(j) * tau;
          const d = k * (36 + 145 * u);
          local(
            c,
            x + cos(b) * d,
            y + sin(b) * d,
            k * (b - pi) * 0.65,
            () => {
              rect(-23, -23, 46, 46, col < 4 ? '#b2f7e4' : '#fffcd8');
            },
            Math.max(0.05, abs(cos(k * (j % 2 ? 3.98 : 1.42)))),
            1,
          );
        }
      });
      break;
    }
  }
};
