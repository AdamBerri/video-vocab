scenes.mechanics = ({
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
  pi,
  a,
  p,
  ink,
  white,
  lime,
  orange,
  blue,
  mix,
  mod,
  hold,
  seq,
  scene,
  mask,
  line,
  ring,
  box,
  fade,
}) => {
  const ivory = '#f4f0e5',
    steel = '#b8bfc3',
    yellow = '#ffbe3b',
    night = '#12131d';
  const pin = (x, y, r = 13) => {
    disk(x, y, r + 1, ink);
    disk(x, y, r, lin(x - r, y - r, x + r, y + r, '#fff', '#c4c5cd', '#696a76'));
    disk(x, y, r * 0.41, '#37393e');
  };
  const arm = (left, right, color = steel, w = 26) => {
    line([left, right], '#10111c', w + 5);
    line([left, right], color, w);
    line([left, right], '#ffffff33', w * 0.38);
    pin(...left, w * 0.47);
    pin(...right, w * 0.47);
  };
  const gear = (x, y, r, n, b, col, mark) => {
    local(c, x, y, b, () => {
      const pitch = tau / n,
        tooth = 0.155 * pitch * r;
      const pts = [];
      for (let i = 0; i < n; i++) {
        for (const [angle, h] of [
          [-0.5, -1.15],
          [-0.32, -1.15],
          [-0.17, 1],
          [0.17, 1],
          [0.32, -1.15],
        ]) {
          const theta = (i + angle) * pitch;
          pts.push([cos(theta) * (r + tooth * h), sin(theta) * (r + tooth * h)]);
        }
      }
      poly(pts, col);
      line([...pts, pts[0]], ink, 2);
      ring(0, 0, r * 0.68, '#ffffff70', 3);
      for (let j = 0; j < 6; j++)
        disk(cos((j * pi) / 3) * r * 0.48, sin((j * pi) / 3) * r * 0.48, r * 0.118, night);
      if (mark)
        poly(
          [
            [r - 17, -7],
            [r + tooth, -0.17 * pitch * r],
            [r + tooth, 0.17 * pitch * r],
            [r - 17, 7],
          ],
          mark,
        );
      pin(0, 0, r * 0.16);
    });
  };
  switch (id) {
    case 'gear-mesh': {
      fill(night);
      scene(() => {
        const turns = 1 + Math.floor(2.99 * u),
          b = tau * (0.35 * ease(t, 0, 0.5) + (turns - 0.35) * ease(t, 0.5, 1) - 0.284);
        gear(-84, 0, 162, 24, b, '#ece8d7', orange);
        gear(159, 0, 81, 12, pi - pi / 12 - 2 * b, '#5474ff', white);
      });
      break;
    }
    case 'flip-clock': {
      fill(lin(0, 0, 0, H, '#1c1717', '#392f29'));
      scene(() => {
        shadow(0, 167, 333, 67, 0.89);
        box(-318, -151, 636, 302, 26, '#141317');
        const q = hold(0.24 + 0.18 * u, 0.698 - 0.18 * u, 0.885);
        for (let i = 0; i < 4; i++) {
          const x = -298 + i * 153;
          const before = [1, 2, 0, 8][i],
            after = i === 3 ? 9 : before;
          const panel = (n, upper) => {
            mask(x - 1, upper ? -135 : 2, 142, 133, () => {
              box(x, -132, 140, 264, 15, lin(0, -132, 2, 132, '#474647', '#28282a', '#404043'));
              type(String(n), x + 68, -5, 255, white, 690, 127);
            });
          };
          panel(after, true);
          panel(before, false);
          if (i === 3) {
            const top = q < 0.5,
              scale = Math.max(0.008, abs(cos(q * pi)));
            local(
              c,
              0,
              0,
              0,
              () => {
                panel(top ? before : after, top);
                fade(1 - scale, () => rect(x, top ? -132 : 2, 140, 130, '#000000bc'));
              },
              1,
              scale,
            );
          }
          box(x + 1, -3, 138, 6, 1, '#0e0d10');
          for (const xx of [x + 3, x + 129]) box(xx, -10, 8, 20, 3, '#121216');
        }
      });
      break;
    }
    case 'scissor-lift': {
      fill('#f0ede6');
      scene(() => {
        const k = hold(0.083, 0.718, 0.856),
          h = 45 + (62 + 67 * u) * k;
        const dx = Math.sqrt(257 ** 2 - h ** 2) / 2;
        const y = 159 - 2 * h;
        shadow(0, 190, 304, 32, 0.22);
        box(-216, 147, 432, 39, 8, '#36363c');
        box(-174, 154, 348, 9, 5, ink);
        for (let j = 0; j < 2; j++) {
          const y0 = 159 - j * h;
          arm([-dx, y0], [dx, y0 - h], '#5f5d68', 19);
          arm([dx, y0], [-dx, y0 - h], orange, 19);
          pin(0, y0 - h / 2, 10);
        }
        box(-181, y - 23, 362, 23, 5, ink);
        box(-87, y - 94, 174, 72, 5, yellow);
        rect(-14, y - 94, 28, 72, '#ffda77');
        rect(39, y - 58, 36, 21, white);
      });
      break;
    }
    case 'crank-slider': {
      fill('#161b25');
      scene(() => {
        const r = 53 + 76 * u,
          length = 306;
        const q = [-151 + r * cos(a), r * sin(a)];
        const x = q[0] + Math.sqrt(length * length - q[1] * q[1]);
        for (const dy of [-53, 53]) box(-9, dy - 7, 359, 14, 5, steel);
        disk(-151, 0, r + 39, '#2c313f');
        ring(-151, 0, r + 36, '#838896', 5);
        c.setLineDash([7, 8]);
        ring(-151, 0, r, '#e9f8ff90', 2);
        c.setLineDash([]);
        pin(-151, 0, 31);
        box(x - 50, -45, 100, 90, 8, '#ff6c33');
        arm(q, [x, 0], '#f4f1d8', 23);
        pin(...q, 17);
      });
      break;
    }
    case 'belt-feed': {
      fill(ivory);
      scene(() => {
        const l = 397,
          r = 100,
          P = 2 * l + 2 * r * pi;
        const get = (d) => {
          const p = mod(d / P) * P;
          if (p < l) return [-l / 2 + p, -r, 0];
          if (p < l + pi * r) {
            const b = (p - l) / r;
            return [l / 2 + r * sin(b), -r * cos(b), b];
          }
          if (p < 2 * l + pi * r) return [l / 2 - (p - l - pi * r), r, pi];
          const b = (p - 2 * l - pi * r) / r;
          return [-l / 2 - r * sin(b), r * cos(b), pi + b];
        };
        for (const dir of [-1, 1]) {
          const x = (dir * l) / 2;
          disk(x, 0, r - 12, '#d7d5ca');
          local(c, x, 0, (t * P) / r, () => {
            for (let j = 0; j < 6; j++) {
              const b = (j * tau) / 6;
              line(
                [
                  [0, 0],
                  [63 * cos(b), 63 * sin(b)],
                ],
                '#929195',
                16,
              );
            }
            pin(0, 0, 24);
          });
        }
        const row = seq(181, (_, q) => get(q * P).slice(0, 2));
        line(row, ink, 12);
        const count = 7 + Math.floor(8 * (1 - u));
        for (let j = 0; j < count; j++) {
          const [x, y, b] = get(P * (j / count + t - 0.077));
          local(c, x, y, b, () => {
            box(-33, -51, 66, 45, 7, j === 0 ? orange : '#2544c8');
            rect(-22, -44, 29, 6, white);
          });
        }
      });
      break;
    }
    case 'rack-pinion': {
      fill(night);
      scene(() => {
        const k = hold(0.082, 0.735, 0.853),
          r = 115,
          n = 20,
          pitch = (tau * r) / n;
        const distance = (k - 0.5) * (174 + u * 226);
        const teeth = [];
        for (let j = -28; j <= 28; j++) {
          const x = (j + 0.5) * pitch + distance;
          for (const [v, h] of [
            [-0.5, 5.9],
            [-0.32, 5.9],
            [-0.17, -5.45],
            [0.17, -5.45],
            [0.32, 5.9],
          ])
            teeth.push([x + v * pitch, 44 + h]);
        }
        poly([...teeth, [1224, 126], [-1224, 126]], '#6e747f');
        gear(0, -71, r, n, -distance / r, '#e6e5de');
        for (let j = -24; j <= 24; j++) rect(j * pitch + distance - 1, 108, 2, 14, '#b2b6c0');
        box(distance - 14, 53, 28, 71, 5, yellow);
        rect(-655, 130, 1310, 9, '#9499a4');
      });
      break;
    }
    case 'pulley': {
      fill('#ecede3');
      scene(() => {
        const dy = (0.5 - hold(0.103, 0.802, 0.864)) * (122 + u * 78),
          r = 75,
          y = -149;
        rect(-18, -381, 36, 289, '#37373f');
        local(c, 0, y, -dy / r, () => {
          disk(0, 0, r, '#ff6444');
          ring(0, 0, r - 11, '#bf341a', 5);
          pin(0, 0, 24);
          for (let j = 0; j < 6; j++) disk(47 * cos((j * pi) / 3), 47 * sin((j * pi) / 3), 11, '#a52420');
        });
        ring(0, y, r, ink, 6, pi, tau);
        for (const dir of [-1, 1]) {
          const h = 81 - dir * dy,
            x = dir * r;
          line(
            [
              [x, y],
              [x, h - 37],
            ],
            ink,
            6,
          );
          box(x - 42, h - 37, 84, 74, 8, dir < 0 ? blue : orange);
          pin(x, h - 31, 9);
        }
      });
      break;
    }
    case 'click-pen': {
      fill('#192332');
      scene(() => {
        const q = hold(0.083, 0.373, 0.86),
          latched = hold(0.366, 0.508, 0.821);
        const down = q * (86 + 62 * u) - latched * 24;
        const plunger = -119 + down,
          stop = -119 + 86 + 62 * u - 24;
        for (const sign of [-1, 1]) box(sign * 130 - 14, -124, 28, 309, 6, '#59667a');
        const springTop = plunger + 44;
        const spring = seq(321, (_, v) => [
          cos(8 * tau * v) * 59,
          mix(springTop, 165, v) + 11 * sin(8 * tau * v),
        ]);
        line(spring, ink, 17);
        line(spring, steel, 10);
        line(
          spring.map(([x, y]) => [x - 2, y - 1]),
          '#fffefa',
          2.5,
        );
        box(-145, 167, 290, 27, 9, '#96a3b5');
        box(-49, plunger - 69, 98, 113, 8, '#9cacc4');
        box(-90, plunger - 95, 180, 57, 11, orange);
        box(-91, plunger, 182, 37, 8, '#ced6e2');
        const caught = hold(0.368, 0.449, 0.813);
        for (const dir of [-1, 1])
          local(c, dir * (99 - 38 * caught), stop - 24, 0, () => {
            box(dir > 0 ? 0 : -39, 0, 39, 24, 5, lime);
          });
      });
      break;
    }
    case 'fold-bridge': {
      fill('#fcf4e2');
      scene(
        () => {
          const rise = 1 - hold(0.064, 0.781, 0.868);
          const angle = (0.56 + 0.885 * u) * rise;
          const step = 96 * Math.cos(angle),
            height = 96 * Math.sin(angle);
          const base = 73;
          for (let dir of [-1, 1]) {
            const x = dir * 288;
            rect(x - 26, base + 3, 52, 351, '#d9c9b2');
            box(x - 39, base - 3, 78, 23, 7, '#342c31');
          }
          for (let j = 0; j < 6; j++) {
            const x = -288 + j * step;
            arm(
              [x, base - height * (j % 2)],
              [x + step, base - height * ((j + 1) % 2)],
              j % 2 ? orange : '#2346c1',
              23,
            );
          }
        },
        S,
        X,
        Y - 15 * S,
      );
      break;
    }
    case 'cam-follower': {
      fill('#f0eadf');
      scene(() => {
        const R = 92,
          r = 24,
          D = 24 + u * 46,
          shaft = 79;
        const cx = sin(a) * D,
          cy = shaft + D * cos(a),
          y = cy - Math.sqrt((R + r) ** 2 - cx * cx);
        shadow(0, 253, 161, 22, 0.36);
        disk(cx, cy, R, '#273ed7');
        ring(cx, cy, R - 7, '#8094fc', 2.5);
        line(
          [
            [cx, cy],
            [0, shaft],
          ],
          '#101751',
          5,
        );
        disk(cx, cy, 6, white);
        pin(0, shaft, 20);
        rect(-13, y - 143, 26, 148, lin(-13, 0, 13, 0, '#48474d', '#e9e7dc', '#53505a'));
        box(-63, y - 149, 126, 19, 6, orange);
        for (const s of [-1, 1]) box(s < 0 ? -59 : 17, -121, 42, 44, 4, '#292931');
        disk(0, y, r, orange);
        pin(0, y, 11);
      });
      break;
    }
  }
};
