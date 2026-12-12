scenes.generative = ({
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
  radial,
  shadow,
  pi,
  a,
  p,
  ink,
  white,
  orange,
  blue,
  mix,
  mod,
  hold,
  seq,
  scene,
  line,
  ring,
  glow,
  fade,
  strokeHue,
  rot3,
  project,
}) => {
  const tiny = c.canvas.width < 250;
  switch (id) {
    case 'harmonic-orb': {
      fill(radial(X, Y, 478, '#1c1447', '#090520', '#03030e'));
      scene(() => {
        const n = tiny ? 40 : 84;
        const curves = [];
        const color = paletteRamp([
          '#24a3fe',
          '#55d9f7',
          '#a0ffe9',
          '#f9eeed',
          '#feadf9',
          '#aa72ff',
          '#5360f8',
        ]);
        glow(0, 0, 263, '93,58,218', 0.2);
        shadow(0, 236, 200, 19, 0.37);
        for (let i = 0; i < n; i++) {
          const v = i / n,
            phi = -pi / 2 + pi * v;
          const amp = 12 + u * 39;
          const pts = seq(tiny ? 68 : 146, (_, w) => {
            const b = tau * w,
              z = cos(phi);
            const r =
              157 +
              amp * z * (0.63 * sin(4 * b + 5 * phi + a) + 0.6 * cos(2 * b - 8 * phi - a)) +
              0.15 * amp * sin(6 * phi - a);
            return rot3(
              [r * cos(b) * z, r * sin(phi), r * sin(b) * z],
              0.47 * sin(a),
              a,
              0.6 + 0.34 * cos(a),
            );
          });
          curves.push({
            v,
            front: pts.slice(0, Math.floor(pts.length / 2) + 1),
            back: pts.slice(Math.floor(pts.length / 2)),
          });
        }
        c.globalCompositeOperation = 'lighter';
        for (const { v, front, back } of curves) {
          const col = color(v);
          for (const segment of [front, back]) {
            let path = [],
              bright = segment[0][2] >= 0;
            const stroke = () => {
              if (path.length < 2) return;
              fade(bright ? 0.74 : 0.21, () => line(path, col, bright ? 1.98 : 1.5));
            };
            for (const pt of segment) {
              const b = pt[2] >= 0,
                xy = project(pt);
              path.push(xy);
              if (bright !== b) {
                stroke();
                path = [xy];
                bright = b;
              }
            }
            stroke();
          }
        }
      });
      break;
    }
    case 'rosette-trace': {
      fill('#fff3d9');
      scene(() => {
        const v = hold(0, 0.806, 0.89),
          r = (208 * 4) / 13,
          l = r * (0.27 + u * 0.91);
        const pos = (k) => {
          const b = k * 8 * pi - pi / 2;
          const x = (208 - r) * cos(b),
            y = (208 - r) * sin(b);
          return { center: [x, y], tip: [x + l * cos(-2.25 * b), y + l * sin(-2.25 * b)] };
        };
        const { center, tip } = pos(v);
        ring(0, 0, 208, '#c6b5a7', 2);
        for (let j = 0; j < 52; j++) {
          const q = (j * tau) / 52;
          disk(cos(q) * 222, sin(q) * 222, j % 4 === 0 ? 2 : 1.4, '#988366');
        }
        line(
          seq(Math.floor(860 * v) + 2, (_, q) => pos(q * v).tip),
          '#ed5031',
          3.8,
        );
        fade(1 - ease(t, 0.763, 0.827) + ease(t, 0.91, 1), () => {
          disk(...center, r, '#4d519e0b');
          ring(...center, r, blue, 2.2);
          line([center, tip], blue, 2);
          disk(...center, 4, blue);
          disk(...tip, 8, blue);
        });
      });
      break;
    }
    case 'sunflower': {
      fill('#0c2117');
      scene(() => {
        const q = hold(0.002, 0.768, 0.855),
          n = tiny ? 368 : 850;
        const scale = Math.sqrt(850 / n);
        const color = paletteRamp(['#fff5a5', '#ffe048', '#d9fb65', '#8cd760', '#3eb594']);
        for (let i = 0; i < q * n; i++) {
          const v = i / n,
            b = i * (pi * (3 - Math.sqrt(5)) + 0.015 * (u - 0.64)) + a * 0.09;
          const k = clamp((q - v) * 16),
            r = (216 + (1 - k) * 70) * Math.sqrt(v);
          local(c, cos(b) * r, sin(b) * r, b, () => {
            const s = scale * (3.1 + v * 2.99) * k;
            disk(0, 0, s * 1.16, color(v), s * 0.79);
            disk(-1, -s * 0.26, s * 0.56, '#fffdc633', s * 0.22);
          });
        }
      });
      break;
    }
    case 'cell-mosaic': {
      fill('#261523');
      scene(() => {
        // Intersect each cell with the perpendicular bisectors of its neighbors.
        const cols = ['#ff6e3f', '#ffd54e', '#9134b2', '#3441ba', '#ef5366', '#fff1c4', '#3e948b', '#9ecff3'];
        const d = 16 + 43 * u;
        const sites = seq(65, (i) => {
          const k = rand(i + 6),
            b = a + k * tau;
          return [
            ((i % 13) - 6) * 119 + (rand(i * 2) - 0.5) * 92 + d * cos(b),
            (Math.floor(i / 13) - 2) * 137 + (rand(i * 4) - 0.5) * 74 + d * sin(b),
          ];
        });
        for (const [i, [x, y]] of sites.entries()) {
          let cell = [
            [-2000, -600],
            [2000, -600],
            [2000, 600],
            [-2000, 600],
          ];
          for (const [j, [xx, yy]] of sites.entries()) {
            if (i === j) continue;
            const side = ([px, py]) => (px - (x + xx) / 2) * (xx - x) + (py - (y + yy) / 2) * (yy - y);
            const next = [];
            for (let k = 0; k < cell.length; k++) {
              const A = cell[k],
                B = cell[(k + 1) % cell.length],
                lhs = side(A),
                rhs = side(B);
              if (lhs <= 0) next.push(A);
              if (lhs > 0 !== rhs > 0) {
                const q = lhs / (lhs - rhs);
                next.push([mix(A[0], B[0], q), mix(A[1], B[1], q)]);
              }
            }
            cell = next;
          }
          if (cell.length) {
            poly(cell, cols[Math.floor(rand(i + 45) * cols.length)]);
            line([...cell, cell[0]], '#221e26', 3);
            disk(x, y, 5.25, '#221e26');
          }
        }
      });
      break;
    }
    case 'magnet-lines': {
      fill('#070a18');
      scene(() => {
        const sep = 73 + (65 + 100 * u) * p;
        const pos = (q, v) => {
          const outer = sin(pi * q),
            g = pi * (q - 0.5);
          return [sep * sin(g) * (1 + (1.17 + 0.14 * p) * v * v * outer), (189 + 32 * p) * outer * v];
        };
        glow(-sep, 0, 174, '12,133,255', 0.64);
        glow(sep, 0, 174, '255,108,47', 0.6);
        const grad = lin(-sep, 0, sep, 0, '#5fafff', '#d0d8ff', '#ffc687');
        for (let i = -20; i <= 20; i++) {
          const v = i / 20;
          fade(0.5 + 0.19 * sin(v * 31 - a), () =>
            line(
              seq(88, (_, q) => pos(q, v)),
              grad,
              1.48,
            ),
          );
          const q = mod(t * 2 + rand(i + 1));
          disk(...pos(q, v), 2.7, white);
        }
        for (const sign of [-1, 1]) {
          const x = sign * sep;
          disk(x, 0, 21, white);
          ring(x, 0, 30, sign < 0 ? '#1c9bfe' : orange, 3);
          line(
            [
              [x - 8, 0],
              [x + 8, 0],
            ],
            ink,
            3.2,
          );
          if (sign === 1)
            line(
              [
                [x, -8],
                [x, 8],
              ],
              ink,
              3.2,
            );
        }
      });
      break;
    }
    case 'dune-mesh': {
      fill(lin(0, 0, 0, H, '#08091f', '#311550', '#8f3e86', '#211032', '#090d1e'));
      scene(() => {
        disk(0, -92, 103, lin(0, -202, 0, 4, '#ffda86', '#ff456e'));
        for (let i = 0; i < 6; i++) rect(-107, -107 + 15 * i, 214, 1 + i, '#702357');
        const pts = (v, z) => {
          const k = 1 / (1.9 - z * 1.31);
          const height =
            (46 + u * 93) *
            (0.51 * sin(3.8 * v + z * 8.8 - a) +
              0.36 * sin(z * 6.4 - a + 2.8 * v * v) +
              0.31 * cos(v * 4 - z * 5 + a));
          return [740 * v * k, (-71 + z * 242 - height) * k];
        };
        const n = tiny ? 19 : 38;
        for (let j = 0; j <= n; j++) {
          const depth = (j / n) * 1.12;
          const row = seq(53, (_, q) => pts((q - 0.5) * 4.32, depth));
          poly([...row, [2300, 810], [-2300, 810]], '#150e29');
          line(row, strokeHue(306 - depth * 122, 39 + depth * 32), 1 + depth);
          for (let i = 0; i < row.length; i++)
            line([row[i], pts((i / 52 - 0.5) * 4.32, depth + 1.12 / n)], '#c282fa8f', 1.4);
        }
      });
      break;
    }
    case 'branch-growth': {
      fill('#eff4e9');
      scene(() => {
        const k = hold(0.003, 0.832, 0.87) * 8.5;
        const shoot = (x, y, b, h, n, index) => {
          const part = clamp(k - n);
          if (!part) return;
          const dx = x + h * part * cos(b),
            dy = y + h * part * sin(b);
          line(
            [
              [x, y],
              [dx, dy],
            ],
            n < 4 ? '#164032' : '#507f42',
            15 * 0.736 ** n,
          );
          if (n === 6) {
            const size = 6 * clamp(k - 7 - rand(index) * 0.52);
            if (size > 0) disk(dx, dy, size, index % 3 ? '#fc613d' : '#ffa52e');
            return;
          }
          const spread = 0.235 + u * 0.59;
          for (const dir of [-1, 1])
            shoot(
              dx,
              dy,
              b + dir * spread * (0.88 + 0.22 * rand(index)),
              h * (0.705 + 0.056 * rand(index + dir)),
              n + 1,
              index * 2 + (dir === 1 ? 1 : 0),
            );
        };
        shoot(0, 195, -pi / 2, 128, 0, 1);
        line(
          [
            [-138, 196],
            [138, 196],
          ],
          '#163d2b',
          3,
        );
      });
      break;
    }
    case 'pendulum-plot': {
      fill('#061e20');
      scene(() => {
        for (let i = -6; i <= 6; i++)
          line(
            [
              [i * 51, -203],
              [i * 51, 203],
            ],
            '#b1fdff17',
            1,
          );
        for (let j = -4; j <= 4; j++)
          line(
            [
              [-304, j * 51],
              [304, j * 51],
            ],
            '#b1fdff17',
            1,
          );
        const repeats = 2 + Math.round(u * 4);
        const pos = (q) => [254 * sin(q * tau * repeats * 2), 174 * sin(q * tau * ((repeats + 1) * 2 + 1))];
        const head = pos(t);
        c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 65; i++) {
          const f = (i / 65) * Math.min(0.53, t),
            thick = 1 - i / 65;
          const pts = seq(17, (_, k) => pos(t - f - (k * Math.min(0.53, t)) / 65));
          fade(0.39 * thick, () => line(pts, '#36f692', 6));
          fade(0.52 + 0.35 * thick, () => line(pts, '#85ffc7', 2.2));
        }
        glow(...head, 43, '57,252,169', 0.62);
        disk(...head, 6, white);
      });
      break;
    }
    case 'recursive-door': {
      fill('#180c33');
      scene(() => {
        const q = 2.3,
          twist = 0.035 + u * 0.43;
        for (let i = -3; i <= 9; i++) {
          const d = t - i,
            scale = q ** d;
          local(
            c,
            0,
            0,
            twist * d,
            () => {
              const b = lin(-204, -188, 278, 226, '#352c9a', '#ad73ff', '#ff9c7b', '#2f2561');
              rect(-308, -214, 616, 428, b);
              rect(-282, -188, 564, 376, '#171234');
              poly(
                [
                  [-282, -188],
                  [282, -188],
                  [0, 0],
                ],
                '#302462',
              );
              poly(
                [
                  [-282, 188],
                  [282, 188],
                  [0, 0],
                ],
                '#52376c',
              );
              line(
                [
                  [-272, 159],
                  [272, 159],
                ],
                '#ffdbaf',
                2.6,
              );
            },
            scale,
          );
        }
      });
      break;
    }
    case 'woven-noise': {
      fill(radial(X, Y + 48, Math.max(X, 520), '#291331', '#0f091c', '#060616'));
      const ramp = paletteRamp(['#ff8549', '#ff426c', '#ffaae1', '#d98dff', '#9a5cff', '#4265ff', '#27cdfa']);
      scene(() => {
        const width = Math.max(826, X / S + 20),
          n = tiny ? 54 : 116;
        c.globalCompositeOperation = 'lighter';
        for (let j = 0; j < n; j++) {
          const v = j / n - 0.5;
          const pts = seq(145, (_, q) => {
            const x = width * (q * 2 - 1);
            const angle = x * 0.007 - a;
            const y =
              83 * sin(x * 0.0043 + a) +
              sin(angle * 0.61 + 0.61 * a) * v * 198 +
              (0.18 + u) * 85 * sin(angle + v * 4) * sin(x * 0.003 + v * 2 - a);
            return [x, y];
          });
          const col = ramp(j / n);
          fade(0.038, () => line(pts, col, 13));
          fade(0.512, () => line(pts, col, 1.62));
        }
      });
      break;
    }
  }
};
