scenes.materials = ({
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
  paper,
  poster,
  pi,
  a,
  p,
  ink,
  mix,
  mod,
  seq,
  scene,
  mask,
  line,
  ring,
  label,
  glow,
  fade,
  metal,
  rot3,
  project,
}) => {
  const thumb = c.canvas.width < 250;
  switch (id) {
    case 'pleated-halo': {
      fill(radial(X, Y + 120, Math.max(X, 520), '#36211d', '#191313', '#0d0b0d', '#070708'));
      const copper = paletteRamp([
        '#170811',
        '#441111',
        '#782114',
        '#c33813',
        '#eb571d',
        '#ff8b43',
        '#ffc99d',
        '#fff8ec',
        '#b6dbfa',
        '#fff8dd',
      ]);
      scene(
        () => {
          shadow(12, 233, 285, 38, 0.9);
          glow(-69, 154, 317, '199,58,12', 0.22);
          const yaw = 0.34 * sin(a),
            tilt = 0.86 + 0.22 * cos(a);
          const N = thumb ? 32 : 48;
          surface(
            c,
            4 * N,
            thumb ? 14 : 27,
            (v, w) => {
              const theta = v * tau + (a * 3) / N;
              const gamma = tau * w + a;
              const pleat = Math.pow(0.5 + 0.5 * cos(v * tau * N), 0.7);
              const radius = 44 + (12 + u * 23) * pleat;
              const r = 149 + radius * cos(gamma) + 13 * cos(3 * theta + a);
              const b = theta + 0.31 * sin(gamma + 0.32 * sin(3 * theta + a));
              return rot3(
                [r * cos(b), r * sin(b), radius * sin(gamma) + 22 * sin(3 * b + a)],
                tilt,
                yaw,
                -0.52 + 0.12 * sin(a),
              );
            },
            (x, y, z, v, w, depth, pt) => {
              const diff = Math.max(0, -0.65 * x - 0.63 * y + 0.42 * z);
              const env = 2 * z * (-0.3 * x - 0.96 * y + 0.17 * z) - 0.17;
              const stripe =
                Math.exp(-18 * pow(env - 0.63, 2)) * 0.48 + Math.exp(-52 * pow(env + 0.58, 2)) * 0.4;
              const rim = 0.19 * pow(1 - z, 3);
              const occlusion = clamp(
                0.68 + 0.28 * cos(tau * N * v) + 0.12 * cos(tau * w + a) + 0.0007 * depth,
              );
              return copper(
                (0.16 + diff * 0.44 + stripe + rim) * (0.45 + 0.64 * occlusion) + 0.09 * (1 - pt[4] / 280),
              );
            },
          );
        },
        S * 1.06,
        X,
        Y - 11 * S,
      );
      break;
    }
    case 'silk-wave': {
      fill(lin(0, 0, 0, H, '#080719', '#17112f', '#090a23'));
      const fabric = paletteRamp([
        '#130d47',
        '#20186c',
        '#3934aa',
        '#5548f1',
        '#886aff',
        '#c0a6fe',
        '#eadbfa',
        '#d9fdff',
      ]);
      scene(() => {
        const cloth = (v, w) => {
          const edge = sin(v * pi) ** 0.8,
            wind = (36 + u * 72) * edge;
          const z = (sin(v * tau * 1.26 - a + w * 1.64) + 0.26 * sin(19 * v - 2 * a - 4 * w)) * wind;
          return rot3(
            [(v - 0.5) * 620, (w - 0.5) * 380 + z * 0.36 + 18 * cos(v * 9 - a), z + 8 * cos(w * 7 + a)],
            -0.73,
            0.14,
            -0.13,
          );
        };
        shadow(30, 203, 364, 44, 0.8);
        surface(c, thumb ? 40 : 86, thumb ? 14 : 33, cloth, (x, y, z, v, w) => {
          const light = clamp(-x * 0.6 - y * 0.14 + z * 0.74);
          return fabric(
            0.07 + light * 0.47 + 0.41 * pow(light, 11) + 0.03 * sin(w * 70) + 0.04 * cos(v * 9 + a),
          );
        });
        for (let i = 0; i <= 52; i++)
          line(
            seq(70, (_, v) => project(cloth(v, i / 52))),
            i % 8 ? '#ffffff29' : '#faeeff70',
            i % 8 ? 0.66 : 1.5,
          );
        for (let i = 0; i <= 70; i++)
          line(
            seq(17, (_, w) => project(cloth(i / 70, w))),
            '#dddeff2e',
            0.78,
          );
      });
      break;
    }
    case 'glass-ribs': {
      fill('#f0efe9');
      scene(() => {
        const poster = () => {
          rect(-294, -216, 588, 432, '#f8f8f1');
          disk(-55, -35, 166, '#fe3b11');
          rect(-235, -178, 64, 359, '#3a57e8');
          disk(132, 38, 130, '#ffba1a');
          type('FORM', 0, 4, 188, '#17162b', 970, 519);
          label('01 / 12', -231, 204, 17, ink);
          label('STUDIES', 182, 190, 17, ink);
        };
        shadow(0, 217, 369, 37, 0.22);
        poster();
        const panel = -643 + 1030 * ease(t, 0, 0.91);
        const w = 25,
          L = 250;
        fade(1 - ease(t, 0.88, 1), () => {
          mask(panel, -241, L, 482, () => {
            for (let j = 0; j < 10; j++) {
              const x = panel + w * j;
              mask(x, -240, w, 480, () => {
                rect(x, -241, w, 482, '#eeeee8');
                local(
                  c,
                  x + 12,
                  0,
                  0,
                  () => {
                    c.translate(-x - 12 + 6 * (0.25 + u), 0);
                    poster();
                  },
                  1.8 + u * 3.5,
                  1.03,
                );
                rect(
                  x,
                  -240,
                  w,
                  480,
                  lin(
                    x,
                    0,
                    x + w,
                    0,
                    '#ffffffbe',
                    '#cef6fa4d',
                    '#e9f7ff11',
                    '#12254138',
                    '#22305559',
                    '#ffffff84',
                  ),
                );
                rect(x, -240, 2, 480, '#ffffffb9');
              });
            }
          });
          c.strokeStyle = '#ffffffdc';
          c.lineWidth = 2;
          c.strokeRect(panel, -241, L, 482);
        });
      });
      break;
    }
    case 'foil-fold': {
      fill('#141516');
      scene(
        () => {
          const turn = (0.77 + u * 1.65) * p + 0.11;
          const corners = [
            [-206, -195],
            [206, -195],
            [206, 195],
            [-206, 195],
          ];
          const A = corners[0],
            B = corners[2],
            axis = Math.atan2(B[1], B[0]),
            l = Math.hypot(...A);
          const pt = ([x, y]) => {
            const v = x * cos(axis) + y * sin(axis),
              w = -x * sin(axis) + y * cos(axis);
            return project([
              v * cos(axis) - w * cos(turn) * sin(axis),
              v * sin(axis) + w * cos(turn) * cos(axis),
              -w * sin(turn),
            ]);
          };
          const foil = lin(
            -200,
            -140,
            91,
            231,
            '#eceffe',
            '#a7a6b3',
            '#edeceb',
            '#716f7c',
            '#bcefff',
            '#ffedd7',
            '#fffffb',
            '#676975',
          );
          const left = [A, B, corners[3]];
          shadow(-25, 219, 276, 31, 0.59);
          poly(left, foil);
          clipShape(c, left, () => {
            for (let i = 0; i < 12; i++) ring(-10, 9, 58 + 11 * i, '#303037', 4);
            label('ALLOY  04', -179, 176, 17, ink);
            poly([A, B, [-205, 195]], lin(-178, 198, 24, -2, '#090f2000', '#33124d00', '#150b2a81'));
          });
          const top = [A, pt(corners[1]), B];
          const mid = pt([130, -110]);
          const ref = lin(
            mid[0] - 157 * cos(turn),
            -180,
            mid[0] + 125 * cos(turn),
            116,
            '#464352',
            '#f9f6eb',
            '#96b2cc',
            '#3c4353',
            '#88849d',
            '#d0adf5',
            '#fffde8',
            '#fff',
            '#a6a2a5',
          );
          poly(top, ref);
          clipShape(c, top, () => {
            for (let i = 0; i < 12; i++)
              line(
                seq(51, (j, v) => pt([-10 + (58 + 11 * i) * cos(v * tau), 9 + (58 + 11 * i) * sin(v * tau)])),
                '#222632c7',
                3.5,
              );
          });
          line([A, B], '#fffdee', 2);
        },
        0.94 * S,
        X,
        Y,
        0.02 - 0.12 * sin(a),
      );
      break;
    }
    case 'soap-film': {
      fill(radial(X, Y, Math.max(X, 500), '#342d52', '#12162d', '#080712'));
      const colors = paletteRamp([
        '#fc9e91',
        '#ffc86c',
        '#9ff7ca',
        '#66e4ff',
        '#869fff',
        '#f18dff',
        '#fc9e91',
      ]);
      scene(
        () => {
          const R = 206;
          disk(0, 0, R, radial(0, 0, R, '#b1e5ef07', '#b3f8ff08', '#9894ff0d', '#e190c444', '#68f9ff8b'));
          c.save();
          c.beginPath();
          c.arc(0, 0, R, 0, tau);
          c.clip();
          local(c, 0, 0, 0.45 + 0.25 * sin(a), () => {
            const n = thumb ? 115 : 271;
            for (let i = 0; i < n; i++) {
              const v = i / n,
                y = -R * 1.24 + v * R * 2.48;
              const pts = seq(48, (_, f) => {
                const xx = f * 2 - 1;
                return [
                  xx * R,
                  y -
                    54 * xx * xx * cos(v * 7 + a) +
                    21 * sin(xx * 4 + v * 9 + a) +
                    11 * cos(xx * 6 - v * 10 - a),
                ];
              });
              const phase = mod(v * (1.5 + u * 4) + t);
              fade(0.12 + 0.48 * pow(abs(2 * v - 1), 0.7) + 0.27 * pow(0.5 + 0.5 * cos(phase * tau), 4), () =>
                line(pts, colors(phase), (R * 3.5) / n),
              );
            }
          });
          disk(0, 0, R, radial(0, 0, R, '#2a2a48e0', '#1c2038a8', '#17142a2a', '#17142a16', '#c1fbff73'));
          c.restore();
          ring(0, 0, R, '#f1fffec9', 1.7);
          line(
            seq(31, (_, q) => [166 * cos(3.82 + q * 0.66), 177 * sin(3.82 + q * 0.66)]),
            '#fffcf5eb',
            17,
          );
          ring(0, 0, 188, '#fff8e1d8', 4, 1.8, 2.45);
          ring(0, 0, 180, '#ffffffb6', 6, 4.55, 4.68);
          glow(-114, -122, 100, '194,242,255', 0.26);
        },
        S,
        X,
        Y + 9 * sin(a) * S,
      );
      break;
    }
    case 'ink-plume': {
      fill(lin(0, 0, 0, H, '#dcebf4', '#edf3f5', '#fafbf8'));
      scene(() => {
        const rise = ease(t, 0, 0.77),
          spread = (0.4 + 0.72 * u) * ease(t, 0.02, 0.7);
        const y = -314 + 445 * pow(rise, 0.65);
        const palette = ['#1428a6', '#184bc0', '#153bdd', '#16308b', '#001660', '#0c61cd'];
        fade((1 - ease(t, 0.71, 1)) * (0.95 - 0.28 * rise), () => {
          c.globalCompositeOperation = 'multiply';
          const strands = thumb ? 40 : 130;
          for (let j = 0; j < strands; j++) {
            const sign = j % 2 ? 1 : -1,
              D = rand(j * 17),
              N = rand(98 + j);
            const rad = (54 + D * 103) * spread,
              scale = 0.71 + N * 0.76;
            const pts = [];
            for (let k = 0; k < 64; k++) {
              const q = k / 63;
              const h = ease(q, 0.28, 0.97),
                g = (q - 0.43) * 7.6 * scale * spread;
              const dx = sign * ((1 - cos(g)) * rad * h + q * q * 11 * D);
              const dy = sin(g) * rad * h * 1.08;
              const noise = sin(q * 13 + N * 4 + a) * 24 + 10 * cos(q * 31 + N + a);
              pts.push([
                dx + noise * h + 8 * sin(12 * q + 3 * t) * q + 4 * sin(j),
                mix(-307, y, Math.min(1, q * 1.36)) + dy + h * (38 * N - 19),
              ]);
            }
            const col = palette[j % palette.length];
            line(pts, col + '0a', 7 + 15 * N * spread);
            line(pts, col + '12', 1 + 7 * D * spread);
            line(pts, col + '29', 0.7 + N * 1.8);
          }
        });
      });
      break;
    }
    case 'liquid-metal': {
      fill(radial(X, Y + 220, Math.max(420, X), '#5b5752', '#25232c', '#0d0b13'));
      const mercury = paletteRamp([
        '#121121',
        '#4e5063',
        '#c3c3d1',
        '#edf3fc',
        '#52505e',
        '#151421',
        '#323545',
        '#787f8f',
        '#f3f4f8',
        '#faf5ed',
        '#68615f',
        '#c8b4a5',
      ]);
      scene(() => {
        shadow(-12, 234, 232, 29, 0.89);
        surface(
          c,
          thumb ? 44 : 94,
          thumb ? 25 : 54,
          (v, w) => {
            const b = tau * v,
              d = pi * w,
              phi = sin(d),
              k = 14 + u * 28;
            const r =
              167 +
              k *
                (0.67 * sin(3 * b + a) * phi * phi +
                  0.43 * cos(5 * d - 2 * a) +
                  0.39 * sin(3 * d + a) * cos(4 * b - a) * phi);
            return rot3(
              [r * phi * cos(b), r * cos(d), r * phi * sin(b)],
              0.18 + 0.48 * sin(a),
              a,
              0.18 * cos(a),
            );
          },
          (x, y, z, v, w, depth, pt) => {
            const env = 0.5 + z * (0.77 * y - 0.46 * x - 0.07 * z) + 0.12;
            const panel = Math.pow(Math.max(0, cos(11 * z * x + 0.46)), 18) * 0.73;
            return panel > 0.56
              ? '#fcfdff'
              : mercury(0.07 + 0.83 * env + 0.093 * sin(pt[3] / 71) + panel * 0.17);
          },
        );
      });
      break;
    }
    case 'clay-press': {
      fill(lin(0, 0, 0, H, '#dad6c7', '#efede4', '#efebe1', '#e6e1d6'));
      scene(() => {
        const compression = 0.22 + 0.52 * u;
        const plate = ease(t, 0.05, 0.47) - ease(t, 0.54, 0.78);
        const squash = clamp(plate * 1.24 - 0.24) * compression;
        const residual = compression * clamp(1 - ease(t, 0.63, 0.96)) * ease(t, 0.2, 0.46);
        const h = 138 * (1 - Math.max(squash, residual)),
          w = 139 * Math.sqrt(138 / h);
        const shelfTop = 150 - 276 * (1 + compression * (0.24 - plate * 1.24));
        shadow(-4, 150, w * 1.32, 37, 0.6);
        const clay = radial(
          -w * 0.34,
          150 - 1.67 * h,
          w * 1.66,
          '#ffcab5',
          '#ff7446',
          '#f63c24',
          '#92331c',
          '#62191a',
        );
        const exponent = 1 / (1 + 2.4 * (1 - h / 138));
        const shape = (x) => Math.sign(x) * Math.pow(abs(x), exponent);
        poly(
          seq(150, (_, v) => [w * shape(cos(tau * v)), 150 - h + h * shape(sin(tau * v))]),
          clay,
        );
        const g = lin(
          -275,
          0,
          275,
          0,
          '#5d6166',
          '#e8e7df',
          '#b7b7b9',
          '#777879',
          '#f9f8f4',
          '#a1a098',
          '#2b2b2f',
        );
        rect(
          -72,
          -520,
          144,
          520 + shelfTop - 34,
          lin(-72, 0, 72, 0, '#69685c', '#fff', '#aeaca3', '#43433e', '#dedbd4'),
        );
        disk(0, shelfTop - 42, 282, '#bab9b2', 8);
        rect(-282, shelfTop - 42, 564, 36, g);
        disk(0, shelfTop - 6, 282, '#625c55', 7);
        line(
          [
            [-276, shelfTop - 40],
            [276, shelfTop - 40],
          ],
          '#ffffffa0',
          2,
        );
      });
      break;
    }
    case 'paper-rip': {
      fill('#fd5933');
      scene(() => {
        type('OPEN', 0, 0, 211, '#231723', 970, 594);
        const jag = seq(186, (i, v) => [
          (rand(i + 19) - 0.5) * (12 + 50 * u) + 20 * sin(v * 11),
          -310 + v * 620,
        ]);
        const spread = ease(t, 0.025, 0.72) - ease(t, 0.84, 1);
        const sheet = grainLayer('rip', 1000, 620, 48000, ['#0000000f', '#ffffff2a']);
        for (const sign of [-1, 1]) {
          const offset = (y) => sign * (391 * spread * ease(spread * 1.83, 0, (y + 360) / 650 + 0.62));
          const path = jag.map(([x, y]) => [x + offset(y), y]);
          const outer = [...path, [sign * 1900, 310], [sign * 1900, -310]];
          line(path, '#5125184f', 27);
          line(path, '#fff9e8', 17);
          clipShape(c, outer, () => {
            rect(-1900, -312, 3800, 624, '#2f3dcc');
            local(c, sign * 432 * spread, 0, sign * spread * 0.04, () => {
              for (let j = 0; j < 8; j++) ring(0, 5, 83 + 16 * j, '#f8f2df', 9);
              type('01', 0, 0, 95, '#fff8e8', 880, 167);
              c.drawImage(sheet, -500, -310);
            });
          });
        }
      });
      break;
    }
    case 'sand-trace': {
      fill('#ebb873');
      const bed = grainLayer(
        'sand',
        750,
        610,
        167000,
        ['#91542f47', '#fff1ba91', '#d9945568', '#a7572935'],
        1.5,
      );
      for (let j = 0; j < W; j += 750) c.drawImage(bed, j, -1);
      scene(() => {
        const q = ease(t, 0.02, 0.8);
        const path = (v) => [
          (v - 0.5) * 570 + 62 * sin(tau * v * 2.2),
          -139 * sin(tau * (v * 1.84 + 0.08)) + 51 * cos(tau * v),
        ];
        fade(1 - ease(t, 0.83, 1), () => {
          const pts = seq(Math.ceil(q * 192) + 2, (_, k) => path(q * k));
          line(
            pts.map(([x, y]) => [x, y + 5]),
            '#f8dd9e',
            26,
          );
          line(pts, '#bf7944', 23);
          line(
            pts.map(([x, y]) => [x, y - 4]),
            '#905031',
            11,
          );
          line(
            pts.map(([x, y]) => [x, y - 2]),
            '#b46535',
            6,
          );
          for (let i = 0; i < q * (thumb ? 360 : 2000); i++) {
            const k = i / (thumb ? 360 : 2000),
              pt = path(k),
              next = path(k + 0.001);
            const b = Math.atan2(next[1] - pt[1], next[0] - pt[0]) + pi / 2;
            const distance =
              (10 + rand(i) * (0.3 + u) * 19) * (i % 2 ? 1 : -1) * (1 + 0.52 * (1 - ease(q - k, 0, 0.092)));
            disk(
              pt[0] + cos(b) * distance,
              pt[1] + sin(b) * distance,
              0.6 + 1.65 * rand(i * 32),
              i % 4 ? '#fff1b8a6' : '#bc7649',
            );
          }
          const [x, y] = path(q);
          fade(1 - ease(t, 0.75, 0.87), () => ball(x, y - 7, 13, chrome));
        });
      });
      break;
    }
  }
};
