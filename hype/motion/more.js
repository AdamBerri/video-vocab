// The studies are functions of normalized loop time. No history buffer or
// random state is needed to compare settings or seek to an exact beat.
const assets = new Map();
function cachedArt(key, make) {
  if (!assets.has(key)) assets.set(key, make());
  return assets.get(key);
}
function artboard(width, height, paint) {
  const layer = document.createElement('canvas');
  layer.width = width;
  layer.height = height;
  paint(layer.getContext('2d'));
  return layer;
}
function moreMotion(env) {
  const {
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
    poly,
    lin,
    radial,
    type,
    shadow,
    ball,
    chrome,
    pearl,
    black,
    paper,
    poster,
    landscape,
  } = env;
  const pi = Math.PI,
    a = t * tau,
    p = sweep(t),
    ink = '#12101b',
    dark = '#0b0b19',
    white = '#fffdf6',
    violet = '#6b4aff',
    lime = '#d3fc50',
    orange = '#ff5427',
    blue = '#183ee7';
  const mix = (x, y, k) => x + (y - x) * k,
    mod = (x) => x - Math.floor(x);
  const hold = (start = 0.08, end = 0.63, release = 0.83) => ease(t, start, end) - ease(t, release, 1);
  const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, i / (n - 1)));
  const scene = (fn, scale = S, x = X, y = Y, rot = 0) => {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.rotate(rot);
    fn();
    c.restore();
  };
  const mask = (x, y, w, h, fn) => {
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    fn();
    c.restore();
  };
  const line = (pts, col, width = 2) => {
    c.beginPath();
    for (const xy of pts) c.lineTo(...xy);
    c.lineWidth = width;
    c.strokeStyle = col;
    c.stroke();
  };
  const ring = (x, y, r, col, width = 2, start = 0, end = tau) => {
    c.beginPath();
    c.arc(x, y, r, start, end);
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke();
  };
  const box = (x, y, w, h, r, col) => {
    c.fillStyle = col;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  const label = (str, x, y, size, col, font = 'Plex') => {
    c.font = '500 ' + size + 'px ' + font + ', sans-serif';
    c.fillStyle = col;
    c.textAlign = 'left';
    c.fillText(str, x, y);
  };
  const glow = (x, y, r, rgb, power = 1) =>
    disk(
      x,
      y,
      r,
      radial(
        x,
        y,
        r,
        'rgba(' + rgb + ',' + power + ')',
        'rgba(' + rgb + ',' + power * 0.16 + ')',
        'rgba(' + rgb + ',0)',
      ),
    );
  const fade = (v, fn) => {
    c.save();
    c.globalAlpha *= clamp(v);
    fn();
    c.restore();
  };
  const star = (x, y, r, k, n, col, turn = 0) =>
    poly(
      seq(n * 2, (i) => {
        const b = turn + (pi * i) / n;
        return [x + r * cos(b) * (i % 2 ? k : 1), y + r * sin(b) * (i % 2 ? k : 1)];
      }),
      col,
    );
  const strokeHue = (v, l = 65) => 'hsl(' + v + ' 93% ' + l + '%)';
  const metal = ['#fff7e4', '#ffba6c', '#fe6429', '#a6230c', '#5b0a18', '#ff5c36', '#ffa074'];
  const silver = ['#fff', '#ceefff', '#5aacf8', '#1c3eb5', '#150d4b', '#38d2fa', '#674adc'];
  const atm = () => fill(radial(X, Y, Math.max(X, 520), '#312049', '#151329', '#080815'));
  const bead = (x, y, r, palette) => {
    const sp = cachedArt(palette[3], () =>
      artboard(120, 120, (g) => {
        const col = g.createRadialGradient(39, 33, 0, 39, 33, 90);
        palette.forEach((v, i) => col.addColorStop(i / (palette.length - 1), v));
        g.fillStyle = col;
        g.beginPath();
        g.arc(60, 60, 59, 0, tau);
        g.fill();
      }),
    );
    c.drawImage(sp, x - r, y - r, r * 2, r * 2);
  };
  const render3 = (points) => {
    points.sort((m, n) => m[2] - n[2]);
    for (const [x, y, z, r, pal] of points) {
      const k = 1050 / (1050 - z);
      bead(x * k, y * k, r * k, pal);
    }
  };
  const rot3 = ([x, y, z], pitch, yaw, roll = 0) => {
    let i = x * cos(yaw) + z * sin(yaw),
      j = z * cos(yaw) - x * sin(yaw),
      k = y * cos(pitch) - j * sin(pitch);
    return [i * cos(roll) - k * sin(roll), i * sin(roll) + k * cos(roll), j * cos(pitch) + y * sin(pitch)];
  };
  const project = ([x, y, z]) => [(x * 1000) / (1000 - z), (y * 1000) / (1000 - z)];
  c.lineCap = c.lineJoin = 'round';
  switch (id) {
    case 'particle-vortex': {
      fill(radial(X, Y, Math.max(460, X), '#280e54', '#13082f', '#070713', '#05050e'));
      const density = c.canvas.width < 250 ? 1450 : 4300;
      const dust = ['#fff5c7', '#ff6645', '#ff65bd', '#cc76ff', '#65beff', '#86fcff'];
      scene(
        () => {
          c.globalCompositeOperation = 'lighter';
          for (let j = 0; j < 6; j++) {
            const path = [];
            for (let k = 0; k < 100; k++) {
              const v = k / 99,
                r = 62 + v * 395,
                b = a + (j * tau) / 6 + (1 - v) ** 2 * (1.8 + u * 5 + p * 2.9);
              path.push([cos(b) * r, sin(b) * r * 0.63]);
            }
            for (const w of [46, 25, 9]) line(path, dust[j] + '11', w);
          }
          for (let i = 0; i < density; i++) {
            const v = rand(i + 8),
              j = i % 6,
              trail = 0.5 + 0.5 * cos(13 * v - a * 2);
            const r = 62 + v * 395 - 13 * p + (rand(5 * i) - 0.5) * (17 + v * 32);
            const b =
              a +
              (j * tau) / 6 +
              (1 - v) ** 2 * (1.8 + u * 5 + p * 2.9) +
              (rand(i + 163) - 0.5) * (0.26 + 0.48 * trail);
            const x = cos(b) * r,
              y = sin(b) * r * 0.63 + sin(v * 18 + a * 2) * 12 + (rand(i + 413) - 0.5) * (i % 9 ? 21 : 120),
              w = 1.05 + 2.75 * rand(i + 441) ** 3;
            c.globalAlpha = (0.53 + rand(3 * i) * 0.47) * (1 - 0.61 * v);
            c.fillStyle = dust[j];
            c.fillRect(x, y, w, w);
            if (!(i % 31)) {
              c.globalAlpha = 0.76;
              disk(x, y, w * 1.28, white);
              glow(x, y, 18, '191,119,255', 0.64);
            }
          }
        },
        Math.min(1, W / 850),
        X,
        Y,
        -0.25,
      );
      break;
    }
    case 'magnetic-type': {
      fill(blue);
      const field = cachedArt(
        'magnet-' + document.fonts.status,
        () =>
          artboard(196, 76, (g) => {
            g.fillStyle = '#fff';
            g.font = '950 77px DM, sans-serif';
            g.textAlign = 'center';
            g.fillText('PULL', 98, 65, 190);
          })
            .getContext('2d')
            .getImageData(0, 0, 196, 76).data,
      );
      scene(() => {
        c.fillStyle = white;
        for (let i = 0; i < field.length; i += 8) {
          if (field[i + 3] < 90) continue;
          const n = i / 4,
            d = rand(n) * 0.23,
            k = 1 - ease(t, d, d + 0.37) + ease(t, 0.73 + d * 0.27, 0.995);
          const r = (45 + 330 * u) * k * Math.sqrt(rand(i + 55)),
            b = rand(n + 7) * tau + k;
          c.fillRect(
            ((n % 196) - 98) * 4 + cos(b) * r,
            (Math.floor(n / 196) - 38) * 4 + sin(b) * r,
            3.4,
            3.4,
          );
        }
      });
      break;
    }
    case 'starburst': {
      fill('#120d21');
      scene(() => {
        const g = phase(t, 0.09, 0.93);
        glow(0, 0, 54 + 130 * sin(pi * g), '255,110,48', 1 - g);
        c.globalCompositeOperation = 'lighter';
        for (let i = 1; i <= 370; i++) {
          const b = i * 2.39996,
            r = (0.25 + 0.75 * rand(i)) * (12 + (225 + 300 * u) * (1 - (1 - g) ** 3));
          const len = 2 + rand(43 * i) * 125 * g * (1 - g) * 3.3;
          c.globalAlpha =
            (1 - ease(g, 0.38 + 0.28 * rand(i + 33), 1)) * (0.35 + 0.65 * rand(i * 9)) * ease(t, 0, 0.08);
          line(
            [
              [r * cos(b), r * sin(b)],
              [(r + len) * cos(b), (r + len) * sin(b)],
            ],
            i % 4 === 0 ? '#ffcc67' : '#f55125',
            0.75 + rand(i + 77) * 2.5,
          );
        }
      });
      break;
    }
    case 'current-field': {
      fill('#031d22');
      for (let j = 0; j < 29; j++) {
        const q = j / 28,
          k = (27 + 76 * u) * sin(pi * q);
        c.strokeStyle = strokeHue(155 + 47 * sin(q * 5 + a), 50 + 23 * cos(4 * q + a));
        c.lineWidth = 2.6;
        c.beginPath();
        for (let i = -1; i < W / 19 + 1; i++) {
          const x = (i + mod(t * 3)) * 19,
            b = x / 157 - a + q * 3,
            y = 55 + q * 490 + k * (sin(b) + 0.32 * sin(2 * b + q * 4));
          c.moveTo(x, y);
          c.lineTo(x + 12, y + ((12 * k) / 157) * (cos(b) + 0.64 * cos(2 * b + 4 * q)));
        }
        c.stroke();
      }
      break;
    }
    case 'snow-globe': {
      fill(lin(0, 0, 0, H, '#121e4c', '#6268ae', '#ffbcbd'));
      disk(X + W * 0.13, 164, 76, '#ffebd6');
      for (let j = 0; j < 3; j++) {
        const snow = j === 2 ? white : '#fff9';
        for (let i = 0; i < 92; i++) {
          let n = j * 180 + i;
          disk(
            W * mod(rand(n * 2 + 2) + sin(a + 3 * n) * (0.01 + j * 0.034 * u)),
            H * mod(rand(n + 24) + (j === 2 ? 2 : 1) * t),
            0.9 + rand(n + 55) * (j + 0.4) * (1 + u),
            snow,
          );
        }
        if (j === 2) break;
        let color = j ? '#101832' : '#434a87';
        for (let x = -8; x < W + 30; x += 18) {
          let y = 340 + j * 149 + 43 * cos(x / 143 + j * 3),
            h = (26 + 88 * rand(x + 8)) * (j + 0.5);
          rect(x - 10, y - 1, 22, H - y + 10, color);
          poly(
            [
              [x - 22, y + 2],
              [x, y - h],
              [x + 22, y + 2],
            ],
            color,
          );
        }
      }
      break;
    }
    case 'constellation': {
      atm();
      const pts = seq(61, (i) => [
          W * (0.055 + 0.89 * rand(i + 17)) + 52 * cos(a + 5 * i),
          78 + 440 * rand(i + 7) + 63 * sin(a + i * 12),
        ]),
        limit = 55 + u * 163;
      pts.forEach(([x, y], i) => {
        for (let j = 0; j < i; j++) {
          const [x1, y1] = pts[j],
            d = Math.hypot(x1 - x, y1 - y);
          if (d < limit)
            line(
              [
                [x, y],
                [x1, y1],
              ],
              'rgba(179,159,255,' + (1 - d / limit) + ')',
              1.8,
            );
        }
        glow(x, y, 20, '137,99,255');
        disk(x, y, 1.7 + 3 * rand(i), white);
      });
      break;
    }
    case 'fountain': {
      fill('#120e20');
      shadow(X, 527, 241, 42);
      scene(() => {
        for (let i = 1; i <= 265; i++) {
          const v = mod(t + rand(i)),
            h = 233 + 211 * rand(i + 555),
            x = (rand(i * 5) - 0.5) * (155 + 646 * u) * v,
            y = 208 - 4 * h * v * (1 - v);
          c.globalAlpha = clamp((1 - v) * 6);
          bead(x, y, 2 + 8 * rand(i * 31), [metal, pearl, chrome][i % 3]);
        }
      });
      break;
    }
    case 'warp-speed': {
      fill('#09091c');
      glow(X, Y, 260, '83,42,163', 0.37);
      for (let i = 1; i <= 435; i++) {
        const z = mod(rand(i) + t - 0.128 * sin(a)),
          b = rand(7 * i) * tau,
          r = (6 + 21 * rand(i + 4)) / (1.015 - z);
        const outer = r * (1.02 + u * p * 1.89);
        line(
          [
            [X + r * cos(b), Y + r * sin(b)],
            [X + outer * cos(b), Y + outer * sin(b)],
          ],
          ['#aebaff', '#a167ff', '#fffaf9'][i % 3],
          0.5 + z * z * 1.8,
        );
      }
      break;
    }
    case 'point-cloud': {
      fill('#021b28');
      scene(() => {
        const k = p ** 0.74;
        for (let j = 0; j < 33; j++) {
          const b = (j / 32 - 0.5) * pi;
          for (let i = 0; i < 65; i++) {
            const v = i / 64,
              th = v * tau + a,
              R = 194 + 49 * u,
              z = k * R * cos(b) * cos(th);
            const x = mix((v - 0.5) * 642, R * cos(b) * sin(th), k),
              y = mix((j - 16) * 12, R * sin(b), k);
            disk(x, y, 2.5 + z * 0.005, strokeHue(181 + z * 0.16, 60 + z * 0.14));
          }
        }
      });
      break;
    }
    case 'spectrum': {
      fill('#1a1029');
      scene(() => {
        for (let i = 0; i < 73; i++) {
          c.rotate(tau / 73);
          const h = (0.5 + 0.25 * sin(i * 0.43 + a * 2) + 0.25 * cos(i * 0.258 - a * 3)) * (0.35 + 0.65 * p);
          for (let j = 0; j < 2 + h * (5 + 13 * u); j++)
            disk(0, 87 + j * 10, 3.9, strokeHue(335 + 31 * sin(a + i * 0.26) + j * 2, 48 + j * 2.3));
        }
      });
      break;
    }
    case 'ribbon-knot': {
      fill(radial(X, Y, Math.max(X, 570), '#431644', '#230c2d', '#10091a'));
      scene(() => {
        const pts = seq(c.canvas.width < 260 ? 145 : 550, (i, k) => {
          const b = tau * k;
          const xyz = rot3(
            [(sin(b) + 2 * sin(2 * b)) * 73, (cos(b) - 2 * cos(2 * b)) * 73, -sin(3 * b) * 93],
            0.32 + 0.42 * sin(a),
            a,
            0.32,
          );
          return [...xyz, 16 + u * 32, metal];
        });
        shadow(0, 246, 244, 23);
        render3(pts);
      });
      break;
    }
    case 'accordion': {
      fill('#eedccc');
      scene(() => {
        const theta = 0.15 + p * (0.45 + 0.91 * u),
          w = 50 * cos(theta),
          depth = 50 * sin(theta);
        shadow(0, 209, 355, 50, 0.5);
        for (let i = 0; i < 12; i++) {
          const x = (i - 6) * w,
            y = i % 2 ? depth : 0,
            z = depth - y;
          const f = (x, h, y) => [x + 0.41 * y + h * 0.14, h + y * 0.62 + 0.16 * x];
          poly(
            [f(x, -180, y), f(x + w, -180, z), f(x + w, 160, z), f(x, 160, y)],
            i % 2 ? lin(x, 0, x + w, 0, '#80311a', '#f56432') : lin(x, -80, x + w, 0, '#ff9a60', '#ff7630'),
          );
        }
      });
      break;
    }
    case 'metaballs': {
      fill('#ffcfdb');
      scene(() => {
        const dist = 192 * (1 - p),
          r = 106 + (1 - dist / 192) * 26,
          h = clamp(1 - (dist - 62) / (81 + u * 88)),
          col = lin(0, -128, 0, 141, '#ab75fb', '#752dd4', '#2d1e99', '#5203b1');
        if (h > 0) {
          c.beginPath();
          c.moveTo(-dist, -r);
          c.bezierCurveTo(-dist * 0.43, -r * h ** 2, dist * 0.43, -r * h ** 2, dist, -r);
          c.lineTo(dist, r);
          c.bezierCurveTo(dist * 0.43, r * h ** 2, -dist * 0.43, r * h ** 2, -dist, r);
          c.closePath();
          c.fillStyle = col;
          c.fill();
        }
        for (const x of [-dist, dist]) disk(x, 0, r, col);
        disk(-dist - 39, -r * 0.64, 30, '#ffffff66', 9);
      });
      break;
    }
    case 'bloom': {
      fill('#15111d');
      scene(() => {
        const n = Math.round(9 + 16 * u);
        for (let k = 0; k < 3; k++)
          for (let i = 0; i < n; i++) {
            const d = 88 + (183 - k * 66) * p;
            scene(
              () => {
                c.beginPath();
                c.moveTo(0, 0);
                c.bezierCurveTo(-d * 0.46, -d * 0.52, -d * 0.19, -d * 0.85, 0, -d);
                c.bezierCurveTo(d * 0.32, -d * 0.64, d * 0.41, -d * 0.2, 0, 0);
                c.fillStyle = lin(0, 0, 0, -d, '#33062b', '#cf1c4d', k === 2 ? '#ffe680' : '#fc815c');
                c.fill();
                c.strokeStyle = '#ffc265';
                c.lineWidth = 0.8;
                c.stroke();
              },
              1,
              0,
              0,
              (tau * i) / n + (k % 2 ? -1 : 1) * a + k * 0.17,
            );
          }
        disk(0, 0, 32, '#ffc765');
      });
      break;
    }
    case 'supershape': {
      fill('#fd6129');
      scene(() => {
        const e = 2 / (2 + (2 + 25 * u) * p);
        for (let j = 0; j < 13; j++) {
          const f = (z) => Math.sign(z) * abs(z) ** e * (226 - j * 16);
          poly(
            seq(241, (i, k) => [f(cos(k * tau)), f(sin(k * tau))]),
            j % 2 ? '#fd6129' : black,
          );
        }
      });
      break;
    }
    case 'mobius': {
      atm();
      scene(() => {
        const pt = (b, s) => {
          const r = 182 + s * cos(b / 2);
          return rot3([r * cos(b), r * sin(b), s * sin(b / 2)], 0.84 + 0.42 * sin(a), 0.54 * cos(a), a);
        };
        const faces = [],
          n = 148,
          w = 36 + 58 * u;
        for (let i = 0; i < n; i++) {
          const b = (tau * i) / n,
            z = (tau * (i + 1.08)) / n;
          for (let j = 0; j < 6; j++) {
            const l = w * (j / 3 - 1),
              r = l + w * 0.34,
              f = [pt(b, l), pt(b, r), pt(z, r), pt(z, l)];
            faces.push([
              f,
              pt(b, (r + l) / 2)[2],
              strokeHue(217 + 48 * sin(0.5 * b + a), 52 + 25 * cos(b + a + 0.15 * j) + j * 2),
            ]);
          }
        }
        for (const [f, z, h] of faces.sort((a, b) => a[1] - b[1])) {
          poly(f.map(project), h);
          c.lineWidth = 1.3;
          c.strokeStyle = h;
          c.stroke();
        }
      });
      break;
    }
    case 'contour-lines': {
      fill('#062e24');
      scene(() => {
        for (let j = 0; j < 39; j++) {
          const r = 12 + j * 5.12;
          line(
            seq(135, (i, v) => {
              const b = tau * v,
                R =
                  r *
                  (1 +
                    (0.05 + u * 0.24) * (sin(3 * b + a + r * 0.011) + 0.48 * cos(b * 6 - 2 * a - 0.012 * r)));
              return [1.29 * R * cos(b), R * sin(b)];
            }),
            strokeHue(68 + j * 2, 54 + 16 * cos(0.21 * j - a)),
            1.95,
          );
        }
      });
      break;
    }
    case 'woven-loop': {
      fill('#f6d5be');
      scene(
        () => {
          const size = 43,
            step = 78;
          const thread = (i, across, short = false) => {
            const x = (i - 3) * step;
            line(
              seq(80, (j, k) => {
                let b = (k - 0.5) * (across ? 622 : 491),
                  y = (across ? x * 0.72 : x) + (0.15 + u) * 13 * sin(b / 63 + a + x / 120);
                return across ? [b, y] : [y, b];
              }),
              across ? '#ed5728' : '#2e31ad',
              size,
            );
          };
          for (let i = 0; i < 7; i++) thread(i, false);
          for (let i = 0; i < 7; i++) thread(i, true);
          for (let i = 0; i < 7; i++)
            for (let j = 0; j < 7; j++)
              if ((i + j) % 2 === 0)
                mask((i - 3) * step - 39, (j - 3) * step * 0.72 - 28, 78, 56, () => thread(i, false));
        },
        S,
        X,
        Y,
        0.12,
      );
      break;
    }
    case 'shape-relay': {
      fill('#182ac8');
      scene(() => {
        const shapes = [3, 4, 6, 3],
          tm = t * 3,
          j = Math.min(2, Math.floor(tm)),
          q = smooth(tm - j);
        const corner = (n, k) => {
          let b = Math.floor(k * n),
            v = k * n - b;
          const f = (l) => [214 * sin((tau * l) / n), -214 * cos((tau * l) / n)];
          let first = f(b),
            last = f(b + 1);
          return first.map((x, i) => mix(x, last[i], v));
        };
        const pts = seq(121, (i, k) => {
          const l = corner(shapes[j], k),
            r = corner(shapes[j + 1], k);
          return l.map((x, n) => mix(x, r[n], q));
        });
        poly(pts, lime);
        c.strokeStyle = lime;
        c.lineWidth = 4 + 59 * u;
        c.stroke();
      });
      break;
    }
    case 'pinwheel': {
      fill('#100e19');
      scene(
        () => {
          for (let i = 0; i < 16; i++) {
            const bend = 0.18 + p * (0.5 + 0.84 * u);
            c.rotate(pi / 8);
            const arc = seq(31, (j, v) => {
              let r = 264 - (108 + 143 * p) * v;
              return [r * cos(v * bend), r * sin(v * bend)];
            });
            poly(
              arc.concat(
                seq(31, (j, v) => {
                  let r = 264 - (108 + 143 * p) * (1 - v),
                    b = (1 - v) * bend + 0.35 + v * 0.05;
                  return [r * cos(b), r * sin(b)];
                }),
              ),
              lin(14, 0, 222, 48, '#2d155c', strokeHue(i * 12 + 178, 70), '#efffff'),
            );
          }
        },
        S,
        X,
        Y,
        -a,
      );
      break;
    }
    case 'gimbal': {
      atm();
      scene(() => {
        const pts = [[0, 0, 0, 65, pearl]];
        for (let k = 0; k < 3; k++) {
          const n = c.canvas.width < 250 ? 98 : 245,
            r = 123 + 52 * k;
          for (let j = 0; j < n; j++) {
            const b = (tau * j) / n;
            pts.push([
              ...rot3([r * cos(b), r * sin(b), 0], a * (1 + k) + k * 0.74, 0.22 + u * k * 0.8, k * 0.55),
              8 + k,
              [chrome, metal, silver][k],
            ]);
          }
        }
        render3(pts);
      });
      break;
    }
    case 'cradle': {
      fill(lin(0, 0, 0, H, '#dcf1ff', '#a8b9da'));
      scene(() => {
        shadow(0, 227, 324, 32, 0.42);
        box(-253, -190, 506, 13, 6, '#162140');
        for (let j = -2; j <= 2; j++) {
          const th =
            (j === 2 ? Math.max(0, -cos(a)) : j === -2 ? Math.min(0, -cos(a)) : 0) * (0.23 + 0.54 * u);
          const x = j * 76 + 306 * sin(th),
            y = -177 + 306 * cos(th);
          line(
            [
              [j * 76 - 20, -177],
              [x, y],
              [j * 76 + 20, -177],
            ],
            '#414f69',
            1.8,
          );
          ball(x, y, 38, chrome);
        }
      });
      break;
    }
    case 'double-helix': {
      fill('#0a1820');
      scene(
        () => {
          let pts = [];
          for (let j = 0; j < 40; j++) {
            const b = a + (j / 39) * tau * (1.15 + 2.1 * u),
              x = (j - 19.5) * 15,
              y = 104 * sin(b),
              z = 104 * cos(b);
            line([project([x, y, z]), project([x, -y, -z])], '#5e8da8', 4);
            pts.push([x, y, z, 11, metal], [x, -y, -z, 11, silver]);
          }
          render3(pts);
        },
        S,
        X,
        Y,
        -0.28,
      );
      break;
    }
    case 'nested-cubes': {
      fill('#17112b');
      scene(() => {
        for (let j = 0; j < 8; j++) {
          const s = 151 - j * 17,
            pts = seq(8, (k) =>
              rot3(
                [k & 1 ? s : -s, k & 2 ? s : -s, k & 4 ? s : -s],
                0.34 + j * 0.25 * p * u,
                a + j * 0.37 * p * u,
                0.2,
              ),
            );
          for (let k = 0; k < 8; k++)
            for (const off of [1, 2, 4])
              if (!(k & off)) {
                line(
                  [project(pts[k]), project(pts[k + off])],
                  strokeHue(200 + j * 16, 65 + pts[k][2] * 0.098),
                  2.1,
                );
              }
        }
      });
      break;
    }
    case 'isometric-rise': {
      fill('#f1d7bf');
      scene(() => {
        for (let r = 0; r < 9; r++)
          for (let j = 0; j < 9; j++) {
            const x = (j - r) * 39,
              y = (j + r - 8) * 18 + 80,
              h = 26 + (60 + 135 * u) * pow(0.5 + 0.5 * cos((j + r) * 0.57 - a), 3.6);
            const a1 = [x - 39, y - h],
              b = [x, y + 18 - h],
              d = [x + 39, y - h];
            poly([a1, b, [x, y + 18], [x - 39, y]], '#db4515');
            poly([b, d, [x + 39, y], [x, y + 18]], '#852007');
            poly([a1, b, d, [x, y - h - 18]], '#ff9665');
            c.strokeStyle = '#ffe7b9';
            c.lineWidth = 1;
            c.stroke();
          }
      });
      break;
    }
    case 'dolly-zoom': {
      fill(lin(0, 0, 0, H, '#141330', '#564dc0'));
      const z = 1 - 0.87 * p * u,
        f = z * 640;
      for (let j = 0; j <= 16; j++) {
        const m = f / (z * 640 + j * 135),
          w = 860 * m,
          h = 500 * m;
        const col = strokeHue(240 + j * 5, 68 - j);
        rect(X - w / 2, Y - h / 2, w, h, col);
        rect(X - w / 2 + 13 * m, Y - h / 2 + 13 * m, w - 26 * m, h - 26 * m, '#151431');
      }
      shadow(X, Y + 153, 190, 26);
      ball(X, Y, 108, metal);
      break;
    }
    case 'rack-focus': {
      fill(lin(0, 0, W, H, '#eabcb2', '#afcdf7', '#5974b8'));
      const k = hold(0.21, 0.67, 0.82),
        blur = (s) => 'blur(' + (0.01 + (s * (2 + 16 * u) * c.canvas.height) / H) + 'px)';
      c.filter = blur(1 - k);
      const stars = [
        [-105, 111, 31],
        [58, -120, 42],
        [64, 118, 20],
      ];
      scene(
        () => {
          ball(0, 0, 85, chrome);
          for (const [x, y, r] of stars) star(x, y, r, 0.36, 6, white);
        },
        S,
        X + 139 * S,
        234,
      );
      c.filter = blur(k);
      scene(
        () => {
          ball(0, 0, 153, pearl);
          for (let i = 0; i < 3; i++) ring(0, 0, 118 - i * 7, '#fffac4', 2, 0.3, 1.8);
        },
        S,
        X - 125 * S,
        365,
      );
      break;
    }
    case 'fly-through': {
      fill('#0f101d');
      scene(() => {
        for (let i = 15; i >= 0; i--) {
          const f = i + 1 - mod(t * 4),
            h = 405 / (f + 0.035),
            w = h * 1.51;
          scene(
            () => {
              const col = strokeHue(192 + 49 * sin(a - 0.42 * f), 72);
              c.lineWidth = clamp(1 - i / 16) * 6 + 0.9;
              c.strokeStyle = col;
              c.beginPath();
              c.roundRect(-w, -h, 2 * w, 2 * h, h * 0.22);
              c.stroke();
              c.globalAlpha = 0.11;
              c.lineWidth = 18 * clamp(1 - i / 15);
              c.stroke();
            },
            1,
            0,
            0,
            (0.04 + 0.25 * u) * f + 0.25 * sin(a),
          );
        }
      }, 1);
      break;
    }
    case 'crane-rise': {
      const k = hold(0.11, 0.62, 0.81) * (0.35 + 0.65 * u);
      fill(lin(0, 0, 0, H, '#300f7b', '#fe819a', '#ffbc55'));
      disk(X + 142, 118 + 42 * k, 77, '#ffe4a3');
      for (let l = 0; l < 3; l++) {
        const w = 40 + l * 25;
        for (let i = -1; i < W / w + 2; i++) {
          const y = 140 + 90 * l - rand(39 * i + l * 10) * 114 + k * (47 + l * 9);
          rect(i * w, y, w - 2, H, ['#c65c89', '#773575', '#2a184c'][l]);
          for (let j = 0; j < 6; j++)
            if (rand(i * 29 + j + l) > 0.28) rect(i * w + 6, y + 12 + 16 * j, w * 0.56, 5, '#ffcb8cbb');
        }
      }
      rect(-1, 105 + k * 509, W + 2, H, '#1e142c');
      rect(-1, 101 + k * 509, W + 2, 12, '#f69783');
      break;
    }
    case 'fisheye': {
      fill('#e9e5d9');
      scene(() => {
        const bend = (x, y) => {
          const d = 1 + (0.5 + 1.37 * u) * p * Math.exp(-(x * x + y * y) / 43000);
          return [x * d, y * d];
        };
        for (let j = -Math.ceil(W / 48) - 1; j <= Math.ceil(W / 48) + 1; j++)
          for (let k = 0; k < 2; k++) {
            line(
              seq(99, (i, v) => {
                const s = 24 * j,
                  d = 850 * (2 * v - 1);
                return k ? bend(s, d) : bend(d, s);
              }),
              j % 5 ? '#294ccd' : '#fa4b22',
              j % 5 ? 1.5 : 3,
            );
          }
        disk(0, 0, 9, '#ed4b09');
      }, 1);
      break;
    }
    case 'camera-shake': {
      fill('#f5d64e');
      const k = phase(t, 0.37, 0.88),
        kick = pow(1 - k, 4) * (5 + 41 * u);
      scene(
        () => {
          for (let j = -5; j <= 5; j++)
            line(
              [
                [-W, j * 60],
                [W, j * 60],
              ],
              '#342c1533',
            );
          rect(-W, 145, 2 * W, 280, '#c54314');
          rect(-W, 145, 2 * W, 12, black);
          const h = 330 * (1 - phase(t, 0.07, 0.37) ** 2 + ease(t, 0.82, 1));
          shadow(0, 155, 180, 19);
          box(-105, -65 - h, 210, 210, 20, black);
          star(0, 40 - h, 78, 0.36, 12, '#f5d64e');
        },
        1,
        X + kick * sin(51 * k),
        Y + kick * sin(72 * k),
        kick * 0.001 * sin(40 * k),
      );
      break;
    }
    case 'shutters':
    case 'tile-flip': {
      const strips = id === 'shutters',
        n = strips ? Math.round(4 + 14 * u) : 6,
        m = strips ? 1 : Math.ceil(W / 112);
      fill('#201627');
      for (let i = 0; i < n; i++)
        for (let j = 0; j < m; j++) {
          const delay = ((i + j) / (m + n - 2)) * (strips ? 0.34 : 0.56 * u),
            f = ease(t, 0.04 + delay, 0.39 + delay) - ease(t, 0.83, 1);
          const height = H / n,
            width = W / m,
            x = j * width,
            y = i * height,
            V = abs(cos(f * pi));
          const h = strips ? height * V : height,
            w = strips ? width : width * V;
          mask(x + (width - w) / 2, y + (height - h) / 2, w + 0.3, h + 0.3, () => {
            rect(x, y, width + 1, height + 1, f > 0.5 ? '#1827be' : '#fbbbbe');
            if (f > 0.5) disk(X, Y, 222 * S, lime);
            else star(X, Y, 250 * S, 0.53, 12, '#f64b20');
            rect(x, y, width + 1, height + 1, 'rgba(20,10,26,' + 0.67 * (1 - V) + ')');
          });
        }
      break;
    }
    case 'page-curl': {
      const q = hold(0.07, 0.78, 0.9),
        w = 56 + 172 * u,
        x = W + w - q * (W + 2 * w);
      poster(true);
      mask(0, 0, Math.max(0, x), H, () => poster());
      rect(x, 0, w * 0.8, H, lin(x, 0, x + w * 0.8, 0, '#0f092e98', '#0f092e00'));
      rect(x - w, 0, w, H, lin(x - w, 0, x, 0, '#b8a995', '#fff9e9', '#fffefb', '#dccebc', '#9b8d7f'));
      break;
    }
    case 'ink-spill': {
      poster();
      const q = hold(0.075, 0.76, 0.9);
      const pts = seq(181, (i, v) => {
        let b = tau * v,
          r =
            Math.hypot(X, Y) *
            1.56 *
            q *
            (1 + u * (0.2 * sin(7 * b) + 0.09 * sin(14 * b + 1) + 0.07 * sin(23 * b + t * 7)));
        return [X + r * cos(b), Y + r * sin(b)];
      });
      poly(pts, '#064b41');
      c.clip();
      fill('#073431');
      type('INK', X, Y, 288, lime);
      break;
    }
    case 'type-portal': {
      landscape(0);
      const r = W * 0.09 + Math.hypot(X, Y) * pow(hold(0.16, 0.74, 0.88), 2.45 - 2 * u);
      c.fillStyle = '#f05a2e';
      c.beginPath();
      c.rect(0, 0, W, H);
      c.ellipse(X, Y, r, r * 1.21, 0, 0, tau);
      c.fill('evenodd');
      c.beginPath();
      c.ellipse(X, Y, r * 1.29, r * 1.5, 0, 0, tau);
      c.strokeStyle = '#11131a';
      c.lineWidth = r * 0.59;
      c.stroke();
      break;
    }
    case 'anticipation': {
      fill('#ffcf54');
      const q = ease(t, 0.1, 0.27) - ease(t, 0.27, 0.41),
        jump = phase(t, 0.27, 0.66);
      const x = X + S * (-191 - 109 * q * u + 382 * (jump - ease(t, 0.82, 1))),
        y = 422 - 210 * 4 * jump * (1 - jump),
        scale = 1 - q * 0.34 - 0.19 * Math.max(0, 1 - abs(t - 0.66) * 24);
      rect(0, 496, W, 104, '#db501b');
      shadow(x, 498, 138, 22, 0.48);
      scene(
        () => {
          c.scale(1 / scale, scale);
          ball(0, -74, 74, silver);
        },
        1,
        x,
        y + 74,
      );
      break;
    }
    case 'pendulum-wave': {
      atm();
      scene(() => {
        for (let i = 0; i < 13; i++) {
          const th = 0.25 * sin(a * 2 + i * 0.92 * u * p),
            x = (i - 6) * 46,
            v = x + 354 * sin(th),
            h = -195 + 354 * cos(th);
          line(
            [
              [x, -205],
              [v, h],
            ],
            '#cbe6ff99',
            1.8,
          );
          bead(v, h, 24, i % 2 ? chrome : pearl);
          disk(x, -205, 4, white);
        }
      });
      break;
    }
    case 'impact-frame': {
      fill('#e9eedf');
      scene(() => {
        const q = t < 0.5 ? ease(t, 0.03, 0.5) : 1 - ease(t, 0.5, 0.92),
          x = 265 - 201 * q;
        for (let i of [-1, 1]) disk(x * i, 0, 65, i < 0 ? orange : blue);
        const k = phase(t, 0.49, 0.9);
        if (abs(t - 0.5) < 0.047) star(0, 0, 108 + 174 * u, 0.33, 15, black, a);
        if (k > 0 && k < 1)
          fade(1 - k, () => {
            for (let j = 0; j < 30; j++) {
              const b = (j * tau) / 30,
                r = (59 + k * (145 + u * 133)) * (0.75 + rand(j) * 0.33);
              line(
                [
                  [cos(b) * r, sin(b) * r],
                  [cos(b) * (r + 16), sin(b) * (r + 16)],
                ],
                black,
                4,
              );
            }
          });
      });
      break;
    }
    case 'follow-through': {
      fill('#3720bc');
      const x = (q) => S * (425 * (ease(q, 0.05, 0.34) - ease(q, 0.76, 1)) - 210);
      const pts = seq(71, (j, k) => {
        const d = mod(t - 0.26 * k * u),
          whip = sin((d - 0.34) * 18) * Math.exp(-Math.max(d - 0.34, 0) * 7) * (d > 0.34 ? 1 : 0);
        return [X + x(d) + whip * k * u * 211, 111 + k * 359];
      });
      line(pts, '#fc9eff', 15);
      disk(...pts[70], 34, orange);
      box(X + x(t) - 49, 79, 98, 61, 21, lime);
      break;
    }
    case 'stepped-time': {
      fill('#f4efde');
      const n = 5 + Math.round(32 * u);
      for (let j = 0; j < 2; j++) {
        const y = 187 + j * 233;
        rect(W * 0.13, y - 1, W * 0.74, 2, '#b0a88f');
        const k = j ? Math.floor(t * n) / n : t;
        disk(W * (0.15 + 0.7 * sweep(k)), y, 54, j ? orange : blue);
        label(j ? 'STEPPED' : 'CONTINUOUS', W * 0.13, y - 88, 16, black);
      }
      break;
    }
    case 'eclipse': {
      fill('#080916');
      const x = X + (X + 160) * cos(t * pi),
        r = 142 * S;
      glow(X, Y, r * (1.8 + 1.55 * u), '255,111,39', 0.72);
      glow(X, Y, r * 1.35, '255,210,113');
      disk(X, Y, r + 3, '#fffbd2');
      disk(x, Y, r, '#070815');
      glow(X + (x < X ? 1 : -1) * r, Y, 59 + u * 52, '255,157,55', 0.85);
      break;
    }
    case 'prism': {
      fill('#0c0e19');
      scene(() => {
        const dx = 77,
          y = -15 + 40 * cos(a),
          x = dx - y * 0.5;
        poly(
          [
            [0, -176],
            [180, 144],
            [-180, 144],
          ],
          lin(-110, 0, 140, -48, '#8bddff44', '#bcd7fd11', '#e5d3ff55'),
        );
        c.strokeStyle = '#ccd8ff';
        c.lineWidth = 3;
        c.stroke();
        line(
          [
            [-W, y + 133],
            [-x, y],
            [x, y + 19],
          ],
          white,
          6,
        );
        c.globalCompositeOperation = 'lighter';
        const k = 0.08 + (0.08 + 0.39 * u) * p;
        for (let i = 0; i < 65; i++) {
          const b = 0.07 + (i / 64 - 0.5) * k,
            A = i / 65 - 0.5;
          poly(
            [
              [x, y + 18],
              [W, y + W * b],
              [W, y + W * (b + k / 64 + 0.005)],
              [x, y + 21],
            ],
            strokeHue(i * 4.3, 38),
          );
        }
        glow(x, y + 19, 46, '217,223,255', 0.96);
      });
      break;
    }
    case 'light-leak': {
      landscape(0);
      c.globalCompositeOperation = 'screen';
      const x = mix(-0.14 * W, 1.27 * W, t);
      fade(Math.min(1, 2 * sin(t * pi)), () => {
        glow(x, Y - 62, W * (0.42 + 0.34 * u), '255,66,5');
        glow(x * 0.93, Y - 20, 240 + u * 205, '255,159,28');
        scene(
          () => {
            c.scale(0.22, 2.8);
            glow(0, 0, 170 + 135 * u, '255,214,102');
          },
          1,
          x,
          Y,
          -0.16,
        );
      });
      break;
    }
    case 'neon': {
      fill('#23112d');
      glow(X, Y, 441, '193,15,113', 0.24 + 0.43 * hold());
      const pieces = seq(9, (i, k) => [
        X + (k - 0.5) * 570 * S,
        Y + (i % 2 ? -1 : 1) * (i === 0 || i === 8 ? 26 : 128),
      ]);
      line(pieces, '#4f254b', 21);
      for (let i = 0; i < 8; i++) {
        let k = clamp(phase(t, 0.06 + i * 0.05, 0.18 + i * 0.05) - ease(t, 0.82, 0.99));
        fade(k, () => {
          let v = [pieces[i], pieces[i + 1]];
          for (let j = 4; j >= 1; j--) line(v, '#ff259932', j * 18 * u + 7);
          line(v, '#ff428a', 16);
          line(v, '#fff1e1', 6);
        });
      }
      break;
    }
    case 'long-shadow': {
      fill('#ffbb55');
      const dx = -cos(a) * (0.25 + u) * 172 * S,
        dy = sin(pi * t) * (0.18 + u) * 165;
      for (let j = 54; j > 0; j--)
        type('HIGH', X + (j / 54) * dx, Y - 39 + (dy * j) / 54, 206, '#a34121', 940, W * 0.6);
      type('HIGH', X, Y - 39, 206, '#fff2be', 940, W * 0.6);
      break;
    }
    case 'light-path': {
      fill('#0b121a');
      scene(
        () => {
          const pt = (f) => [302 * cos(f), 117 * sin(f) + 55 * sin(3 * f)];
          line(
            seq(166, (i, k) => pt(tau * k)),
            '#273746',
            4,
          );
          for (let j = 0; j < 105; j++) {
            const b = a - (105 - j) * (0.009 + 0.036 * u),
              xyz = pt(b);
            line([xyz, pt(b + 0.053)], strokeHue(204 - j * 0.32, 14 + 0.65 * j), 1 + j * 0.074);
          }
          glow(...pt(a), 79, '69,243,246');
          disk(...pt(a), 10, white);
        },
        S,
        X,
        Y,
        -0.22,
      );
      break;
    }
    case 'caustics': {
      fill(lin(0, H, W, 0, '#04488b', '#088caa', '#24ccc2'));
      c.globalCompositeOperation = 'screen';
      for (let v = 0; v < 2; v++) {
        const pts = (i, j) => {
          const x = i * 78 + (j % 2) * 37 + v * 29,
            y = j * 67 + v * 23;
          return [
            x + (12 + 21 * u) * sin(a + y / 121 + x / 75 + v),
            y + (10 + 18 * u) * cos(x / 103 - a + y / 63 + v),
          ];
        };
        for (let j = -1; j <= 10; j++)
          for (let i = -1; i < W / 78 + 1; i++) {
            const [x, y] = pts(i, j),
              [b, d] = pts(i + 1, j),
              [e, f] = pts(i, j + 1);
            c.beginPath();
            c.moveTo(x, y);
            c.quadraticCurveTo((x + b) / 2, (y + d) / 2 + 22 * sin(a + i + j), b, d);
            c.moveTo(x, y);
            c.quadraticCurveTo((x + e) / 2 + 16 * cos(a + j), (y + f) / 2, e, f);
            c.lineWidth = 7;
            c.strokeStyle = '#90fcff16';
            c.stroke();
            c.lineWidth = v ? 1.2 : 2.6;
            c.strokeStyle = v ? '#abffff32' : '#b9ffff87';
            c.stroke();
            if (v === 0) glow(x, y, 24, '157,246,255', 0.43);
          }
      }
      break;
    }
    case 'spotlight': {
      fill('#101014');
      const x = W * (-0.24 + 1.48 * smooth(t)),
        r = W * (0.08 + 0.25 * u);
      glow(x, Y, r * 1.41, '243,184,97', 0.57);
      type('FOCUS', X, Y, 232, radial(x, Y, r, '#fff9b9', '#ffffed', '#b89265', '#1a191c'));
      break;
    }
    case 'lens-flare': {
      fill(lin(0, 0, W, H, '#061721', '#141128'));
      c.globalCompositeOperation = 'lighter';
      const x = W * 0.41 * cos(a),
        y = 170 * cos(a) + 38 * sin(a),
        r = 52 + 91 * u;
      for (let j = 0; j < 11; j++) {
        const k = j / 5 - 1.48,
          z = r * (0.16 + rand(j) * 0.76);
        disk(X + k * x, Y + k * y, z, ['#335deb2c', '#e4710f25', '#a921b11e'][j % 3]);
        ring(X + k * x, Y + k * y, z, '#97dbfc39', 2);
      }
      glow(X + x, Y + y, 235, '43,154,255');
      glow(X + x, Y + y, 67, '174,223,255');
      rect(0, Y + y - 1, W, 3, lin(0, 0, W, 0, '#3957ff00', '#879affaa', '#226aff00'));
      disk(X + x, Y + y, 13, white);
      break;
    }
    case 'light-fan': {
      fill('#140d21');
      const x = X + 100 * sin(a);
      for (let j = -6; j < 7; j++) {
        const b = j * (0.045 + 0.117 * p * u) + 0.07 * cos(a),
          xx = x + 800 * sin(b);
        const spread = 16 + 21 * rand(j + 22);
        for (let i = 1; i <= 4; i++)
          poly(
            [
              [x, -48],
              [xx - i * spread, 800],
              [xx + i * spread, 800],
            ],
            lin(0, 0, 0, H, '#fff2b825', '#ffd0a119', '#ffaa5a00'),
          );
      }
      for (let i = 0; i < 240; i++) {
        const b = W * rand(i) + 32 * sin(a + i),
          y = H * mod(rand(i + 55) + t);
        if (abs(x - b) < y * (0.25 + 0.64 * p * u)) disk(b, y, 0.9 + 1.37 * rand(i + 23), '#ffe5a3aa');
      }
      glow(x, 0, 229, '255,207,148', 0.7);
      break;
    }
    case 'type-cylinder': {
      fill('#26123e');
      const text = ' ROTATE • ROTATE • ',
        r = 306 * S;
      scene(() => {
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < text.length; i++) {
            const b = a + tau * (i / text.length + 0.11 * j),
              k = cos(b);
            if (k < 0) continue;
            const x = r * sin(b),
              y = (j - 1) * 136 + (1 - k) * (j - 1) * 45 * u;
            scene(
              () => {
                c.scale(k, 1);
                type(text[i], 0, 0, 131, strokeHue(24 + 40 * j, 29 + 41 * k), 900, 94);
              },
              1,
              x,
              y,
            );
          }
      }, 1);
      break;
    }
    case 'tracking': {
      fill('#fb5337');
      const w = 88 + 81 * u * p;
      for (let i = 0; i < 5; i++) type('SPACE'[i], X + (i - 2) * w * S, Y, 156 * S, black, 880, 84 * S);
      break;
    }
    case 'typewriter-reveal': {
      fill('#0b2d26');
      const s = 'hello, world.',
        n = Math.min(
          s.length,
          Math.floor(
            s.length *
              clamp(
                (t / 0.71) ** (0.6 + u * 1.3) -
                  Math.max(0, (t - 0.79) / 0.21) * (1 / 0.71) ** (0.6 + u * 1.3),
              ),
          ),
        );
      scene(() => {
        for (let i = 0; i < n; i++) label(s[i], i * 46 - 298, 25, 74, '#d6ff80');
        rect(-298 + n * 46, -44, 9, 82, '#9affbf');
      });
      break;
    }
    case 'outline-echo': {
      fill('#1d29ae');
      const n = 17,
        l = 13 + u * 166;
      c.font = '900 208px DM, sans-serif';
      c.textAlign = 'center';
      c.lineWidth = 1.9;
      c.letterSpacing = '-12px';
      for (let i = n; i >= 0; i--) {
        const d = (i / n - 0.5) * p * l,
          x = X + d * cos(a + 0.43),
          y = Y + 72 + d * sin(a + 0.43);
        c.strokeStyle = strokeHue(149 + 5 * i, 75);
        c.strokeText('ECHO', x, y, W * 0.71);
        if (!i) {
          c.fillStyle = '#deff90';
          c.fillText('ECHO', x, y, W * 0.71);
        }
      }
      break;
    }
    case 'signal-tear': {
      fill('#00d589');
      const v = p ** 4;
      for (let j = 0; j < 30; j++) {
        const d = rand(j * 234 + Math.floor(t * 15)),
          dx = d > 0.5 ? (d - 0.75) * (223 + 650 * u) * v : 0;
        mask(0, j * 20, W, 20, () => type('SIGNAL', X + dx, Y, 220, ink, 950, W * 0.74));
      }
      break;
    }
    case 'ripple': {
      fill('#fbcdde');
      const radius = 720 * t;
      for (let j = 0; j < W + 36; j += 32) {
        line(
          seq(140, (i, q) => {
            const dx = j - X,
              dy = H * q - Y,
              r = Math.hypot(dx, dy) || 1,
              k = r - radius;
            const d = (7 + u * 44) * sin(k * 0.056) * Math.exp((-k * k) / 19012) * sin(pi * t);
            return [j + (d * dx) / r, H * q + (d * dy) / r];
          }),
          '#6632cc',
          12,
        );
      }
      break;
    }
    case 'halftone': {
      fill('#ffeece');
      scene(() => {
        for (let j = -24; j <= 24; j++)
          for (let i = -24; i <= 24; i++) {
            const x = i / 23,
              y = j / 23,
              z = Math.sqrt(1 - x * x - y * y);
            if (!z) continue;
            const k = clamp(0.48 + 0.45 * (x * cos(a) * 0.85 + y * sin(a) * 0.85 + z * 0.45));
            disk(i * 10, j * 10, (2 + 6 * u) * k, '#191b2c');
          }
      });
      break;
    }
    case 'channel-split': {
      fill('#060712');
      c.globalCompositeOperation = 'lighter';
      for (let j = -1; j <= 1; j++)
        type(
          'RGB',
          X + j * (20 + u * 119) * p * S,
          Y + sin(a) * j * 16,
          309,
          ['red', '#00ff00', 'blue'][j + 1],
          920,
          W * 0.64,
        );
      break;
    }
    case 'time-slice': {
      fill('#18171a');
      for (let j = 0; j < 123; j++) {
        const x = j / 123,
          y = Y + 148 * sin(a + x * (0.21 + u * 8));
        rect(x * W, y - 60, W / 123 - 0.6, 120, strokeHue(286 + x * 90, 73));
      }
      break;
    }
    case 'cursor-magnifier': {
      fill('#e1e4ed');
      scene(() => {
        const icons = () => {
          for (let i = 0; i < 7; i++)
            for (let j = 0; j < 4; j++) {
              const x = (i - 3) * 92,
                y = (j - 1.5) * 92,
                n = i + j * 7;
              box(x - 38, y - 38, 76, 76, 18, [orange, black, violet, '#23a57b', '#ffbc48'][n % 5]);
              if (n % 3 === 1) star(x, y, 25, 0.51, 7, white);
              else if (n % 3) ring(x, y, 17, white, 9);
              else for (let l = -1; l <= 1; l++) box(x + 11 * l - 4, y - 16 + 5 * l, 8, 33, 3, white);
            }
        };
        icons();
        const x = 195 * sin(a - 2.8),
          y = -59 * cos(a);
        c.save();
        c.beginPath();
        c.arc(x, y, 102, 0, tau);
        c.clip();
        c.translate(x, y);
        c.scale(1 + 1.7 * u, 1 + 1.7 * u);
        c.translate(-x, -y);
        fillLens();
        c.restore();
        function fillLens() {
          rect(-430, -380, 860, 760, '#e1e4ed');
          icons();
        }
        ring(x, y, 102, white, 8);
        const q = x + 65,
          r = y + 61;
        poly(
          [
            [q, r],
            [q + 14, r + 67],
            [q + 28, r + 44],
            [q + 54, r + 42],
          ],
          ink,
        );
        c.lineWidth = 4;
        c.strokeStyle = white;
        c.stroke();
      });
      break;
    }
    case 'button-morph': {
      fill('#e4ecdf');
      const k = hold(0.1, 0.36, 0.85),
        w = 440 - 301 * k;
      scene(() => {
        shadow(0, 83, w * 0.57, 23, 0.25);
        box(
          -w / 2,
          -70,
          w,
          140,
          Math.min(w / 2, 8 + 61 * u + (1 - u) * k * 61),
          t > 0.61 && t < 0.87 ? '#098257' : ink,
        );
        fade(1 - k, () => type('Send', 0, -1, 63, white, 670));
        fade(k, () => {
          ring(0, 0, 49, '#ffffff33', 6);
          ring(0, 0, 49, white, 6, -pi / 2, -pi / 2 + tau * phase(t, 0.31, 0.63));
          const v = phase(t, 0.63, 0.79);
          line(
            [
              [-23, 0],
              [-23 + 15 * clamp(v * 3), 15 * clamp(v * 3)],
              ...(v > 0.33 ? [[-8 + 32 * phase(v, 0.33, 1), 15 - 33 * phase(v, 0.33, 1)]] : []),
            ],
            white,
            9,
          );
        });
      });
      break;
    }
    case 'annotation-pins': {
      fill('#ddd8ff');
      scene(() => {
        shadow(0, 200, 255, 29, 0.32);
        box(-260, -209, 508, 418, 24, white);
        label('Review', -207, -135, 38, ink, 'DM');
        const titles = ['Trim intro', 'Move logo', 'Hold longer'];
        for (let j = 0; j < 3; j++) {
          const y = -66 + j * 96,
            k = phase(t, j * 0.245, j * 0.245 + 0.33),
            open = ease(k, 0.1, 0.25) - ease(k, 0.61, 0.81);
          box(-207, y - 22, 405, 34, 5, open > 0.3 ? '#dbe2ff' : '#efeff2');
          box(-195, y - 13, 192 + j * 34, 13, 6, '#adacbb');
          box(-206, y + 26, 167 - j * 30, 9, 5, '#d4d5dc');
          fade(ease(k, 0, 0.14) * (1 - ease(t, 0.9, 1)), () => {
            const r = 17 + u * 17;
            if (open > 0.05)
              fade(open, () => {
                box(72, y - 71, 202, 53, 12, blue);
                label(titles[j], 88, y - 37, 21, white, 'DM');
              });
            disk(148, y, r, blue);
            type(j + 1 + '', 148, y, 25, white, 650);
          });
        }
      });
      break;
    }
    case 'grid-fan':
    case 'progressive-funnel': {
      const funnel = id === 'progressive-funnel';
      fill(funnel ? '#d6daea' : '#282331');
      scene(() => {
        for (let i of [0, 8, 1, 7, 3, 5, 2, 6, 4]) {
          const k = funnel ? hold(0.13, 0.63, 0.83) : hold(0.02 + 0.023 * i, 0.42 + 0.025 * i, 0.83);
          const scale = funnel ? (i === 4 ? 1 + (1 + 1.13 * u) * k : 1 - 0.51 * k) : 1;
          const D = funnel ? (1 + k) * 156 : k * (146 + 45 * u);
          const x = ((i % 3) - 1) * D * 1.18,
            y = (Math.floor(i / 3) - 1) * D * 0.9;
          fade(funnel && i !== 4 ? 1 - k : 1, () =>
            scene(
              () => {
                shadow(0, 59, 105, 17, 0.32);
                box(
                  -83,
                  -61,
                  166,
                  122,
                  13,
                  [lime, '#ff8469', '#6072ea', white, '#fc4e22', '#ad8aff', '#58cebd', '#ffcb45', '#f6aace'][
                    i
                  ],
                );
                if (i % 2) ring(0, 0, 31, ink, 17);
                else star(0, 0, 46, 0.38, 6 + i, i === 4 ? white : ink, i);
              },
              scale,
              x,
              y,
              funnel ? 0 : (i - 4) * 0.16 * (1 - k),
            ),
          );
        }
      });
      break;
    }
    case 'message-merge': {
      fill('#d2e8fa');
      scene(() => {
        const k = hold(0.13, 0.6, 0.83);
        fade(k, () => box(-245, -192, 490, 390, 33, white));
        for (let i = 0; i < 3; i++) {
          const x = (i === 1 ? 1 : -1) * (41 + (1 - k) * (65 + 108 * u));
          const y = (i - 1) * (93 + 69 * (1 - k));
          scene(
            () => {
              box(-155, -38, 310, 76, 27, i === 1 ? blue : '#f0f1f5');
              label(
                ['Anything new?', 'Just shipped!', 'Looks great.'][i],
                -118,
                11,
                30,
                i === 1 ? white : ink,
                'DM',
              );
            },
            1,
            x,
            y,
            (i === 1 ? 0.12 : -0.11) * (1 - k),
          );
        }
      });
      break;
    }
    case 'code-to-execution': {
      fill('#dccafc');
      scene(() => {
        const k = hold(0.15, 0.54, 0.84),
          w = k * (188 + 158 * u);
        shadow(0, 178, 290, 33, 0.26);
        box(-348, -182, 696, 362, 24, white);
        for (let i = 0; i < 3; i++) disk(-313 + 22 * i, -148, 6, ['#fc613b', '#ffbd51', '#31ba82'][i]);
        label('play.js', -306, -85, 18, '#6a6c78');
        label('const reel = cut(3)', -306, -9, 23, '#5535c0');
        label('reel.play()', -306, 36, 23, '#e04920');
        if (w > 0)
          mask(348 - w, -182, w, 362, () => {
            box(-348, -182, 696, 362, 24, ink);
            label('OUTPUT', 372 - w, -112, 18, '#ababbd');
            for (let i = 0; i < 3; i++)
              fade(ease(t, 0.46 + 0.115 * i, 0.53 + 0.115 * i) * k, () =>
                label(['> loading', '> ready', '> playing'][i], 372 - w, -36 + 48 * i, 22, lime),
              );
          });
      });
      break;
    }
    case 'speech-to-transcript': {
      fill('#211837');
      scene(() => {
        for (let j = 0; j < 63; j++) {
          const k = hold(0.27 + j * 0.003, 0.39 + j * 0.003, 0.85);
          const h = 5 + (26 + 174 * u) * sin((j / 62) * pi) ** 2 * abs(cos(j * 0.67 + a * 3)) * (1 - k);
          fade(1 - k, () => box((j - 31) * 10 - 3, -h, 6, 2 * h, 3, strokeHue(251 + j * 1.54, 78)));
        }
        mask(-335, -115, 670 * hold(0.4, 0.74, 0.84), 230, () =>
          type('Say it again.', 0, 0, 116, white, 760, 635),
        );
      });
      break;
    }
    case 'radial-color-wipe': {
      const x = X - 92 * S,
        y = Y + 28;
      function map(on) {
        fill(on ? '#a1da93' : '#c8c8c8');
        line(
          seq(80, (i, k) => [k * W, 374 + 83 * sin(k * 9)]),
          on ? '#3a9af1' : '#9a9a9a',
          94,
        );
        for (let i = -3; i < 17; i++)
          line(
            [
              [i * 156 - 165, 0],
              [i * 156 + 145, 600],
            ],
            white,
            10,
          );
        for (let i = -1; i < 8; i++)
          line(
            [
              [0, i * 133 + 167],
              [W, i * 133 - 94],
            ],
            white,
            9,
          );
        line(
          [
            [x - 158, 0],
            [x - 52, y - 85],
            [x, y],
            [W, y - 139],
          ],
          on ? '#ffd36e' : '#b4b4b4',
          26,
        );
        disk(x, y, 23, white);
        disk(x, y, 15, on ? blue : black);
      }
      const r = Math.hypot(X + 92, Y + 50) * hold(0.07, 0.74, 0.86);
      map(false);
      c.save();
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      c.clip();
      map(true);
      c.restore();
      ring(x, y, r, '#3354fa', 2 + 15 * u);
      break;
    }
    case 'shared-element': {
      fill('#f6eacc');
      scene(() => {
        const q = hold(0.15, 0.65, 0.83),
          x = mix(-229, -121, q),
          y = -91 * sin(q * pi) * u;
        fade(1 - q, () => {
          for (let j = -1; j <= 1; j++) {
            box(-308, j * 121 - 54, 616, 108, 16, white);
            if (j) box(-278, j * 121 - 42, 96, 84, 8, j < 0 ? '#b997f7' : blue);
            box(-135, j * 121 - 23, 252, 17, 5, ink);
            box(-135, j * 121 + 13, 126, 11, 4, '#a0a1ac');
          }
        });
        scene(
          () => {
            box(-48, -42, 96, 84, 7, orange);
            star(0, 0, 33, 0.47, 11, white);
          },
          1 + 2.27 * q,
          x,
          y,
        );
        fade(ease(q, 0.64, 1), () => {
          label('Collection 04', 92, -38, 24, ink, 'DM');
          type('Solar', 184, 22, 82, ink, 780, 213);
          rect(92, 86, 167, 4, ink);
        });
      });
      break;
    }
    default:
      if (!scenes[sceneMap[id]]) throw new Error('Missing study ' + id);
      scenes[sceneMap[id]]({...env, pi,a,p,ink,dark,white,violet,lime,orange,blue,mix,mod,hold,seq,scene,mask,line,ring,box,label,glow,fade,star,strokeHue,metal,silver,atm,bead,render3,rot3,project});
  }
}
