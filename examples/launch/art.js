// Canvas artwork from the Frame Tricks launch film.
// Each scene can be drawn independently at an integer film frame.
// The interface walkthrough is a recording and is intentionally outside this renderer.
function createFilmRenderer(can) {
  'use strict';
  const c = can.getContext('2d', { alpha: true, willReadFrequently: true }),
    W = can.width,
    H = can.height,
    X = W / 2,
    Y = H / 2,
    V = H > W;
  const { PI, sin, cos, abs, floor, min, max, sqrt, exp, pow, round } = Math,
    T = 2 * PI;
  const C = { coal: '#111016', ink: '#19191b', paper: '#fffaed', heat: '#ff5824' };
  const sat = (t) => max(0, min(1, t)),
    mx = (a, b, t) => a + (b - a) * t,
    fract = (x) => x - floor(x);
  const rand = (i) => fract(sin(i * 12.313 + 24.938) * 35721.533);
  const phase = (t, a, b) => sat((t - a) / (b - a)),
    sm = (t) => t * t * (3 - 2 * t),
    step = (t, a, b) => sm(phase(t, a, b));
  const soften = (t) => t ** 3 * (t * (6 * t - 15) + 10),
    soft = (t, a, b) => soften(phase(t, a, b)),
    ease = (t, a, b) => 1 - pow(1 - phase(t, a, b), 4);
  const bounce = (t, a, b) => {
    const x = phase(t, a, b);
    return x >= 1 ? 1 : 1 - exp(-7 * x) * (cos(10 * x) + 0.73 * sin(10 * x));
  };
  const v = (a, b) => (V ? b : a);
  const bank = new Map(),
    cache = (id, create) => {
      if (!bank.has(id)) bank.set(id, create());
      return bank.get(id);
    };
  function surface(w, h) {
    const cn = document.createElement('canvas');
    cn.width = round(w);
    cn.height = round(h);
    return cn;
  }
  function local(fn) {
    c.save();
    fn();
    c.restore();
  }
  function layer(x, y, z, run, sy = z) {
    c.save();
    c.translate(x, y);
    c.scale(z, sy);
    run();
    c.restore();
  }
  function alpha(a, run) {
    if (a <= 0) return;
    c.save();
    c.globalAlpha *= sat(a);
    run();
    c.restore();
  }
  function roundRect(x, y, w, h, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function disk(x, y, r, col, sy = r) {
    if (r <= 0 || sy <= 0) return;
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, r, sy, 0, 0, T);
    c.fill();
  }
  function line(x, y, x1, y1, w, color) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x1, y1);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  }
  function grad(g, colors) {
    colors.forEach((v, k) => {
      if (Array.isArray(v)) g.addColorStop(v[0], v[1]);
      else g.addColorStop(k / (colors.length - 1), v);
    });
    return g;
  }
  const glow = (x, y, r, ...colors) => grad(c.createRadialGradient(x, y, 0, x, y, r), colors);
  const lin = (x, y, x1, y1, ...colors) => grad(c.createLinearGradient(x, y, x1, y1), colors);
  function flood(color) {
    c.fillStyle = color;
    c.fillRect(-2, -2, W + 4, H + 4);
  }
  function font(s, w = 840, ls = -0.06, f = 'DM', g = c) {
    g.font = w + ' ' + s + 'px ' + f + ',sans-serif';
    g.letterSpacing = ls * s + 'px';
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
  }
  function word(str, x, y, size, col, weight = 820, ls = -0.064, align = 'center', family = 'DM', g = c) {
    font(size, weight, ls, family, g);
    const m = g.measureText(str),
      ww = m.width - ls * size;
    const left = x - (align === 'center' ? 0.5 : align === 'right' ? 1 : 0) * ww;
    g.fillStyle = col;
    g.fillText(str, left, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) * 0.5);
    return ww;
  }
  function fit(str, x, y, w, size, col, weight = 840, ls = -0.064, align = 'center') {
    font(size, weight, ls);
    const f = min(1, w / (c.measureText(str).width - size * ls));
    return word(str, x, y, size * f, col, weight, ls, align);
  }
  const markArt = [
    { path: 'M2 2H36V9H2Z', color: '#ff5929' },
    { path: 'M2 9H11V32H2Z', color: '#ff5929' },
    { path: 'M11 14H24V21H11Z', color: '#ff5929' },
    { color: '#ffb188', path: 'M31 14Q32 22 40 23Q32 24 31 32Q30 24 22 23Q30 22 31 14Z' },
  ];
  const paths = markArt.map((k) => new Path2D(k.path));
  function logo(x, y, z, t = 5, inverse = false) {
    layer(x, y, z / 40, () => {
      for (let i = 0; i < 3; i++) {
        const amount = ease(t, 0.095 * i, 0.095 * i + 0.57);
        const d = 1 - amount;
        c.save();
        c.globalAlpha *= amount;
        c.translate(-19.5 + [-24, 0, 28][i] * d, -17 + [7, -24, 14][i] * d);
        c.fillStyle = inverse ? '#fff' : markArt[i].color;
        c.fill(paths[i]);
        c.restore();
      }
      alpha(ease(t, 0.31, 0.67), () => {
        c.translate(-19.5, -17);
        c.fillStyle = inverse ? '#ffb996' : markArt[3].color;
        c.fill(paths[3]);
      });
    });
  }

  function grain(strength = 0.12, seed = 0) {
    const p = cache('grain', () => {
      const tile = surface(521, 493),
        g = tile.getContext('2d'),
        d = g.createImageData(tile.width, tile.height);
      for (let i = 0; i < d.data.length; i += 4) {
        const v = rand(i) * 255;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        d.data[i + 3] = 54;
      }
      g.putImageData(d, 0, 0);
      return c.createPattern(tile, 'repeat');
    });
    alpha(strength, () => {
      c.translate(-floor(fract(seed * 29.1) * 387), -floor(fract(seed * 43.23) * 349));
      c.fillStyle = p;
      c.fillRect(0, 0, W + 450, H + 450);
    });
  }
  function impact(t, amt, action) {
    const v = exp(-6 * max(t, 0)) * amt;
    layer(X + sin(43 * t) * v, Y + sin(58 * t) * v * 0.64, 1 + v * 0.0026, () => {
      c.translate(-X, -Y);
      action();
    });
  }
  function wipeWord(str, x, y, w, s, col, t, stagger = 0.071, weight = 838, gap = -0.071) {
    font(s, weight, gap);
    const ratio = min(1, w / (c.measureText(str).width - s * gap)),
      size = s * ratio;
    font(size, weight, gap);
    const left = x - (c.measureText(str).width - size * gap) / 2;
    const base = y + size * 0.331;
    const letters = [...str];
    const positions = letters.map((l, j) => left + c.measureText(str.slice(0, j)).width);
    local(() => {
      c.beginPath();
      c.rect(0, y - size * 0.83, W, size * 1.53);
      c.clip();
      letters.forEach((l, j) => {
        const q = t - j * stagger,
          r = ease(q, 0, 0.59);
        if (r <= 0 || l === ' ') return;
        const a = positions[j];
        c.fillStyle = col;
        alpha(min(1, r * 2), () => c.fillText(l, a, base + (1 - r) * size * 1.16));
      });
    });
  }
  function motion(id, time, level, w, h, tw = w, th = h) {
    const key = 'plate' + id + '_' + round(tw) + '_' + round(th);
    const layer = cache(key, () => surface(tw, th));
    draw(layer, id, fract(time), level);
    c.drawImage(layer, -w / 2, -h / 2, w, h);
  }

  // A miniature mountain world. The camera and horizon are shared by the hook and the final O.
  const P = {
    white: '#fffaf2',
    ink: '#111016',
    orange: '#ff5824',
    lavender: '#c7b3ff',
    gold: '#ffcb6c',
    mint: '#c4ff77',
    blue: '#213dda',
  };
  function poly(pts, col) {
    c.beginPath();
    for (const [x, y] of pts) c.lineTo(x, y);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  }
  function spark(x, y, r, col, angle = 0, aspect = 1) {
    if (r < 0.3) return;
    local(() => {
      c.translate(x, y);
      c.rotate(angle);
      c.scale(r, r * aspect);
      c.beginPath();
      c.moveTo(0, -1);
      for (let k = 0; k < 4; k++) {
        c.bezierCurveTo(0.105, -0.19, 0.17, -0.133, 1, 0);
        c.rotate(PI / 2);
      }
      c.closePath();
      c.fillStyle = col;
      c.fill();
    });
  }
  function ring(x, y, r, w, color, sy = r) {
    c.beginPath();
    c.ellipse(x, y, r, sy, 0, 0, T);
    c.lineWidth = w;
    c.strokeStyle = color;
    c.stroke();
  }
  const noise = (x, seed = 3) =>
    mx(rand(floor(x) + seed * 22), rand(floor(x) + 1 + seed * 22), sm(fract(x)));
  function ridges(n, u) {
    const sg = n % 2 ? 1 : -1,
      x = u * sg;
    return (
      0.12 * sin(3.92 * x + 0.63 * n) +
      0.09 * sin(11 * x + n * 1.14) +
      0.058 * (noise(x * 13, n + 7) - 0.5) +
      0.024 * (noise(x * 37, n + 21) - 0.5) +
      0.011 * (noise(x * 81, n + 28) - 0.5) +
      0.008 * (noise(x * 189, n + 17) - 0.5) +
      0.003 * (noise(x * 451, n + 44) - 0.5)
    );
  }
  function ridgePath(n, horizon, scroll, tall) {
    const pts = [],
      back = n < 5,
      L = v(1840, 1470);
    const depths = [14.6, 11.9, 9.6, 8.3, 6.4, 5.4, 4.25, 3.4, 2.85];
    const distance = depths[n],
      z = distance - scroll * 1.36,
      k = distance / z;
    const side = n % 2 === 0 ? -1 : 1;
    const center = X + L * k * (0.075 * sin(n * 5.3) + scroll * 0.013 * (n - 4));
    const wx = L * k;
    for (let x = -8; x < W + 10; x += 2.8) {
      const u = (x - center) / wx;
      const middle = abs((x - X) / W);
      const crest = pow(middle, 1.22) + max(0, side * u) * 0.56;
      const q = ridges(n, u + 0.31 * n);
      const cut = back ? 0.19 - 0.028 * n : 0.055 - 0.041 * (n - 5);
      const height =
        (cut +
          0.056 * pow(crest * 2, 1.5) +
          q * (0.45 + n * 0.038) -
          0.265 * (n >= 5 ? 1 : 0) * (1 - sm(sat(crest * 2.6)))) *
        v(1050, 1280) *
        k;
      const y = horizon - height;
      pts.push([x, y]);
    }
    return pts;
  }
  function nightField(t, count = 180, light = 1, yLimit = H) {
    for (let j = 0; j < count; j++) {
      const a = rand(12 * j + 33),
        x = fract(rand(99 * j + 401) + 0.003 * t * a) * W,
        y = fract(rand(j + 7022) - t * 0.0046 * a) * yLimit;
      const r = (0.37 + pow(a, 6) * 1.63) * (0.85 + 0.44 * sin(t * 1.65 + j));
      if (r > 0.25) alpha(light * (0.18 + 0.78 * a), () => disk(x, y, r, j % 12 ? '#fff8ec' : '#ffd484'));
      if (j % 31 === 0) spark(x, y, r * 5.6, '#ffedccbe', 0.15 * sin(t + j), 1.35);
    }
  }
  function bird(x, y, scale, a) {
    layer(x, y, scale, () => {
      c.beginPath();
      c.moveTo(-19, 9 * a);
      c.quadraticCurveTo(-8, -8 + 8 * a, 0, 0.2);
      c.quadraticCurveTo(7, -10 + 10 * a, 20, 6 * a - 2);
      c.quadraticCurveTo(9, -5 + 8 * a, 0, 3.8);
      c.quadraticCurveTo(-9, -3 + 9 * a, -19, 9 * a);
      c.fillStyle = '#2c1733';
      c.fill();
    });
  }
  function pines(x, y, size, col, i) {
    local(() => {
      c.translate(x, y);
      c.scale(size, size);
      let pts = [[0, -1]];
      for (let a = 0; a < 9; a++) {
        const r = a * 0.012 + 0.047;
        pts.push(
          [r * (0.69 + rand(i + a) * 0.41), -1 + 0.119 * a + 0.15],
          [r * 0.46, -1 + 0.119 * a + 0.163],
        );
      }
      pts = pts.concat(
        pts
          .slice()
          .reverse()
          .map(([x, y]) => [-x, y + 0.012]),
      );
      poly(pts, col);
    });
  }
  function sunrise(t, opener = false) {
    const scroll = opener ? 0.05 + 0.34 * t : 0.12 + 0.8 * t;
    const hz = H * (opener ? 0.76 : 0.664) - v(25, 42) * t;
    const sx = X + v(66, 26) + v(35, 22) * sin(t * 0.82);
    const sy = hz - v(129, 166) - v(140, 185) * t;
    const sr = (opener ? v(127, 148) : v(176, 183)) * (1 + 0.045 * t);
    const sky = lin(
      0,
      0,
      0,
      hz,
      [0, '#080c29'],
      [0.18, '#211650'],
      [0.41, '#6743ab'],
      [0.62, '#dc628f'],
      [0.77, '#ff8454'],
      [0.94, '#ffcc58'],
      [1, '#ffdb8b'],
    );
    flood(sky);
    nightField(t * 2.11, 330, 0.84, hz * 0.57);
    c.fillStyle = glow(sx, sy, sr * 4.8, '#ffcd58e5', '#fa674169', '#f7683b1a', '#f3235e00');
    c.fillRect(0, 0, W, H);
    // Horizontal clouds and illuminated edges
    for (let i = 0; i < 76; i++) {
      const p = rand(823 + i),
        x = fract(rand(i + 380) + t * 0.02 * (1 + p)) * (W + 840) - 450;
      const y = hz * (0.26 + 0.68 * p),
        wd = 41 + 291 * pow(rand(i + 424), 2),
        r = 0.8 + 11 * rand(i + 737);
      const color = i % 5 ? '#ffd3a1' : '#863272';
      alpha(0.035 + 0.115 * pow(rand(i + 22), 2), () => {
        disk(x, y, wd, color, r);
        disk(x + wd * 0.52, y - 0.34 * r, 0.62 * wd, color, r * 0.42);
      });
    }
    for (let j = 0; j < 4; j++) {
      const y = hz * (0.05 + 0.055 * j),
        a = fract(0.65 * t + j * 0.21),
        x = W * (0.86 - j * 0.18) - a * 411;
      alpha(0.58 * pow(sin(PI * a), 3), () => {
        line(
          x,
          y + a * 150,
          x + 103,
          y + a * 150 - 39,
          1.6,
          lin(x, y, x + 103, y - 39, '#ffe3a8', '#fff2ce00'),
        );
        disk(x, y + a * 150, 2.4, '#fffdc8');
      });
    }
    local(() => {
      c.globalCompositeOperation = 'screen';
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * T + 0.017 * t,
          l = sr * (1.6 + rand(i + 902) * 3.8),
          w = 0.01 + rand(i + 731) * 0.055;
        poly(
          [
            [sx, sy],
            [sx + cos(a - w) * l, sy + sin(a - w) * l],
            [sx + cos(a + w) * l, sy + sin(a + w) * l],
          ],
          glow(sx, sy, l, '#ffad4e37', '#ffba4700'),
        );
      }
    });
    disk(sx, sy, sr, lin(sx, sy - sr, sx, sy + sr, '#ffffed', '#fffbba', '#ffcf56'));
    disk(sx, sy, sr * 1.55, glow(sx, sy, sr * 1.55, '#fffef9bb', '#ffec7417', '#ffce6800'));
    const rock = [
      '#ff9662',
      '#ee6360',
      '#b84762',
      '#8a3565',
      '#582a5c',
      '#472359',
      '#2d1c4d',
      '#1c1639',
      '#100f24',
    ];
    for (let n = 0; n < 9; n++) {
      if (n === 5) {
        c.fillStyle = lin(0, hz, 0, H, '#f86a6b', '#a73a73', '#351349', '#161431');
        c.fillRect(0, hz, W, H - hz + 2);
        // The reflected sun stretches into hundreds of horizontally broken glints.
        for (let j = 0; j < 755; j++) {
          const b = fract(rand(j * 11 + 124) - t * 0.033),
            y = hz + b * (H - hz),
            u = rand(217 + j),
            z = rand(j * 13 + 77);
          const d = sin(j * 1.79 + 1.87 * t);
          const x = sx + (2 * u - 1) * (sr * (1.32 - b * 0.74) + 51) + 14 * d;
          const w = (3 + z * 58) * (0.43 + b * 0.54);
          alpha((1 - abs(u - 0.5) * 1.9) * (0.26 + 0.7 * (1 - b)) * (0.73 + 0.27 * d), () =>
            line(x - w, y, x + w, y, 1 + z * 3.1, b < 0.42 ? '#fffacd' : '#ffab72'),
          );
          if (j % 5 === 0) {
            const xx = z * W;
            line(xx - 35, y, xx + 45, y, 1.4, '#ffc57838');
          }
        }
      }
      const pts = ridgePath(n, hz, scroll, V);
      const floorY = n < 5 ? hz + 2 : H + 110;
      const color = rock[n];
      if (n < 5) {
        local(() => {
          c.beginPath();
          c.rect(0, 0, W, hz + 1);
          c.clip();
          poly([[-5, floorY], ...pts, [W + 6, floorY]], lin(0, hz - 300, 0, hz, color, color, '#fa7150'));
          const edge = glow(sx, sy, sr * 1.9, '#ffdd6ed0', '#f8672b00');
          poly([[-5, floorY], ...pts, [W + 6, floorY]], edge);
        });
      } else {
        poly([[-5, floorY], ...pts, [W + 6, floorY]], lin(0, hz - 160, 0, H, color, rock[min(8, n + 1)]));
        if (n > 5) {
          for (let j = 0; j < pts.length; j += n > 7 ? 5 : 4) {
            const [x, y] = pts[j];
            if (y > H + 80 || abs(x - X) < W * 0.157) continue;
            const height = (12 + rand(j + 37) * 22) * pow(n - 5, 1.17) * (0.57 + scroll * 0.36);
            pines(x, y + 3, height, color, j);
          }
        }
      }
    }
    if (!opener)
      for (let i = 0; i < 10; i++) {
        const x = W * (0.31 + 0.047 * i) + t * 315 - 186,
          y = hz - v(232, 300) - 88 * rand(i + 525) - 119 * t + sin(i) * 29;
        bird(x, y, 0.22 + rand(i + 111) * 0.62, sin(t * 7 + i * 1.97));
      }
    c.fillStyle = glow(X, H * 0.45, v(1240, 1200), '#0a052200', '#0a052200', '#0808136e');
    c.fillRect(0, 0, W, H);
    grain(0.18, 1);
  }
  function brand(x, y, size, light = true, t = 3) {
    const text = 'Frame Tricks';
    size *= 0.948;
    font(size, 800, -0.063);
    const span = c.measureText(text).width + size * 0.063;
    const w = span + 1.38 * size;
    logo(x - w * 0.5 + size * 0.56, y, size * 1.13, t);
    word(text, x + w * 0.5, y, size, light ? P.white : P.ink, 800, -0.063, 'right');
  }
  function marginStars(t, n = 8, s = 1) {
    for (let i = 0; i < n; i++) {
      const x = (i % 2 ? 1 : -1) * W * (0.28 + 0.18 * rand(i + 88)) + X;
      const y = H * (0.12 + 0.78 * rand(i + 601)) + sin(t * 0.67 + i) * 26;
      const r = 6 + 25 * rand(i + 13) + 3 * sin(t * 1.82 + i);
      spark(x, y, r * s, i % 3 ? P.gold : P.lavender, 0.21 * sin(t * 0.61 + i), 1.15);
    }
  }

  // The first and last shots rhyme. Question, lost type, cover and the living index.
  function vision(t) {
    sunrise(sat(t / 4), true);
    const sy = v(466, 810),
      size = v(210, 146),
      width = W * 0.855;
    c.fillStyle = lin(
      0,
      0,
      0,
      H,
      [0, '#08062740'],
      [0.28, '#15103085'],
      [0.55, '#2a0f2b77'],
      [0.74, '#22163b00'],
      [1, '#04051700'],
    );
    c.fillRect(0, 0, W, H);
    const ex = soft(t, 3.43, 4.02);
    layer(X, sy, 1 + 0.016 * t + 0.079 * (1 - ease(t, 0, 0.78)) + 0.92 * ex, () => {
      c.translate(-X, -sy);
      c.shadowColor = '#240a3b4d';
      c.shadowOffsetY = 6;
      c.shadowBlur = 10;
      if (!V) {
        wipeWord('See the video', X, sy - 97, width, size, P.white, t + 0.96, 0.029, 792, -0.071);
        wipeWord('in your head?', X, sy + 117, width, size, P.white, t + 0.9, 0.019, 792, -0.071);
      } else {
        wipeWord('See the', X, sy - 246, width, 208, P.white, t + 0.83, 0.021, 780, -0.066);
        wipeWord('video in', X, sy - 31, width, 212, P.white, t + 0.71, 0.033, 780, -0.066);
        wipeWord('your head?', X, sy + 187, width, 201, P.white, t + 0.91, 0.022, 795, -0.07);
      }
    });
    brand(X, v(124, 242), v(63, 67));
    if (ex > 0) {
      const rx = W * 1.31,
        ry = H * 1.48;
      for (let j = 0; j < 3; j++) {
        const q = soft(t, 3.32 + j * 0.113, 3.87 + j * 0.085);
        if (q > 0) disk(X, H * 0.63, q * rx, ['#ff5624', '#19101e', P.white][j], q * ry);
      }
    }
  }
  function loseType(t) {
    flood(P.white);
    const y0 = v(392, 741),
      y1 = v(674, 1006),
      w = W * 0.874;
    brand(X, v(124, 242), v(63, 67), false);
    const vanish = step(t, 3.11, 3.85);
    alpha(1 - vanish, () =>
      wipeWord('Can’t find', X, y0, w, v(222, 184), P.ink, t + 0.45, 0.039, 762, -0.073),
    );
    const str = 'the words?',
      sz = v(298, 200);
    font(sz, 887, -0.075);
    const size = sz * min(1, w / (c.measureText(str).width + 0.075 * sz));
    const col = lin(0, y1 - size * 0.48, 0, y1 + size * 0.48, '#fc7431', '#fb4917', '#e82d0b');
    const a = ease(t, -0.31, 0.36);
    const cut = phase(t, 2.82, 3.61);
    const edge = W * (1.04 - 1.15 * cut);
    alpha(a, () =>
      local(() => {
        c.beginPath();
        c.rect(0, 0, edge + 5, H);
        c.clip();
        word(str, X, y1 + (1 - a) * 113, size, col, 887, -0.075);
      }),
    );
    font(size, 887, -0.075);
    const cursor = X + (c.measureText(str).width + 0.075 * size) * 0.5 + v(31, 17);
    alpha(step(t, 0.5, 0.75) * (1 - step(t, 2.28, 2.6)) * (t < 1.07 || t > 1.64 ? 1 : 0.09), () =>
      roundRect(cursor, y1 - size * 0.38, 11, size * 0.82, 5, P.ink),
    );
    if (t > 2.82) {
      const pts = cache('missing-words', () => {
        const plate = surface(W, H),
          g = plate.getContext('2d');
        word(str, X, y1, size, '#000', 887, -0.075, 'center', 'DM', g);
        const buf = g.getImageData(0, 0, W, H).data,
          points = [];
        for (let y = 0; y < H; y += 7)
          for (let x = 0; x < W; x += 7) {
            if (buf[4 * (y * W + x) + 3] > 132)
              points.push([x, y, rand(x + 7 * y + 1), rand(y + 19 * x), rand(y + 10 * x)]);
          }
        return points;
      });
      const dx = v(524, X),
        dy = v(523, 701);
      for (const [x, y, r, p, d] of pts) {
        if (x < edge) continue;
        const u = phase(t, 2.82 + 0.686 * (1.04 - x / W), 3.75 + 0.33 * p),
          s = sm(u),
          b = sin(PI * u);
        const xx = mx(x, dx, s) + b * (r - 0.55) * 731,
          yy = mx(y, dy, s) + b * ((p - 0.6) * 801 - 243 * r);
        const scale = (8 - s * 5) * (1 - 0.3 * d);
        if (d < 0.09 && u > 0.12) spark(xx, yy, scale * 1.8, d < 0.04 ? P.ink : P.orange, u * PI);
        else
          roundRect(xx - scale / 2, yy - scale / 2, scale, scale, 1.5, d > 0.75 ? '#ff8341' : P.orange);
      }
    }
    const f = soft(t, 3.58, 4.04);
    if (f > 0) {
      disk(v(524, X), v(523, 701), f * 1750, P.ink);
    }
  }
  function gilt(t) {
    const x = -770 + t * 456;
    return lin(
      x - 525,
      -350,
      x + 552,
      350,
      '#ffc680',
      '#ffde8c',
      '#fff4c5',
      '#f2934b',
      '#ffdb99',
      '#fff7ac',
    );
  }
  function spine(t) {
    const gold = gilt(t);
    // Cloth, foil rules, thumb index and edge of the page block.
    local(() => {
      c.shadowColor = '#0b0310d8';
      c.shadowBlur = 108;
      c.shadowOffsetY = 32;
      roundRect(-308, -391, 635, 811, 26, '#9a2515');
    });
    roundRect(-290, -381, 611, 798, 18, '#e67520');
    for (let j = 0; j < 18; j++) {
      const q = j / 17;
      roundRect(
        -300,
        -393 - j * 1.25,
        602 + 19 * q,
        802,
        14,
        ['#ffbe6b', '#ffcf9c', '#ffe0a5', '#e69956'][j % 4],
      );
    }
    poly(
      [
        [145, 353],
        [217, 353],
        [217, 478],
        [181, 449],
        [145, 478],
      ],
      lin(145, 345, 223, 458, '#461b68', '#8762e9', '#bd96ff'),
    );
    roundRect(
      -323,
      -425,
      633,
      808,
      21,
      lin(-306, -403, 253, 435, '#ff8d47', '#ff5d1d', '#ff4516', '#d93111'),
    );
    roundRect(
      -321,
      -423,
      62,
      804,
      15,
      lin(-323, 0, -259, 0, '#7d1d12', '#e63908', '#ff8147', '#ff5a1a', '#ac290b'),
    );
    line(-252, -422, -252, 381, 2, '#ffae6988');
    local(() => {
      for (let i = 0; i < 210; i++) {
        let y = -419 + 3.79 * i;
        line(-312, y, 298, y, 1, '#fffbd00b');
      }
      for (let i = 0; i < 190; i++) {
        let x = -308 + 3.17 * i;
        line(x, -416, x, 377, 1, '#37051a09');
      }
    });
    for (const inset of [0, 9]) {
      c.strokeStyle = gold;
      c.lineWidth = inset === 0 ? 2.6 : 1.4;
      c.beginPath();
      c.roundRect(-231 + inset, -394 + inset, 511 - inset * 2, 742 - inset * 2, 8);
      c.stroke();
    }
    for (const y of [-360, 316]) for (const x of [-197, 246]) spark(x, y, 16, gold, 0);
    for (const y of [-334, -317, -23, -6, 257, 274]) roundRect(-320, y, 56, 6, 2, gold);
    layer(23, 0, 1, () => {
      fit('Frame', 0, -260, 458, 153, '#391520', 877, -0.076);
      fit('Tricks', 0, -129, 452, 152, '#391520', 877, -0.076);
      const r = 159;
      ring(0, 118, r + 9, 2.2, gold);
      ring(0, 118, r + 18, 1.5, gold);
      disk(0, 118, r, '#231330');
      layer(0, 118, 1, () => {
        for (let j = 0; j < 34; j++) {
          const a = (j * T) / 34 + t * 0.17,
            q = 1 + 0.12 * sin(t + j * 0.37);
          local(() => {
            c.rotate(a);
            ring(0, 56 * q, 35, 1.6, gold, 88);
            if (j % 2 === 0) disk(0, 146, 3, gold);
          });
        }
        disk(0, 0, 74, '#231330');
        ring(0, 0, 77, 1.8, gold);
        spark(0, 0, 61, gold, t * 0.58, 1.16);
        spark(0, 0, 29, '#ff682a', t * 0.58 + 0.3);
      });
      for (const s of [-1, 1])
        for (const k of [0, 1, 2])
          spark(s * (178 + 9 * sin(k * 1.2)), 47 + k * 63, 11 + 5 * sin(t + k * 1.1), gold);
    });
    local(() => {
      c.beginPath();
      c.roundRect(-323, -425, 633, 808, 21);
      c.clip();
      const x0 = -700 + 433 * t;
      c.fillStyle = lin(x0 - 244, -230, x0 + 94, -40, '#fff8cb00', '#fffae226', '#fff8de00');
      c.fillRect(-332, -433, 675, 840);
    });
  }
  function spellbook(t) {
    flood(glow(X * 0.63, Y * 0.85, v(1420, 1490), '#5a2873', '#261638', '#100d17', '#090911'));
    nightField(t, 310, 0.88);
    marginStars(t, 14, 0.85);
    const q = soft(t, 3.33, 4.01);
    const cx = v(487, X),
      cy = v(521, 682);
    const size = v(0.916, 1.086) + 0.016 * t;
    const k = 1 - ease(t, -0.12, 0.81);
    layer(cx, cy + k * 357 + 7 * sin(t * 1.62), size * (1 - 0.31 * k + 0.82 * q), () => spine(t));
    const x = v(1318, X),
      y = v(519, 1429),
      maxw = v(935, 957);
    const text1 = 'See the trick.',
      text2 = 'Copy the prompt.';
    wipeWord(text1, x, y - v(89, 91), maxw, v(156, 151), P.white, t + 0.031, 0.026, 721, -0.06);
    wipeWord(text2, x, y + v(76, 70), maxw, v(149, 156), P.gold, t - 0.04, 0.011, 808, -0.063);
    grain(0.137, 1);
  }
  const gallery = [
    'pleated-halo',
    'glass-ribs',
    'pixel-scatter',
    'harmonic-orb',
    'foil-fold',
    'long-exposure',
    'particle-vortex',
    'kinetic-typography',
    'soap-film',
    'film-burn',
    'paper-rip',
    'grid-fan',
  ];
  function indexWall(t) {
    flood(P.ink);
    const cols = v(5, 3),
      rows = v(3, 5),
      ww = W / cols,
      hh = H / rows,
      gap = 12;
    const z =
      1 + 0.77 * (1 - ease(t, -0.34, 1.43)) - 0.032 * step(t, 1, 3.41) + 0.16 * pow(phase(t, 3.45, 4), 3);
    let k = 0;
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        if (i === (rows - 1) / 2 && abs(j - (cols - 1) / 2) <= 1) continue;
        const id = gallery[k],
          x = X + (j - (cols - 1) / 2) * ww * z,
          y = Y + (i - (rows - 1) / 2) * hh * z;
        const st = [0.21, 0.33, 0.16, 0.23, 0.34, 0.33, 0.12, 0.23, 0.19, 0.12, 0.13, 0.22][k++];
        const a = ease(t, -0.64 + rand(k) * 0.51, 0.81);
        const w = ww - gap,
          h = hh - gap;
        layer(x, y, z * (0.82 + 0.18 * a), () => {
          c.beginPath();
          c.roundRect(-w / 2, -h / 2, w, h, 19);
          c.clip();
          motion(id, st + (t + 0.13) / 6.75, 0.76, w, h);
        });
      }
    const number = 200;
    const size = v(225, 218);
    layer(X, Y, 0.96 + 0.04 * ease(t, -0.24, 0.64), () => {
      word(String(number), 0, -59, size, P.orange, 930, -0.063);
      fit('animations + prompts', 0, 92, v(1094, 961), v(100, 97), P.white, 718, -0.05);
    });
    grain(0.08);
  }
  // Staggered, two-sided sheets connect the cover to the animation library.
  function openPages(t) {
    if (t < 3.06) {
      spellbook(t);
      return;
    }

    if (t < 3.57) spellbook(t);
    else indexWall(t - 4);
    const colors = ['#331955', '#ff5225', '#ffc055', '#fffae2', '#9880ff', '#5126e8', '#ff5824'];
    for (let i = 0; i < colors.length; i++) {
      const p = soft(t, 3.06 + i * 0.074, 3.95 + i * 0.074);
      if (p === 0 || p === 1) continue;
      const x0 = mx(W + 2, -W * 1.17, p),
        l = W * 1.085;
      const bx = sin(PI * p) * W * 0.132;
      c.beginPath();
      c.moveTo(x0, -20);
      c.bezierCurveTo(x0 + bx, H * 0.25, x0 + bx, H * 0.74, x0, H + 20);
      c.lineTo(x0 + l, H + 20);
      c.bezierCurveTo(x0 + l + bx, H * 0.72, x0 + l + bx, H * 0.21, x0 + l, -20);
      c.closePath();
      c.fillStyle = lin(
        x0,
        0,
        x0 + l,
        0,
        [0, '#ffffe2'],
        [0.08, colors[i]],
        [0.89, colors[i]],
        [1, '#401539'],
      );
      c.fill();
      local(() => {
        c.clip();
        spark(x0 + l * 0.51, H * 0.5, 273, '#ffffffaf', 0.6 * p, 1.27);
      });
    }
  }

  function spinFlower(cx, cy, r, angle, theme) {
    const colors = [
      ['#fc4b19', '#fa7817', '#14121b'],
      ['#bfeeff', '#b2d6ff', '#ff6229'],
      ['#fffbdf', '#d8e2ff', '#1733de'],
    ][theme];
    layer(cx, cy, r / 335, () => {
      c.rotate(angle);
      for (let j = 0; j < 18; j++) {
        c.rotate(T / 18);
        const length = 1 + 0.075 * sin(3 * angle + (j * T) / 9);
        disk(0, 188, 51, lin(0, 0, 0, 354, colors[1], colors[0]), 155 * length);
      }
      disk(0, 0, 135, colors[0]);
      disk(0, 0, 118, colors[2]);
      spark(0, 0, 57, colors[1], -angle);
    });
  }

  // Each word does its own stunt. All four occupy the same optical center.
  function heroText(str, x, y, s, w, col, weight = 895, gap = -0.064) {
    return fit(str, x, y, w, s, col, weight, gap);
  }
  function superTitle(a, b, col, amount = 1) {
    const z = amount;
    layer(X, Y, z, () => {
      if (V) {
        heroText(a, 0, -178, 320, 902, col);
        heroText(b, 0, 159, 321, 894, col);
      } else {
        heroText(a + ' ' + b, 0, -13, 365, 1560, col);
      }
    });
  }
  function emblem(x, y, r, t, k) {
    spinFlower(x, y, r, t, k);
    const c1 = k === 1 ? '#ffea88' : '#fcffe7';
    for (let i = 0; i < 9; i++)
      local(() => {
        c.translate(x, y);
        c.rotate(t * 0.43 + (T * i) / 9);
        spark(0, -1.2 * r, r * (0.036 + 0.045 * abs(sin(t * 2 + i))), c1, 0.12 * t, 1.13);
      });
  }
  function typePan(t) {
    const p = soft(t, 0.86, 1.66) + soft(t, 2.21, 3.03),
      speed = abs(sin(PI * p));
    const scale = 0.97 + 0.034 * cos(t * 2.95);
    for (let j = 0; j < 3; j++) {
      const off = (j - p) * W;
      if (abs(off) > W + 4) continue;
      local(() => {
        c.translate(off, 0);
        c.beginPath();
        c.rect(-0.8, -1, W + 2, H + 2);
        c.clip();
        const base = ['#ffcc38', '#1439df', '#ff5427'][j],
          ink = [P.ink, '#fff8e9', '#111016'][j];
        flood(base);
        const x1 = mx(W * 0.19, W * 0.25, 0.45 + 0.39 * cos(t * 1.25)),
          x2 = W - x1;
        const y1 = V ? 293 : 89,
          y2 = H - y1;
        for (let k = 0; k < 2; k++) {
          const x = k === 0 ? x1 : x2,
            y = k === 0 ? y1 : y2;
          const rad = V ? 251 : 201;
          local(() => {
            c.translate(x, y);
            c.scale(1 + 0.32 * speed, 1);
            emblem(0, 0, rad, t * 1.65 + j * 0.42 + k * 0.1, [0, 1, 2][j]);
          });
        }
        spark(W * 0.82, y1 + 53, 52, ink, t * 0.46);
        spark(W * 0.165, y2 - 84, 41, ink, t * 0.49 + 0.6);
        superTitle('Whip', 'pan', ink, scale);
      });
    }
    if (speed > 0.005) {
      const buffer = cache('pan-shutter', () => surface(W, H)),
        g = buffer.getContext('2d');
      g.drawImage(can, 0, 0);
      for (let k = 1; k <= 12; k++) {
        const l = speed * k * 19;
        alpha(0.137 * speed, () => c.drawImage(buffer, l, 0));
        alpha(0.137 * speed, () => c.drawImage(buffer, -l, 0));
      }
      for (let j = 0; j < 47; j++) {
        const x = fract(rand(j + 302) - t * 1.3) * W,
          y = rand(j + 8482) * H;
        line(x, y, x + rand(j + 64) * 442 * speed, y, 1 + rand(j * 6 + 7) * 5, '#ffe2aa88');
      }
    }
    if (t > 3.35) {
      const q = soft(t, 3.35, 4.01);
      const a = (W * q) / 2;
      local(() => {
        c.beginPath();
        c.rect(0, 0, a, H);
        c.rect(W - a, 0, a, H);
        c.clip();
        bluePage(0);
      });
    }
  }
  function bluePage(t) {
    flood(lin(0, 0, 0, H, '#243eeb', '#192cca', '#1835de'));
    for (const a of [0, 1]) {
      const x = W * (a ? 0.77 : 0.23),
        y = H * (V ? (a ? 0.905 : 0.095) : a ? 1.11 : -0.11);
      for (let j = 0; j < 18; j++) {
        const r = 18 + (j + fract(t * 0.64)) * v(23, 27);
        ring(x, y, r, 5 + 1.82 * sin(t + 1.31 * j), '#d8deff');
      }
    }
    superTitle('Paper', 'tear', P.white, 0.966 + 0.038 * ease(t, 0.03, 0.68));
  }
  function typeRip(t) {
    const next = soft(t, 3.28, 3.97),
      power = phase(t, 0.31, 2.86);
    flood(P.orange);
    for (let k = 0; k < 16; k++) {
      const j = k / 16,
        a = j * T + t * 0.06,
        x = X + W * 0.54 * cos(a),
        y = Y + H * 0.59 * sin(a);
      spark(x, y, 148 + 44 * abs(cos(4 * a + t)), k % 2 ? '#ff9855' : '#ff7b39', a + t * 0.42, 1.22);
    }
    superTitle('Paper', 'tear', P.ink, 1 + 0.028 * sin(PI * power));
    const b = cache('untorn-sheet', () => surface(W, H));
    const receiving = cache('bottom-sheet', () => surface(W, H));
    receiving.getContext('2d').drawImage(can, 0, 0);
    bluePage(t);
    b.getContext('2d').drawImage(can, 0, 0);
    c.drawImage(receiving, 0, 0);
    const count = V ? 470 : 301;
    const edges = [];
    for (let k = 0; k <= count; k++) {
      const y = (k / count) * (H + 280) - 140;
      edges.push([
        y,
        (rand(k + 9012) - 0.5) * v(35, 24) + 12 * sin(k * 0.057) + 11 * sin(k * 0.53) + 4 * cos(k * 1.13),
      ]);
    }
    for (const sign of [-1, 1]) {
      const f = phase(t, 0.38, 2.78),
        tension = power * PI * 0.65;
      const shape = edges.map(([y, r]) => {
        const d = y / H;
        const start = phase(f, d * 0.36, 0.79 + d * 0.17);
        const span = pow(sm(start), 1.34) * W * (0.56 + 0.2 * (1 - d));
        return [X + sign * span + r + sin(y * 0.014) * 8, y];
      });
      local(() => {
        const strip = (off, randomness) => [
          [X + sign * W, -150],
          ...shape.map(([x, y], j) => [x + sign * (off + rand(26 * j + sign) * randomness), y]),
          [X + sign * W, H + 150],
        ];
        c.shadowColor = '#1e031888';
        c.shadowBlur = 33;
        c.shadowOffsetX = -sign * 15;
        c.shadowOffsetY = 18;
        poly(strip(-5, -6), '#e7d9be');
        c.shadowColor = 'transparent';
        poly(strip(-6, 9), '#fff8f0');
        poly(strip(2, 11), '#1c33d6');
        c.clip();
        c.translate(sign * W * 0.54 * pow(soft(t, 0.45, 2.82), 2.28), 7 * power);
        c.rotate(sign * power * power * 0.084);
        c.drawImage(b, 0, 0);
        if (sign === 1) {
          c.fillStyle = '#213bdf';
          c.fillRect(W - 1, 0, W, H);
        }
      });
    }
    for (let i = 0; i < 214; i++) {
      const f = phase(t, 0.33 + rand(i + 27) * 1.22, 2.08 + 1.22 * rand(i + 77));
      if (f <= 0 || f >= 1) continue;
      const x = X + (rand(i * 38) - 0.5) * W * 1.35 * f,
        y = rand(i * 17 + 8) * H + 181 * f * f;
      layer(x, y, 1.73 * sin(f * PI), () => {
        c.rotate(f * 6.9 + i);
        poly(
          [
            [1, 0],
            [6, -4],
            [2, 9],
            [-5, 5],
          ],
          i % 4 ? '#fffbdf' : '#536cff',
        );
      });
    }
    if (t < 0.5) alpha(1 - step(t, 0.1, 0.5), () => c.drawImage(b, 0, 0));
    if (next > 0) {
      const r = next * Math.hypot(X, Y) * 1.05;
      disk(X, Y, r, '#ffcc3e');
      spark(X, Y, r * 0.57, '#ff5923', t);
    }
  }
  function letterInk(t) {
    const m = Math.hypot(X, Y);
    flood('#ffcc3e');
    spark(X, Y, m * 0.595, P.orange, 4 + t);
    const inky = 0.883 + 0.105 * ease(t, -0.23, 1.71) + 0.009 * t;
    superTitle('Ink', 'spread', P.ink, inky);
    const q = phase(t, -0.13, 2.66),
      r = m * 1.38 * (1 - pow(1 - q, 2.1));
    const shape = [];
    for (let i = 0; i <= 572; i++) {
      const a = (T * i) / 572,
        size =
          r *
          (0.958 +
            0.081 * sin(5 * a + t) +
            0.058 * cos(7 * a - 0.85 * t) +
            0.049 * sin(13 * a + 0.3 * t) +
            0.046 * cos(23 * a + t) +
            0.098 * (noise(i * 0.156, 6) - 0.5));
      shape.push([X + cos(a) * size * (V ? 1.06 : 1.09), Y + sin(a) * size]);
    }
    for (let i = 0; i < 227; i++) {
      const a = T * rand(i + 557),
        s = sin(PI * q),
        d = rand(i * 13 + 87),
        l = r * (1 + 0.78 * d),
        z = (0.025 + 0.69 * pow(rand(i + 89), 3)) * 43 * s;
      disk(X + cos(a) * l, Y + sin(a) * l, z, '#0d332b', z * (0.88 + 0.81 * d));
    }
    local(() => {
      poly(shape, '#092a28');
      c.clip();
      flood(glow(X, Y, m, '#0d3e2d', '#06312c', '#062723'));
      for (let k = 0; k < 9; k++) {
        const a = (T * k) / 9 + t * 0.139;
        const x = X + cos(a) * W * 0.415,
          y = Y + sin(a) * H * 0.433;
        if (abs(y - Y) > v(251, 392)) spark(x, y, 22 + 25 * abs(sin(t * 1.56 + a)), P.mint, t * 0.27 + a);
      }
      superTitle('Ink', 'spread', P.mint, inky);
    });
    if (t > 3.32) disk(X, Y, m * 1.04 * soft(t, 3.32, 4), '#ff5727');
  }
  function wordPortal(t) {
    const s = V ? 245 : 246,
      txt = V ? 'the ' : 'Through the ';
    const control = V ? 'the O' : 'Through the O';
    const f = findSize(control, W * 0.859, s, 835, -0.068),
      w = measure(control, f, 835, -0.068);
    const a0 = measure(txt, f, 835, -0.068),
      last = measure('O', f, 835, -0.068);
    const cx = X - w * 0.5 + a0 + last * 0.5 - f * 0.068,
      cy = Y + v(-1, 116);
    const q = step(t, 1.65, 2.84),
      zoom = 1 + (pow(step(t, 1.94, 3.64), 1.78) * 1.23 * Math.hypot(X, Y)) / (0.2 * f);
    const x = mx(cx, X, q),
      y = mx(cy, Y, q);
    layer(X - v(0, 109), Y, 1 + 0.013 * t, () =>
      motion('type-portal', 0.806, 0.7, W * v(1.09, 1.24), H * 1.04),
    );
    local(() => {
      c.translate(x, y);
      c.scale(zoom, zoom);
      c.translate(-cx, -cy);
      c.fillStyle = '#ff5727';
      c.beginPath();
      c.rect(-W, -H, 3 * W, 3 * H);
      c.ellipse(cx, cy, f * 0.208, f * 0.237, 0, 0, T);
      c.fill('evenodd');
      const ink = P.ink;
      if (V) heroText('Through', X, Y - 158, 242, W * 0.86, ink, 835, -0.068);
      font(f, 835, -0.068);
      c.fillStyle = ink;
      c.fillText(txt, X - w / 2, cy + f * 0.332);
      c.beginPath();
      c.ellipse(cx, cy, f * 0.383, f * 0.38, 0, 0, T);
      c.ellipse(cx, cy, f * 0.205, f * 0.235, 0, 0, T);
      c.fillStyle = ink;
      c.fill('evenodd');
      for (let j = 0; j < 4; j++) {
        const a = j * PI * 0.5 + t * 0.8;
        const px = X + W * 0.34 * cos(a),
          py = Y + H * 0.375 * sin(a);
        if (abs(py - Y) > v(214, 383)) spark(px, py, 31 + 18 * cos(a * 2 + t), P.white, t * 0.28 + j);
      }
    });
  }
  function kineticChoices(t) {
    if (t < 4) typePan(t);
    else if (t < 8) typeRip(t - 4);
    else if (t < 12) letterInk(t - 8);
    else wordPortal(t - 12);
    grain(0.17, 0);
  }

  // A four-frame filmstrip links the title animation to the matching real study.
  function chooseMove(t) {
    kineticChoices(t);
    const artHeight = v(844, 1380);
    const f = cache('demo-frame', () => surface(W, H)),
      g = f.getContext('2d');
    g.drawImage(can, 0, 0);
    flood(P.ink);
    c.drawImage(f, 0, Y - artHeight / 2, W, artHeight, 0, 0, W, artHeight);
    const ids = ['whip-pan-transition', 'paper-rip', 'ink-spill', 'type-portal'];
    const cues = [0.15, 0.53, 0.384, 0.096];
    const k = min(3, floor(t / 4)),
      u = t - 4 * k;
    const spacing = v(249, 232),
      stageWidth = v(211, 193),
      stageHeight = v(131, 144);
    const x0 = V ? X - 1.5 * spacing : 970;
    const y = v(963, 1652);
    const arrive = ease(t, -0.24, 0.42);
    const ask = 'Pick a transition.';
    if (V) {
      fit(ask, X, 1470, 926, 84, P.white, 724, -0.044);
    } else {
      fit(ask, 111, y, 691, 84, P.white, 726, -0.052, 'left');
    }
    let focus = x0 + spacing * k;
    for (let i = 0; i < ids.length; i++) {
      const x = x0 + spacing * i;
      const s = i === k ? 1 + 0.064 * sin(PI * step(u, 0, 0.62)) : 1;
      const a = i === k ? 1 : 0.7;
      local(() => {
        layer(x, y, s * arrive, () => {
          const w = stageWidth,
            h = stageHeight;
          if (i === k) {
            c.beginPath();
            c.roundRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 22);
            c.lineWidth = 6;
            c.strokeStyle = i === 3 && t > 14.4 ? P.mint : P.orange;
            c.stroke();
          }
          alpha(a, () => {
            c.beginPath();
            c.roundRect(-w / 2, -h / 2, w, h, 13);
            c.clip();
            motion(ids[i], cues[i], i === 3 ? 0.7 : 0.6, w, h, w * 1.7, h * 1.7);
          });
        });
      });
    }
    if (t > 13.86) {
      const a = ease(t, 13.86, 14.59);
      layer(focus + stageWidth / 2 - 4, y - stageHeight / 2 + 9, a, () => {
        disk(0, 0, 34, '#131319');
        disk(0, 0, 29, P.mint);
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(-13, -1);
        c.lineTo(-4, 9);
        c.lineTo(13, -9);
        c.lineWidth = 6;
        c.strokeStyle = '#131319';
        c.stroke();
      });
    }
  }
  function measure(text, f, weight = 810, gap = -0.071) {
    font(f, weight, gap);
    return c.measureText(text).width - f * gap;
  }
  function findSize(str, width, size, weight = 810, gap = -0.071) {
    return min(size, (width / measure(str, size, weight, gap)) * size);
  }
  function briefing(t) {
    const w = W * 0.853,
      cy = Y - v(36, 40),
      s = V ? 205 : 189;
    const title = 'Tell your AI';
    const style = V
      ? ['Fly', 'through', 'the O', 'into the', 'sunrise.']
      : ['Fly through the O', 'into the sunrise.'];
    const gap = -0.068;
    const size = findSize(style[V ? 1 : 0], w, s, 828, gap);
    const left = (W - w) * 0.5;
    const lineH = size * 1.036;
    const ty = cy - v(0.06, 1.28) * lineH;
    const shade = P.ink;
    const stage = V ? 2 : 0,
      os = style[stage];
    const aWidth = measure(os, size, 828, gap);
    const before = measure(os.slice(0, -1), size, 828, gap);
    const oWidth = measure('O', size, 828, gap);
    const x0 = X - aWidth / 2;
    const ox = x0 + before + oWidth * 0.48 + gap * size,
      oy = ty + lineH * stage;
    const zoom = step(t, 5.37, 7.39);
    const brighten = step(t, 3.93, 4.35);
    const lens = step(t, 5.24, 6.18);
    const x = mx(ox, X, lens),
      y = mx(oy, Y, lens);
    const scale =
      (1 + 0.023 * max(0, t - 3.38)) * (1 + pow(zoom, 2.1) * (Math.hypot(X, Y) / (0.206 * size) + 0.22));
    const radius = size * 0.208 * scale;
    if (t > 3.83) {
      sunrise(sat((t - 4.36) / 5.6), false);
    } else flood(P.white);
    local(() => {
      c.translate(x, y);
      c.scale(scale, scale);
      c.translate(-ox, -oy);
      c.beginPath();
      c.rect(-W, -H, 3 * W, 3 * H);
      c.ellipse(ox, oy, 0.211 * size, 0.235 * size, 0, 0, T);
      c.fillStyle = P.white;
      c.fill('evenodd');
      const headline = ty - v(1.22, 1.04) * lineH,
        hs = v(91, 84),
        advance = ease(t, -0.38, 0.36);
      alpha(advance, () => {
        const textW = measure(title, hs, 718, -0.046);
        const ax = X - (textW + hs * 1.16) / 2,
          ay = headline + 23 * (1 - advance);
        word(title, ax + hs * 1.24, ay, hs, P.ink, 718, -0.046, 'left');
        spark(ax + hs * 0.51, ay, hs * 0.51, P.orange, 0.57 * t);
        spark(ax + hs * 0.95, ay - hs * 0.37, hs * 0.21, '#753bea', 0.72 * t);
      });
      for (let i = 0; i < style.length; i++) {
        const rel = t - i * v(0.15, 0.078) + 0.43;
        const y0 = ty + i * lineH;
        const col = i > stage ? '#ec4b19' : shade;
        if (i !== stage) {
          wipeWord(style[i], X, y0, w, size, col, rel, 0.011, 828, gap);
          continue;
        }
        const q = ease(rel, 0.09, 0.56);
        alpha(q, () => {
          const yy = y0 + 56 * (1 - q);
          font(size, 828, gap);
          c.fillStyle = col;
          c.fillText(os.slice(0, -1), x0, yy + 0.331 * size);

          const k = 1 + sin(PI * step(t, 3.88, 4.78)) * 0.132;
          c.beginPath();
          c.ellipse(ox, yy, 0.375 * size * k, 0.374 * size * k, 0, 0, T);
          c.ellipse(ox, yy, 0.207 * size, 0.233 * size, 0, 0, T);
          c.fillStyle = P.orange;
          c.fill('evenodd');
          if (brighten < 1) alpha(1 - brighten, () => disk(ox, yy, 0.211 * size, P.white, 0.237 * size));
        });
      }
    });
    if (t > 4.82 && t < 7.5 && radius > 0) {
      const pulse = sin(PI * phase(t, 4.82, 7.49));
      for (let j = 0; j < 7; j++)
        alpha(pulse * 0.55 * (1 - j / 8), () =>
          ring(x, y, radius * (1.82 + j * 0.23), 1.7 + 0.91 * j, '#ffac62', radius * (1.82 + j * 0.23)),
        );
    }
    grain(0.057, 1);
  }

  function symbolTurn(t) {
    // Anchor the cut to the sunrise, then trade the disk through related silhouettes.
    const index = Math.min(3, floor((t - 5.83) / 0.535)),
      localTime = t - 5.83 - index * 0.535;
    const k = max(0, index),
      push = ease(localTime, 0, 0.51),
      r = v(252, 270) * (1 + 0.06 * push);
    if (k === 0) {
      flood('#ffc932');
      spinFlower(X, Y, r * 1.36, 0.53 + t * 1.58, 0);
    } else if (k === 1) {
      flood('#f65020');
      for (let j = 0; j < 26; j++) ring(X, Y, j * 47 + 43 * push, 7 + 0.21 * j, '#ffb490');
      disk(X, Y, r, P.ink);
      spark(X, Y, r * 0.75, P.white, localTime * 1.29, 1.04);
    } else if (k === 2) {
      flood('#2238d3');
      for (let i = 0; i < 22; i++)
        layer(X, Y, 1, () => {
          c.rotate((T * i) / 22 + t * 1.6);
          disk(0, r * 0.9, 34, '#b89bff', r * 0.624);
        });
      disk(X, Y, r * 0.67, P.ink);
      spark(X, Y, 118, '#fff7b1', t * 2.9);
    } else {
      flood(P.ink);
      layer(X, Y, 1, () => {
        for (let i = 0; i < 39; i++) {
          c.rotate(T / 39);
          ring(0, 143 + 16 * push, 87, 3, gilt(t - 4), 224);
        }
        disk(0, 0, 177, P.ink);
        spark(0, 0, 145, P.gold, localTime * 1.83);
      });
    }
    grain(0.14, 2);
  }
  function fly(t) {
    if (t < 3.41) {
      briefing(4 + t);
      return;
    }
    if (t < 5.83) {
      sunrise(sat((t - 0.36) / 5.6), false);
      const q = step(t, 5.14, 5.89);
      if (q > 0.001) {
        const sx = X + v(66, 26) + v(35, 22) * sin(0.82),
          sy = H * 0.664 - v(25, 42) - v(269, 351);
        disk(
          mx(sx, X, q),
          mx(sy, Y, q),
          v(180, 185) + q * 920,
          glow(X, Y, 1180, '#fff5b6', '#ffcb47', '#ff9337'),
        );
      }
      return;
    }
    symbolTurn(t);
  }
  function sparkleFlight(t) {
    for (let j = 0; j < 122; j++) {
      const p = rand(1208 + j),
        a = j * 2.3999632 + 0.026 * t;
      const u = fract(t * 0.115 + p),
        x = X + cos(a) * (W * 0.27 + 0.39 * u * u * W),
        y = Y + sin(a) * (H * 0.29 + 0.44 * u * u * H);
      const s = sin(PI * u) * (0.34 + 1.27 * rand(j * 5 + 2743));
      const p2 = j % 4;
      alpha((0.28 + 0.68 * u) * min(1, max(0, (abs(y - Y) - 0.26 * H) / 99), 1), () => {
        if (j % 3 === 0)
          spark(
            x,
            y,
            s * (7 + 14 * rand(j + 42)),
            [P.gold, '#f7b2db', P.lavender, P.orange][p2],
            a + t * 0.42,
          );
        else disk(x, y, s * 2.47, P.gold);
      });
    }
  }
  function outro(t) {
    flood(glow(X, Y, v(1390, 1450), '#2c1b39', '#160f23', '#090910'));
    nightField(t, 216, 0.37);
    sparkleFlight(t);
    const q = ease(t, -0.16, 0.84);
    const y = v(293, 658) + 13 * (1 - q);
    const size = findSize('Frame Tricks', v(1440, 938), v(207, 155), 800, -0.065);
    const open = soft(t, -0.04, 0.42);
    const w = measure('Frame Tricks', size, 800, -0.065);
    const x = mx(X, V ? X : X - w / 2 - 46, open),
      y0 = mx(y, V ? y - 215 : y, open);
    logo(x, y0, mx(307, v(231, 214), open), t + 0.47);
    const dx = V ? X : X + 134;
    alpha(ease(t, 0.31, 0.77), () =>
      wipeWord('Frame Tricks', dx, y + (1 - q) * 16, w + 9, size, P.white, t - 0.343, 0.015, 800, -0.065),
    );
    const gy = y + v(492, 524);
    alpha(ease(t, 0.63, 1.09), () =>
      fit(
        '200 free animations + prompts',
        X,
        gy + 28 * (1 - ease(t, 0.63, 1.09)),
        W * 0.87,
        v(86, 73),
        P.gold,
        671,
        -0.039,
      ),
    );
    const yt = y + v(268, 269);
    alpha(ease(t, -0.5, 0.35), () => {
      const str = 'frametricks.com';
      const textSize = findSize(str, W * 0.842, v(122, 107), 732, -0.028);
      roundRect(W * 0.048, yt - textSize * 0.85, W * 0.904, textSize * 1.7, textSize * 0.36, P.white);
      const span = word(str, X, yt, textSize, P.ink, 732, -0.028);
      const amount = step(t, 1.66, 2.73),
        lineY = yt + 0.643 * textSize;
      line(X - span / 2, lineY, X - span / 2 + span * amount, lineY, 6.2, P.orange);
      spark(X - span * 0.5 + span * amount, lineY, 14 + 10 * sin(t * 2.22), P.orange, t * 0.47);
    });
    grain(0.09, 1);
  }
  // Frame ranges come from the final 60 fps edit. Drawing never advances a clock.
  return function render(frame) {
    const t = frame / 26;
    c.resetTransform();
    c.beginPath();
    c.clearRect(0, 0, W, H);
    c.save();
    try {
      if (t < 4) vision(t);
      else if (t < 8) loseType(t - 4);
      else if (t < 12.42) openPages(t - 8);
      else if (t < 16) indexWall(t - 12);
      else if (t < 32) chooseMove(t - 16);
      else if (t < 44) throw new RangeError('The site walkthrough is a separate recording');
      else if (t < 48) briefing(t - 44);
      else if (t < 56) fly(t - 48);
      else if (t < 64) outro(t - 56);
      else throw new RangeError('Frame outside the launch film');
    } finally {
      c.restore();
    }
  };
}
