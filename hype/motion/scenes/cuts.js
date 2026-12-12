scenes.cuts = ({
  c,
  id,
  t,
  u,
  W,
  H,
  X,
  Y,
  S,
  rect,
  fill,
  disk,
  lin,
  type,
  shadow,
  ball,
  poster,
  landscape,
  pi,
  a,
  white,
  lime,
  orange,
  blue,
  mix,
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
  metal,
}) => {
  const ochre = '#ffae33',
    night = '#101024',
    pea = '#e5f85b';
  const city = (shift = 0) => {
    fill(lin(0, 0, 0, H, '#e64932', '#ffb140', '#fce1ba'));
    disk(X - 174 * S - shift * 0.07, 216, 116 * S, '#fff6cd');
    for (let n = 0; n < 3; n++) {
      const width = 51 + n * 24;
      for (let i = -22; i < 24; i++) {
        const x = X + i * width - shift * (n + 1) * 0.29,
          y = 205 + 88 * n + 173 * rand(i * 14 + n);
        rect(x, y, width + 2, 620 - y, ['#cc5745', '#862d3c', '#32192b'][n]);
        for (let j = 0; j < 6; j++)
          if (rand(j * 19 + i * 2 + n) > 0.38)
            rect(x + 10 + (j % 2) * width * 0.42, y + 11 + 19 * j, width * 0.19, 8, '#ffcc6284');
      }
    }
  };
  const valley = () => landscape(92 * sin(a));
  const still = (second) => (second ? city(44 * sin(a)) : valley());
  switch (id) {
    case 'match-action': {
      const cut = 0.382 + 0.192 * u;
      if (t < cut) {
        fill('#eee1c8');
        scene(() => {
          for (let j = 0; j < 9; j++) {
            const x = -960 + j * 209;
            box(x, -114, 141, 561, 70, '#bb8354');
            box(x + 18, -92, 123, 551, 62, '#173139');
          }
        });
      } else {
        fill(lin(0, 0, 0, H, '#121529', '#3241af', '#f29a71'));
        for (let j = 0; j < 162; j++) disk(W * rand(j), 376 * rand(j + 27), rand(j * 13) * 2.1, '#ffffff91');
        disk(X + 186 * S, 136, 61, '#fff4cb');
      }
      scene(() => {
        const v = clamp((t - 0.012) / 0.872),
          x = mix(-305, 302, v),
          y = 124 - 978 * v * (1 - v);
        rect(-2200, 174, 4400, 418, t < cut ? '#926149' : '#0b1021');
        shadow(x + 13, 177, 71, 12, 0.58 - 0.36 * sin(v * pi));
        ball(x, y, 50, metal);
        ring(x, y, 42, '#fce4b3ae', 2.5, v * tau * 2, v * tau * 2 + 1.24);
      });
      break;
    }
    case 'film-burn': {
      const q = hold(0.023, 0.824, 0.867);
      const cx = X * 0.39,
        cy = H * 0.32,
        r = Math.hypot(W - cx, H - cy) * q * 1.35;
      const heat = 15 + u * 47;
      still(false);
      const pts = seq(304, (_, k) => {
        const b = tau * k,
          d = r * (1 + 0.102 * cos(5 * b + a) + 0.073 * sin(13 * b - a) + 0.021 * cos(42 * b));
        return [cx + cos(b) * d, cy + sin(b) * d];
      });
      clipShape(c, pts, () => still(true));
      fade(Math.min(q * 13, 1), () => {
        for (const [w, col] of [
          [3.3, '#ff300a2b'],
          [2.1, '#f8280c58'],
          [1.18, '#ff5a0da8'],
          [0.74, '#ffab2f'],
          [0.27, '#fffbbd'],
          [0.12, '#fffdf5'],
        ])
          line(pts, col, heat * w);
        for (let j = 0; j < 18; j++) {
          const [x, y] = pts[Math.floor(rand(j) * pts.length)];
          glow(x, y, heat * 2.8, '255,137,33', 0.55);
        }
      });
      break;
    }
    case 'film-advance': {
      const v = ease(t, 0.274, 0.574) - ease(t, 0.858, 1);
      const overshoot = Math.sin(phase(t, 0.574, 0.718) * pi) * (11 + 60 * u);
      const h = H + 18,
        advance = v * h + overshoot;
      fill('#131011');
      for (let j = 0; j <= 2; j++) {
        const top = j * h - advance + 9;
        mask(57, top, W - 114, H - 18, () => {
          local(c, 0, top, 0, () => still(j === 1));
        });
        for (const x of [17, W - 44])
          for (let i = 0; i < 10; i++) box(x, top + (i * h) / 10 + 3, 27, 36, 5, '#fff5e6');
      }
      c.drawImage(grainLayer('movie', 1100, 600, 64907, ['#00000017', '#fff8d622'], 1.84), 0, 0, W, H);
      break;
    }
    case 'slice-relay': {
      const count = 12;
      still(false);
      for (let i = 0; i < count; i++) {
        const delay = (i / (count - 1)) * (0.13 + 0.34 * u),
          k = hold(0.034 + delay, 0.354 + delay, 0.864);
        const pixel = H / c.canvas.height;
        const left = Math.round((W * i) / count / pixel) * pixel,
          right = Math.round((W * (i + 1)) / count / pixel) * pixel;
        mask(left, -1, right - left, H + 2, () => {
          const top = -Math.round((H * k) / pixel) * pixel;
          mask(0, 0, W, top + H, () => local(c, 0, top, 0, () => still(true)));
          mask(0, top + H, W, H, () => local(c, 0, top + H, 0, valley));
        });
      }
      break;
    }
    case 'smash-cut': {
      fill('#d5ef52');
      const close = t >= 0.432 && t < 0.907;
      const k = close ? 2.1 + 1.21 * u + 0.062 * ease(t, 0.48, 0.84) : 0.49;
      scene(
        () => {
          shadow(30, 169, 166, 31, 0.24);
          box(-101, -139, 202, 276, 41, '#152323');
          box(-96, -142, 192, 270, 35, '#22252c');
          for (let j = 0; j < 10; j++) rect(-62 + j * 13.6, 31, 5, 48, '#060914');
          ring(0, -37, 62, '#5c5b62', 3);
          disk(0, -37, 51, lin(-33, -102, 47, 11, '#ffb03d', '#f74c21', '#be2b0d'));
          type('GO', 0, -39, 45, white, 886, 78);
          disk(0, 98, 4.7, lime);
        },
        S * k,
        X,
        Y + (close ? 27 * S * k : 0),
        close ? -0.12 : 0.08 * sin(a),
      );
      break;
    }
    case 'freeze-poster': {
      fill('#223ec8');
      const start = 0.36 - 0.09 * u,
        end = 0.72 + 0.105 * u;
      const freeze = t >= start && t < end,
        v = t < start ? (t / start) * 0.5 : t > end ? 0.5 + (0.5 * (t - end)) / (1 - end) : 0.5;
      scene(() => {
        const x = -460 + 920 * v,
          y = 146 - 875 * v * (1 - v);
        const pop = ease(t, start, start + 0.066) - ease(t, end - 0.056, end);
        for (let j = 0; j < 7; j++) rect(-1156, -196 + j * 83, 2312, 1, '#ffffff20');
        if (freeze) {
          fade(pop, () => {
            star(0, -76, 188, 0.64, 16, '#ff5d28', 0.16);
            const reveal = ease(t, start + 0.154, start + 0.272);
            fade(reveal, () => type('AIR', 0, 93 + 78 * (1 - reveal), 276, '#f6efdf', 971, 653));
          });
        }
        shadow(x, 217, 123, 17, 0.32);
        if (freeze) disk(x, y, 91 + 7 * pop, white);
        ball(x, y, 85, ['#fff9ae', '#ffdc37', '#f68c12', '#ee3d1a', '#a32b22']);
        local(c, x, y, pi * v, () => {
          c.save();
          c.beginPath();
          c.arc(0, 0, 84, 0, tau);
          c.clip();
          for (const sign of [-1, 1]) ring(135 * sign, 0, 101, '#47190d', 5);
          line(
            [
              [0, -91],
              [0, 91],
            ],
            '#47190d',
            4,
          );
          line(
            [
              [-91, 0],
              [91, 0],
            ],
            '#47190d',
            4,
          );
          c.restore();
        });
      });
      break;
    }
    case 'jump-sequence': {
      fill('#fed5a5');
      const count = 8 - Math.round(4 * u),
        index = Math.min(count, Math.floor(phase(t, 0.056, 0.87) * (count + 1))),
        v = index / count;
      scene(() => {
        rect(-1999, 124, 3998, 299, '#d59d68');
        for (let j = -7; j <= 7; j++) rect(89 * j, 125, 2, 68, '#ba7d4f');
        const x = -258 + 516 * v;
        shadow(x, 129, 114, 23, 0.5);
        box(x - 76, -15, 152, 139, 4, blue);
        rect(x - 9, -15, 18, 139, '#aba7ff');
        local(c, x - 68, -17, -(v > 0.24 && v < 0.8 ? 0.6 + 0.62 * sin(v * pi) : 0), () => {
          box(-15, -31, 166, 35, 4, '#5b59f1');
          rect(59, -31, 21, 35, '#dddafe');
        });
      });
      break;
    }
    case 'shape-bridge': {
      const r = 96 + u * 107;
      if (t < 0.33) {
        fill('#ffbed8');
        disk(X, Y, r * S, '#fb5018');
      } else if (t < 0.67) {
        fill('#151421');
        scene(() => {
          disk(0, 0, r, lin(-r, 0, r, 44, '#fff7de', '#89869b', '#d9d2bb', '#fbfbe3', '#848591'));
          for (let j = 1; j < 52; j++) ring(0, 0, (r * j) / 52, '#1a1b3842', 1.2);
          disk(0, 0, r * 0.206, '#262132');
          local(c, 0, 0, a * 2, () =>
            line(
              [
                [r * 0.43, 0],
                [r * 0.89, 0],
              ],
              orange,
              11,
            ),
          );
        });
      } else {
        fill(lin(0, 0, 0, H, '#6d47a4', '#fb7960', '#f9a344'));
        const k = ease(t, 0.726, 0.914);
        scene(() => {
          disk(0, 0, r * (1 - 0.48 * k), '#fff7be');
          rect(-1908, 154 - 69 * k, 3816, 462, '#623771');
          for (let j = 0; j < 20; j++) {
            const v = j * 0.05,
              w = 88 + 29 * cos(43 * j + a);
            rect(-w, 164 - 69 * k + v * 190, w * 2, 1 + v * 5, j % 3 ? '#ee5360' : '#ffbd70');
          }
        });
      }
      break;
    }
    case 'zoom-cut': {
      const speed = 1.25 + u * 2.52;
      const k = t < 0.5 ? ease(t, 0.05, 0.448) : 1 - ease(t, 0.548, 0.888);
      const scale = 1 + 24 * k ** speed;
      if (t < 0.5) {
        fill('#fc6341');
        scene(() => {
          for (let row = -3; row <= 3; row++)
            for (let j = -8; j < 9; j++) {
              const x = j * 212,
                y = row * 225;
              box(x - 89, y - 94, 178, 203, 12, '#fe9e65');
              box(x - 71, y - 77, 142, 168, 8, night);
              if (row || j) {
                rect(x - 2, y - 77, 5, 167, '#f4c394');
                rect(x - 70, y + 7, 141, 6, '#f4c394');
              }
            }
        }, S * scale);
      } else {
        valley();
        disk(X, Y, 118 * S * scale, lin(0, Y - 118 * S * scale, 0, Y + 118 * S * scale, night, night, night));
        ring(X, Y, 123 * S * scale, '#ffe5ad', 6 * S * scale);
      }
      break;
    }
    case 'split-compare': {
      fill(night);
      const target = 0.32 + 0.36 * u;
      const fraction = target * hold(0.12, 0.387, 0.876) + (1 - target) * hold(0.58, 0.771, 0.876);
      const half = (x, w, after) => {
        if (w <= 0) return;
        mask(x, 0, w, H, () => {
          rect(x, 0, w, H, after ? '#e2f563' : '#5d31da');
          scene(
            () => {
              for (let j = 0; j < 12; j++) {
                local(c, 0, 0, (j * pi) / 6 + (after ? -a : a), () => {
                  if (after) box(-18, 54, 36, 133, 11, night);
                  else disk(0, 99, 41, orange, 113);
                });
              }
              disk(0, 0, after ? 31 : 71, after ? orange : pea);
            },
            Math.min(S, w / 485),
            x + w / 2,
            Y,
          );
        });
      };
      half(0, W * (1 - fraction), false);
      half(W * (1 - fraction), W * fraction, true);
      break;
    }
  }
};
