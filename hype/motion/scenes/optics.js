scenes.optics = ({
  c,
  id,
  t,
  u,
  W,
  H,
  X,
  S,
  rect,
  fill,
  disk,
  poly,
  lin,
  radial,
  type,
  shadow,
  landscape,
  pi,
  a,
  p,
  ink,
  white,
  mod,
  hold,
  seq,
  scene,
  line,
  ring,
  label,
  glow,
  fade,
}) => {
  const mini = c.canvas.width < 250;
  switch (id) {
    case 'kaleidoscope': {
      fill('#101026');
      scene(() => {
        const n = 4 + Math.round(u * 8),
          step = pi / n;
        const glowBg = lin(0, 0, 200, 20, '#f43155', '#fa9645', '#943def', '#391960');
        for (let i = 0; i < 2 * n; i++) {
          local(
            c,
            0,
            0,
            (i + (i % 2)) * step + a / n,
            () => {
              clipShape(
                c,
                [
                  [0, 0],
                  [440, -0.35],
                  [440 * cos(step), 440 * sin(step) + 0.42],
                ],
                () => {
                  disk(0, 0, 234, glowBg);
                  disk(167 + 62 * sin(a), 22 * cos(a), 75, '#bafae6');
                  ring(92 + 47 * sin(a), 87 * cos(a), 67, '#143dcc', 24);
                  line(
                    [
                      [23, 29],
                      [199 + 39 * cos(a), -24 + 57 * sin(a)],
                    ],
                    '#ff5c24',
                    25,
                  );
                  disk(126, 10 + 41 * sin(a), 29, '#ffed89');
                  disk(0, 0, 59 + 27 * sin(a), '#122449');
                  line(
                    [
                      [0, 0],
                      [89 - 34 * cos(a), 40 + 29 * sin(a)],
                    ],
                    '#ff3d68',
                    13,
                  );
                  ring(0, 0, 230, '#141123', 10, 0, step);
                },
              );
            },
            1,
            i % 2 ? -1 : 1,
          );
        }
        disk(0, 0, 18, '#fff9ce');
      });
      break;
    }
    case 'moire': {
      fill('#eae8de');
      scene(() => {
        const gratings = (x, col, rot, w) => {
          local(c, x, 0, rot, () => {
            c.save();
            c.beginPath();
            c.arc(0, 0, 218, 0, tau);
            c.clip();
            for (let i = -29; i < 30; i++) rect(w * i, -228, w * 0.48, 456, col);
            c.restore();
            ring(0, 0, 218, col, 1.1);
          });
        };
        gratings(-28, '#15131a', -0.079, mini ? 13 : 9.7);
        gratings(24 + 18 * sin(a), '#181423e3', -0.079 + 0.242 * p, (mini ? 13 : 9.7) * (1.014 + u * 0.091));
      });
      break;
    }
    case 'bokeh': {
      fill(lin(0, 0, 0, H, '#0c132b', '#191325', '#070919'));
      const q = (0.19 + 0.81 * u) * p;
      const colors = ['255,170,78', '255,105,44', '81,185,255', '255,232,199', '233,102,163'];
      scene(() => {
        const extent = Math.max(665, X / S);
        for (let i = 0; i < 132; i++) {
          const v = rand(i),
            x = (2 * rand(4 * i + 61) - 1) * extent;
          const y = (v - 0.5) * 387 + (i % 3 === 0 ? 42 : -23) - 0.07 * x;
          const r = 3 + 3 * rand(i * 18) + q * (14 + 77 * rand(i * 9));
          const color = colors[i % 5];
          c.globalCompositeOperation = 'lighter';
          const opacity = 0.36 * (1.2 - 0.73 * q) * (0.51 + 0.48 * rand(104 + i));
          const rgba = (o) => 'rgba(' + color + ',' + o + ')';
          glow(x, y, r * 2.14, color, opacity * 0.61);
          disk(
            x,
            y,
            r,
            radial(x, y, r, rgba(opacity), rgba(opacity * 0.96), rgba(opacity * 1.31), rgba(opacity * 1.4)),
          );
          ring(x, y, r, rgba(0.19 + 0.12 * q), 1.25);
        }
      });
      break;
    }
    case 'long-exposure': {
      fill(lin(0, 0, 0, H, '#120e25', '#111931', '#050710'));
      scene(() => {
        const road = (v, lane) => {
          const x = 139 * sin(v * 1.86 * pi + 1.6) + 163 * (v - 0.45) + lane * (22 + 139 * v);
          return [x, -324 + v * 691];
        };
        for (let j = 0; j < 87; j++) {
          const v = rand(881 + j),
            x = (rand(43 * j) - 0.5) * 1760,
            y = (rand(j + 6) - 0.5) * 603;
          rect(x, y, v * 62, 14 + v * 20, '#1b2030');
          rect(x + 2, y + 3, 7 + v * 11, 2.2, j % 2 ? '#a56453' : '#47566b');
        }
        poly([...seq(106, (_, v) => road(v, -1.08)), ...seq(106, (_, v) => road(1 - v, 1.08))], '#080914');
        for (const lane of [-1, 0, 1])
          line(
            seq(123, (_, v) => road(v, lane)),
            '#383646',
            2,
          );
        const colors = [
          ['#56d2ff', '78,120,255'],
          ['#ff7851', '255,49,24'],
        ];
        c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 13; i++) {
          const side = i % 2 ? 1 : -1,
            d = mod(i * 0.308 + t),
            col = colors[i % 2],
            trail = (0.06 + 0.47 * u) * (0.52 + 0.48 * p);
          for (const offset of [-0.065, 0.065]) {
            const path = seq(40, (_, q) => {
              const k = d - (1 - q) * trail;
              return road(clamp(side > 0 ? k : 1 - k), (0.18 + rand(i + 2) * 0.63 + offset) * side);
            });
            fade(0.19, () => line(path, col[0], 11));
            for (let j = 1; j < path.length; j++)
              fade((0.86 * j) / path.length, () => line([path[j - 1], path[j]], col[0], 3));
            glow(...path.at(-1), 26, col[1], 0.74);
            disk(...path.at(-1), 4, white);
          }
        }
      });
      break;
    }
    case 'blind-shadow': {
      fill('#e8c799');
      scene(() => {
        shadow(-4, 230, 281, 31, 0.32);
        rect(-183, -225, 366, 450, '#ffe8b8');
        disk(0, -36, 142, '#f54d18');
        type('Soleil', 0, 103, 128, '#5c2916', 900, 323);
        label('12', -159, -187, 23, ink);
        label('AM', 118, -187, 23, ink);
        const shift = sin(a) * 64,
          wallWidth = 27 + u * 26 - 18 * p;
        local(c, 0, shift, -0.34, () => {
          for (let j = -16; j <= 16; j++) {
            const y = j * 72;
            rect(
              -1789,
              y,
              3578,
              wallWidth,
              lin(0, y, 0, y + wallWidth, '#361c2000', '#411c226e', '#3815177d', '#40222270', '#44221c00'),
            );
          }
        });
      });
      break;
    }
    case 'waterline': {
      fill('#ffbb71');
      const title = cachedArt('tide-type', () =>
        artboard(700, 316, (g) => {
          g.textAlign = 'center';
          g.font = '930 245px DM, sans-serif';
          g.fillStyle = '#311343';
          g.letterSpacing = '-14px';
          g.fillText('TIDE', 339, 246, 627);
        }),
      );
      scene(() => {
        const amount = hold(0.025, 0.748, 0.831),
          level = 101 - 206 * amount;
        const pts = seq(242, (_, v) => {
          const x = (v - 0.5) * Math.max(880, W / S + 24);
          return [x, level + 9 * sin(x * 0.042 + a * 2) + 5 * cos(x * 0.025 - a)];
        });
        c.drawImage(title, -350, -158);
        clipShape(c, [...pts, [1996, 687], [-1996, 687]], () => {
          rect(-1900, -224, 3800, 840, lin(0, -81, 0, 273, '#8be6de', '#19a4c3'));
          for (let j = 0; j < 316; j += 3) {
            const d = (12 + u * 61) * sin(j * 0.068 + a) * (0.74 + 0.22 * cos(j * 0.16 - a));
            c.drawImage(title, 0, j, 700, 3, -350 + d, j - 159, 700, 3.36);
          }
        });
        line(pts, '#fffea7', 4);
      });
      break;
    }
    case 'mirror-floor': {
      fill(lin(0, 0, 0, H, '#070718', '#0a0b20', '#29294c'));
      const art = cachedArt('sculpture', () =>
        artboard(320, 265, (g) => {
          for (let i = 0; i < 10; i++) {
            const gradient = g.createLinearGradient(42, 43, 210, 232);
            gradient.addColorStop(0, '#fbc8ff');
            gradient.addColorStop(0.49, '#9754ff');
            gradient.addColorStop(1, '#3fe1ff');
            g.beginPath();
            g.ellipse(160, 132, 119, 31, (i * pi) / 10, 0, tau);
            g.strokeStyle = gradient;
            g.lineWidth = 6.4;
            g.stroke();
          }
        }),
      );
      scene(() => {
        const floor = 73,
          gap = 10 + 103 * (1 - p),
          r = 201;
        glow(0, floor - gap - 104, 304, '97,56,252', 0.31);
        rect(-2079, floor, 4158, 615, lin(0, floor, 0, 300, '#262344', '#070b13'));
        shadow(0, floor + 2, 206, 17, 0.8);
        c.drawImage(art, -121, floor - gap - r, 242, r);
        for (let y = 0; y < r; y += 2) {
          const scattering = (11 + 33 * u) * (0.24 + gap / 140) * sin(y * 0.86 + a) * cos(y * 0.71 - a);
          fade((1 - y / r) * (0.33 + 0.46 * p), () =>
            c.drawImage(
              art,
              0,
              262 - (262 / r) * y,
              320,
              3.83,
              -121 + scattering,
              floor + y + gap * 0.52,
              242,
              2.2,
            ),
          );
        }
      });
      break;
    }
    case 'anamorphic': {
      fill('#1b1b1b');
      const art = cachedArt('optic', () =>
        artboard(600, 239, (g) => {
          g.font = '920 189px DM, sans-serif';
          g.letterSpacing = '-9px';
          g.textAlign = 'center';
          g.fillStyle = '#151611';
          g.fillText('FOCUS', 297, 184, 565);
        }),
      );
      scene(() => {
        const v = 1 - hold(0.065, 0.715, 0.837);
        const changes = seq(12, (i, q) => ({ i, x: q * 550 - 275, z: sin(q * 15) * 132 + q * 50 })).sort(
          (a, b) => a.z - b.z,
        );
        for (const { i, x, z } of changes) {
          const pos = x + (z * 0.68 + 11) * v * (0.36 + u),
            h = v * 0.39 * z;
          const w = 50 * (1 - v * 0.245),
            col = '#dafa66';
          local(c, pos, h, 0, () => {
            if (v > 0.001)
              poly(
                [
                  [w / 2, -119],
                  [w / 2 + v * 19, -104],
                  [w / 2 + v * 19, 131],
                  [w / 2, 119],
                ],
                '#626c33',
              );
            rect(-w / 2, -119, w + 0.48, 238, col);
            c.drawImage(art, i * 50, 0, 50, 239, -w / 2, -119, w, 238);
          });
        }
      });
      break;
    }
    case 'light-caustic': {
      fill('#0b0e19');
      scene(() => {
        const g = 32 * cos(a),
          d = 154 + u * 153,
          focusX = g + d;
        disk(g, 0, 139, radial(g - 23, -32, 169, '#93b5ff10', '#60b2ff1b', '#77cdff38', '#a6e8ffa4'));
        ring(g, 0, 139, '#a6e4ffa6', 2);
        c.globalCompositeOperation = 'lighter';
        for (let i = -21; i <= 21; i++) {
          const h = i * 5.65;
          const dy = h * 0.68;
          const end = g + Math.sqrt(139 * 139 - dy * dy);
          const pts = [
            [-898, h],
            [g - Math.sqrt(139 * 139 - h * h), h],
            [end, dy],
            [focusX, 0],
            [740, (-dy * (740 - focusX)) / (focusX - end)],
          ];
          line(pts, '#ffe2a858', 1.41);
          line(pts, '#ffa65b0a', 5.8);
        }
        glow(focusX, 0, 87, '255,167,43', 0.43);
        glow(focusX, 0, 29, '255,254,181', 0.81);
        ring(g, 0, 125, '#def4ff', 6, 3.88, 4.43);
      });
      break;
    }
    case 'iris-pull': {
      const q = ease(t, 0.046, 0.451) - ease(t, 0.49, 0.9);
      const radius = 37 + (138 + u * 114) * q;
      landscape(21 * sin(a));
      scene(() => {
        const rotation = 0.69 * q + 0.35;
        const N = 9,
          angle = tau / N,
          verts = seq(N + 1, (i) => [cos(i * angle + rotation) * radius, sin(i * angle + rotation) * radius]);
        for (let j = 0; j < N; j++) {
          const A = verts[j],
            B = verts[j + 1];
          const ext = (v) => [cos(v * angle + rotation + 1) * 2600, sin(v * angle + rotation + 1) * 2600];
          const g = lin(A[0], A[1], B[0], B[1], '#393b45', '#24252e', '#171821');
          poly([A, B, ext(j + 1), ext(j)], g);
          line([A, ext(j)], '#080a12', 2.35);
          line([A, B], '#777b84', 1.8);
        }
      });
      break;
    }
  }
};
