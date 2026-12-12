scenes.data = ({
  c,
  id,
  t,
  u,
  X,
  Y,
  S,
  rect,
  fill,
  disk,
  poly,
  lin,
  type,
  pi,
  a,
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
  line,
  ring,
  box,
  label,
  glow,
  fade,
}) => {
  const oat = '#f5f2ea',
    navy = '#171727',
    jade = '#25efa2',
    yellow = '#ffcb29',
    lilac = '#a592fe',
    darkSheet = '#12131a';
  const grid = (color = '#d8d6d2') => {
    for (let i = 0; i < 6; i++) {
      line(
        [
          [-285, -162 + i * 64.8],
          [285, -162 + i * 64.8],
        ],
        color,
        1.3,
      );
    }
    for (let i = 0; i < 9; i++) {
      line(
        [
          [-285 + i * 71.25, -162],
          [-285 + i * 71.25, 162],
        ],
        color,
        1.3,
      );
    }
  };
  switch (id) {
    case 'bar-race': {
      fill(oat);
      scene(() => {
        const q = hold(0.055, 0.83, 0.86),
          rank = ease(q, 0.42, 0.58),
          diff = 9 + u * 38;
        const series = [
          ['ARC', orange, 39 + 10 * q, rank],
          ['VIA', blue, 39 + 10 * q + diff * (q - 0.5), 1 - rank],
          ['LOO', '#dedbd5', 11 + 7 * q, 2],
        ];
        for (let i = 0; i < 6; i++) rect(-211 + i * 86, -184, 1.1, 362, '#d6d3ca');
        for (const [name, col, value, pos] of series) {
          const y = -118 + 118 * pos,
            w = value * 6.23;
          label(name, -313, y + 9, 29, ink);
          box(-211, y - 42, w, 84, 8, col);
          label(String(Math.floor(value)), w - 193, y + 10, 31, ink);
        }
        line(
          [
            [-211, -185],
            [-211, 184],
          ],
          ink,
          2.25,
        );
      });
      break;
    }
    case 'line-chase': {
      fill(darkSheet);
      scene(() => {
        const q = hold(0.045, 0.802, 0.88);
        const f = (x) => [
          mix(-283, 282, x),
          119 -
            x * 239 +
            (14 + u * 49) * sin(x * 5 * pi) * (0.66 + 0.26 * sin(pi * x)) -
            (8 + u * 6) * sin(34 * x),
        ];
        grid('#302f3c');
        const pts = seq(Math.floor(q * 160) + 2, (_, v) => f(q * v));
        const [x, y] = pts.at(-1);
        poly([...pts, [x, 162], [-283, 162]], lin(0, -160, 0, 161, '#35fab680', '#15ed8006'));
        line(pts, jade, 6);
        c.setLineDash([5, 8]);
        line(
          [
            [x, y],
            [x, 162],
          ],
          '#77f1c2',
          1.6,
        );
        c.setLineDash([]);
        glow(x, y, 41, '46,239,181', 0.54);
        disk(x, y, 11, white);
        disk(x, y, 5, jade);
        const top = y - 78;
        box(x - 58, top, 116, 52, 11, jade);
        type('$' + Math.round(255 - y * 1.32), x, top + 24, 31, navy, 790, 92);
      });
      break;
    }
    case 'donut-build': {
      fill(oat);
      scene(() => {
        const k = hold(0.03, 0.78, 0.86),
          width = 34 + 60 * u,
          R = 202 - width / 2;
        c.lineCap = 'butt';
        ring(0, 0, R, '#dddcd3', width);
        const ranges = [0, 0.34, 0.62, 1];
        for (let i = 0; i < 3; i++) {
          const start = ranges[i],
            end = Math.min(k, ranges[i + 1]);
          if (end - start > 0.004)
            ring(0, 0, R, [blue, orange, yellow][i], width, (start - 0.25) * tau, (end - 0.25) * tau);
        }
        type(Math.round(k * 100) + '%', 0, -3, 85, navy, 790, 205);
      });
      break;
    }
    case 'route-trace': {
      fill('#151f29');
      scene(() => {
        // Fixed, invented city blocks. Only the route and its markers animate.
        local(c, 0, 0, -0.29, () => {
          for (let row = -10; row < 11; row++)
            for (let j = -17; j <= 17; j++) {
              const x = j * 87 + (row % 2) * 27,
                y = row * 60;
              const seed = row * 200 + j;
              box(x, y, 80, 53, 5, rand(seed) > 0.914 ? '#295244' : '#24343e');
              if (rand(seed + 1) < 0.6) rect(x + 41, y, 3, 53, '#15232e');
            }
          const canal = seq(120, (_, k) => [103 * sin(k * 8) - 24, -680 + 1360 * k]);
          line(canal, '#132232', 96);
          line(canal, '#335886', 85);
          for (const j of [-1, 0, 1])
            line(
              [
                [-215, j * 221],
                [172, j * 221],
              ],
              '#425267',
              16,
            );
        });
        const q = hold(0.135, 0.74, 0.885);
        const path = (v) => [-262 + 524 * v, 119 - 224 * v + sin(v * tau) * (12 + u * 98)];
        const from = path(0),
          to = path(1),
          dot = path(q);
        const pulse = (pt, k) => {
          fade(1 - k, () => {
            ring(...pt, 22 + 48 * k, '#efff77', 3);
            disk(...pt, 22 + 39 * k, '#e6ff6840');
          });
        };
        c.setLineDash([7, 9]);
        line(
          seq(100, (_, v) => path(v)),
          '#daeae7b3',
          4,
        );
        c.setLineDash([]);
        line(
          seq(100, (_, v) => path(v * q)),
          lime,
          7,
        );
        pulse(from, ease(t, 0.023, 0.27));
        if (t > 0.68) pulse(to, ease(t, 0.68, 0.917));
        disk(...from, 14, navy);
        ring(...from, 13, lime, 6);
        ring(...to, 15, q > 0.94 ? lime : white, 5);
        disk(...dot, 11, '#fffcb8');
        glow(...dot, 48, '230,255,98', 0.7);
      });
      break;
    }
    case 'scatter-fit': {
      fill('#fffbf4');
      scene(() => {
        grid('#dedad1');
        const k = hold(0.26, 0.7, 0.85);
        c.setLineDash([10, 12]);
        line(
          [
            [-285, 142],
            [-285 + k * 570, 142 - 284 * k],
          ],
          ink,
          3,
        );
        c.setLineDash([]);
        for (let i = 0; i < 96; i++) {
          const x = rand(i + 811) * 550 - 275,
            y0 = rand(21 * i) * 316 - 158;
          const shift = hold(0.26 + 0.16 * rand(i * 8), 0.6 + 0.17 * rand(i * 9), 0.844);
          const y = mix(y0, -x * 0.465 + (rand(i * 83) - 0.5) * (18 + u * 68), shift);
          disk(x, y, 4 + 8 * rand(i + 12), i % 4 ? '#2c54ecce' : '#fe5830cf');
        }
      });
      break;
    }
    case 'flow-map': {
      fill('#12121b');
      scene(() => {
        const k = hold(0.012, 0.771, 0.879),
          big = Math.round(37 + u * 27);
        const splits = [big, Math.round((100 - big) * 0.58), 100 - big - Math.round((100 - big) * 0.58)];
        let cursor = -68;
        box(-297, -83, 31, 166, 6, white);
        for (let i = 0; i < 3; i++) {
          const h = splits[i] * 1.36,
            top = (i - 1) * 160 - h / 2,
            from = cursor;
          cursor += h;
          const col = [lilac, jade, '#ff8650'][i];
          const tr = (v, z) => [-266 + 465 * v, mix(from, top, smooth(v)) + h * z];
          const band = [...seq(64, (_, v) => tr(k * v, 0)), ...seq(64, (_, v) => tr(k * (1 - v), 1))];
          poly(band, lin(-265, 0, 206, 0, '#dfdbfe78', col + 'd2'));
          clipShape(c, band, () => {
            for (let m = 0; m < 10; m++) {
              const v = mod(t * 2 + m * 0.15),
                y = rand(m + 1) * 0.8 + 0.1;
              line(
                seq(14, (_, j) => tr(v + j * 0.095, y)),
                '#fdfdf9b3',
                2.1,
              );
            }
          });
          box(197, top - 3, 17, h + 6, 4, col);
          label(splits[i] + '%', 232, top + h / 2 + 9, 28, white);
        }
      });
      break;
    }
    case 'speed-gauge': {
      fill('#11131b');
      scene(
        () => {
          const target = 51 + u * 40;
          const q = hold(0.12, 0.493, 0.85);
          const reading = (target + 5) * q - 5 * hold(0.49, 0.692, 0.85);
          const b = pi + (pi * reading) / 100;
          const color = lin(-216, 0, 216, 0, '#67eff2', '#faf381', '#fe6025');
          c.lineCap = 'butt';
          ring(0, 72, 211, '#303343', 23, pi, tau);
          ring(0, 72, 211, color, 23, pi, b);
          for (let i = 0; i <= 20; i++) {
            const m = pi + (i * pi) / 20,
              major = i % 2 === 0;
            const pt = (r) => [r * cos(m), 72 + r * sin(m)];
            line([pt(185), pt(major ? 159 : 173)], i / 20 < reading / 100 ? white : '#555568', major ? 4 : 2);
          }
          local(c, 0, 72, b, () =>
            poly(
              [
                [-18, -6],
                [193, -1],
                [193, 1],
                [-18, 6],
              ],
              white,
            ),
          );
          disk(0, 72, 18, white);
          disk(0, 72, 8, navy);
          type(String(Math.round(reading)), 0, 143, 76, white, 760, 177);
        },
        S * 1.11,
        X,
        Y - 22 * S,
      );
      break;
    }
    case 'heatmap': {
      fill('#110e24');
      scene(() => {
        const scale = 1.65 + u * 3.25;
        const pos = hold(0.045, 0.829, 0.867);
        const color = paletteRamp(['#2c214e', '#553399', '#bc4084', '#fe6246', '#ffa22b', '#fffb88']);
        for (let i = 0; i < 17; i++)
          for (let j = 0; j < 10; j++) {
            const d = Math.hypot(i - (1 + 14 * pos), j - (8 - 7 * pos + 0.77 * sin(pos * tau)));
            const temp =
              0.07 * rand(i * 36 + j) + 0.952 * Math.exp(-pow(d / scale, 2)) + 0.088 * sin(i + j * 2 - a);
            box((i - 8) * 36 - 15, (j - 4.5) * 36 - 15, 30, 30, 5, color(temp));
          }
      });
      break;
    }
    case 'stacked-bars': {
      fill('#f6f3e7');
      scene(() => {
        const color = '#ff5c32';
        for (let i = 0; i < 11; i++) {
          const height = (63 + rand(i * 17) * 97 + i * 7) * hold(0.024 + i * 0.018, 0.34 + i * 0.019, 0.84);
          const upper =
            (25 + u * 104) * (0.42 + rand(i * 46) * 0.7) * hold(0.342 + i * 0.014, 0.58 + i * 0.017, 0.84);
          const x = -287 + i * 53;
          rect(x, 172 - height, 42, height, '#2046e1');
          if (upper) rect(x, 172 - height - upper, 42, upper, color);
        }
        line(
          [
            [-310, 174],
            [310, 174],
          ],
          navy,
          3,
        );
        for (let i = 0; i < 11; i++) disk(-266 + i * 53, 197, 2.9, navy);
      });
      break;
    }
    case 'number-proof': {
      fill(lime);
      scene(() => {
        const amount = hold(0.13, 0.628, 0.87),
          q = hold(0.655, 0.821, 0.875);
        const number = String(Math.round(11 + (23 + 65 * u) * amount));
        rect(-259, 137, 507, 2, '#808e3b');
        for (let i = 0; i < 2; i++) type(number[i], -169 + i * 168, -5, 300, ink, 820, 167);
        type('%', 173, -8, 214, ink, 740, 184);
        if (q > 0)
          line(
            [
              [-259, 137],
              [-259 + 507 * q, 137],
            ],
            blue,
            16,
          );
      });
      break;
    }
  }
};
