scenes.product = ({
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
  type,
  shadow,
  ball,
  chrome,
  paper,
  pi,
  a,
  ink,
  white,
  lime,
  orange,
  mod,
  hold,
  seq,
  scene,
  mask,
  line,
  ring,
  box,
  label,
  glow,
  fade,
  metal,
  rot3,
  project,
}) => {
  const studio = () =>
    fill(radial(X, Y - 155, Math.max(X * 1.17, 636), '#47414e', '#201f27', '#0f0d12', '#070709'));
  const steel = (x, w) =>
    lin(x, 0, x + w, 0, '#686b78', '#edf0f5', '#a4a3aa', '#ddd9ce', '#f8f5ec', '#7e7d88', '#474751');
  const blackRim = (x, w) =>
    lin(x, 0, x + w, 0, '#13151b', '#4b4d51', '#191a21', '#131318', '#4c4e50', '#151519');
  switch (id) {
    case 'phone-turn': {
      studio();
      const turn = (1 - hold(0.094, 0.71, 0.83)) * (1.05 + 0.49 * u);
      const pose = (x, y, z = 0) => project(rot3([x, y, z], 0.045, turn, 0.02 - 0.16 * sin(turn)));
      const slab = (w, h, z, r = 31) => {
        const vertices = [];
        for (let i = 0; i < 4; i++) {
          const signX = i === 0 || i === 3 ? 1 : -1,
            signY = i < 2 ? 1 : -1;
          for (let j = 0; j <= 7; j++) {
            const b = ((i + j / 7) * pi) / 2;
            vertices.push(pose(signX * (w / 2 - r) + r * cos(b), signY * (h / 2 - r) + r * sin(b), z));
          }
        }
        return vertices;
      };
      scene(() => {
        shadow(0, 252, 164, 19, 0.77);
        for (let j = -15; j < 13; j++) {
          poly(
            slab(212, 446, j),
            j === -15 ? '#dee8fa' : j === 11 ? '#edece6' : j === 12 ? '#181716' : steel(-156, 267),
          );
        }
        if (turn > 0.028) {
          for (const yy of [-99, -44, 23]) {
            const pts = [
              [-108, yy - 20, -5],
              [-108, yy - 20, 5],
              [-108, yy + 20, 5],
              [-108, yy + 20, -5],
            ].map((pt) => pose(...pt));
            poly(pts, '#363841');
            line(pts, '#444653', 1.36);
          }
        }
        const screen = slab(194, 428, 13, 23);
        const pos = (x, y) => pose(x, y, 13);
        clipShape(c, screen, () => {
          rect(-240, -280, 480, 570, lin(-78, -177, 77, 196, '#290b66', '#7742dc', '#e095fd', '#ff7b3c'));
          for (let i = 0; i < 23; i++) {
            const b = pi * (i / 23);
            const pts = seq(92, (_, v) =>
              pos(102 * cos(v * tau + b) - 13, 171 * sin(v * tau) + 24 * cos(2 * b)),
            );
            line(pts, '#c7ebff6e', 2.15);
          }
          const shine = -173 + 332 * ease(t, 0.24, 0.64);
          const gradient = lin(
            shine - 73,
            -67,
            shine + 18,
            -17,
            '#ffffff00',
            '#ffffff0b',
            '#fff5f9a1',
            '#ffffff00',
          );
          fade(hold(0.18, 0.39, 0.59), () => rect(-220, -260, 440, 520, gradient));
          line([pos(-19, -193), pos(19, -193)], '#0a0b10', 10);
          line([pos(-29, 199), pos(29, 199)], '#fffaf6', 3);
        });
      }, S * 1.024);
      break;
    }
    case 'key-travel': {
      fill(lin(0, 0, 0, H, '#e9e8df', '#c0beb8'));
      scene(
        () => {
          shadow(0, 91, 391, 63, 0.76);
          box(-338, -55, 676, 158, 28, '#747376');
          box(-338, -74, 676, 155, 28, lin(-336, 0, 341, 20, '#dfdfd8', '#b8b7b8', '#f8f7ef'));
          box(-322, -62, 644, 130, 16, '#272631');
          const hit = (0.16 + u * 0.84) * 37;
          for (let j = 0; j < 5; j++) {
            const x = (j - 2) * 126,
              v = t - j * 0.142;
            const down =
              ease(v, 0.028, 0.119) - ease(v, 0.128, 0.212) - 0.14 * Math.sin(phase(v, 0.212, 0.281) * pi);
            const y = -78 + hit * down;
            const accent = j === 2;
            box(x - 60, y + 27, 120, 111 - hit * down, 12, accent ? '#85361c' : '#6d6d6e');
            poly(
              [
                [x - 57, y + 48],
                [x + 57, y + 48],
                [x + 60, 47],
                [x - 60, 47],
              ],
              accent ? '#b5441a' : '#aaa9a6',
            );
            box(
              x - 56,
              y,
              112,
              100,
              14,
              accent ? '#ff6132' : lin(x - 24, y, x + 42, y + 109, '#fffcf3', '#e7e4dc'),
            );
            box(x - 51, y + 5, 102, 89, 13, accent ? '#fa5220' : '#e8e5df');
            type('SHIFT'[j], x, y + 47, 46, accent ? white : ink, 690, 70);
            fade(down, () => {
              glow(x, y + 52, 96, '212,255,114', 0.8);
              type('SHIFT'[j], x, y + 47, 46, '#19260b', 760, 70);
            });
          }
        },
        S,
        X,
        Y,
        -0.11,
      );
      break;
    }
    case 'can-spin': {
      fill(lin(0, 0, 0, H, '#ffa942', '#ff7531', '#f95a23'));
      const labelArt = cachedArt('can-label', () =>
        artboard(960, 620, (g) => {
          g.fillStyle = '#ffe092';
          g.fillRect(0, 0, 960, 620);
          for (let i = 0; i < 26; i++) {
            g.beginPath();
            g.arc(493, 380, 66 + i * 14, 0, tau);
            g.lineWidth = 5;
            g.strokeStyle = '#ff6c22';
            g.stroke();
          }
          g.fillStyle = '#f75d21';
          g.fillRect(0, 117, 960, 196);
          g.font = '950 166px DM, sans-serif';
          g.textAlign = 'center';
          g.fillStyle = '#fff3c7';
          g.fillText('POP', 480, 295, 326);
          g.font = '700 39px DM, sans-serif';
          g.fillText('CITRUS', 480, 153, 175);
          g.fillStyle = '#ff6a22';
          g.fillRect(0, 473, 960, 107);
          g.font = '600 26px Plex, monospace';
          g.fillStyle = '#fff3c7';
          g.fillText('330 ML', 480, 536);
          for (let i = 0; i < 18; i++) {
            g.fillStyle = '#66260a';
            g.fillRect(24 + 9 * i, 344, 2 + (i % 3), 94);
          }
        }),
      );
      scene(
        () => {
          const spin = hold(0.063, 0.779, 0.862) * (tau * (1 + Math.round(u * 2)) + 1.65) - 1.65;
          const r = 105,
            h = 364;
          shadow(2, 225, 192, 26, 0.51);
          disk(0, 198, 88, '#42352b', 13);
          rect(-88, 186, 176, 16, steel(-88, 176));
          disk(0, 201, 88, steel(-88, 176), 7);
          poly(
            [
              [-105, 180],
              [105, 180],
              [88, 200],
              [-88, 200],
            ],
            lin(-109, 0, 109, 0, '#b3511f', '#ffd686', '#e78036', '#b94214'),
          );
          poly(
            [
              [-105, -180],
              [105, -180],
              [88, -203],
              [-88, -203],
            ],
            lin(-105, 0, 105, 0, '#ffb832', '#ffd689', '#fb983f'),
          );
          rect(-89, -209, 178, 10, steel(-90, 180));
          disk(0, -208, 89, '#ffeddc', 7);
          disk(0, -208, 84, '#9c887c', 5);
          for (let i = -r; i < r; i++) {
            const g = Math.asin((i + 0.5) / r);
            const src = mod(0.5 + (g - spin) / tau) * 960;
            c.drawImage(
              labelArt,
              src,
              0,
              Math.min(958 - src > 0 ? 958 - src : 1, 1.6 / cos(g)),
              620,
              i,
              -182,
              1.38,
              h,
            );
          }
          rect(
            -r,
            -182,
            2 * r,
            364,
            lin(
              -r,
              0,
              r,
              0,
              '#45120ba3',
              '#8534221c',
              '#fff7ca57',
              '#fffad609',
              '#ffffff15',
              '#3c130c21',
              '#44130788',
              '#fff89977',
            ),
          );
          rect(
            -r,
            -182,
            2 * r,
            364,
            lin(0, -182, 0, 182, '#e8a4567c', '#fdb36b00', '#6a2e0900', '#72280031'),
          );
        },
        1.056 * S,
        X,
        Y,
        -0.075 * sin(a),
      );
      break;
    }
    case 'laptop-open': {
      studio();
      const lid = hold(0.093, 0.669, 0.848);
      const angle = 0.028 + lid * (1.23 + 0.54 * u);
      const view = (x, y, z) => project(rot3([x, y, z], -0.423, -0.145, 0.018));
      const deck = (x, y) => view(x, 0, y - 132),
        face = (x, y) => view(x, -y * sin(angle), -132 + y * cos(angle));
      const quad = (fn, x, y, w, h) => [fn(x, y), fn(x + w, y), fn(x + w, y + h), fn(x, y + h)];
      scene(
        () => {
          shadow(0, 106, 368, 67, 0.83);
          poly(quad(deck, -267, -2, 534, 294), steel(-263, 526));
          const deckV = quad(deck, -267, -2, 534, 294);
          line([deckV[3], deckV[2]], '#79797d', 10);
          poly(quad(deck, -264, 1, 528, 279), lin(0, -96, 0, 155, '#373641', '#b9b8bc'));
          for (let i = 0; i < 12; i++)
            for (let j = 0; j < 5; j++) poly(quad(deck, -229 + i * 38, 18 + j * 30, 35, 26), '#22232d');
          poly(quad(deck, -93, 173, 186, 91), '#787981');
          fade(lid * 0.65, () =>
            poly(quad(deck, -255, 0, 510, 275), lin(0, -48, 0, 161, '#a276ff', '#fcb2f60b')),
          );
          const back = quad(face, -267, 0, 534, 297);
          poly(back, '#171620');
          line([...back, back[0]], '#acabbd', 5);
          const panel = quad(face, -253, 13, 506, 269);
          if (angle > 0.42)
            clipShape(c, panel, () => {
              poly(panel, lin(-171, -292, 141, -18, '#3327b5', '#8050fe', '#ff9ea4'));
              for (let i = 0; i < 18; i++)
                line(
                  seq(85, (_, q) => face(-260 + 520 * q, 134 + 101 * sin(q * 6 + i * 0.12) + 4 * i)),
                  '#ffeaff8c',
                  2,
                );
            });
          else poly(back, '#757684');
        },
        S,
        X,
        Y + 58 * S,
      );
      break;
    }
    case 'dial-turn': {
      studio();
      scene(() => {
        const v = hold(0.048, 0.736, 0.87) * (8 + Math.round(u * 19)),
          pos = Math.floor(v) + ease(mod(v), 0.12, 0.75);
        const start = 0.74 * pi,
          theta = start + (pos * pi) / 18;
        shadow(0, 24, 260, 200, 0.88);
        ring(0, 0, 199, '#090912', 49);
        for (let i = 0; i <= 27; i++) {
          const b = start + (i * pi) / 18;
          line(
            [
              [(i % 3 ? 189 : 181) * cos(b), (i % 3 ? 189 : 181) * sin(b)],
              [210 * cos(b), 210 * sin(b)],
            ],
            pos >= i ? lime : '#68697a',
            i % 3 ? 2 : 4,
          );
        }
        ring(0, 0, 168, '#43454e', 6);
        ring(0, 0, 168, lime, 6, start, theta);
        disk(0, 4, 154, '#070707');
        for (let i = 0; i < 90; i++) {
          const b = (i * tau) / 90 + theta;
          line(
            [
              [140 * cos(b), 140 * sin(b)],
              [149 * cos(b), 149 * sin(b)],
            ],
            '#94949b',
            3,
          );
        }
        const g = c.createConicGradient(theta, 0, 0);
        ['#858389', '#efece3', '#5d5b64', '#e9e8e1', '#9e9ea7', '#646675', '#dddcd7', '#858389'].forEach(
          (col, i) => g.addColorStop(i / 7, col),
        );
        disk(0, 0, 141, g);
        for (let r = 5; r < 139; r += 2) ring(0, 0, r, '#f8f6f457', 0.66);
        local(c, 0, 0, theta, () => {
          box(85, -6, 53, 12, 5, '#101117');
          box(91, -3, 41, 6, 3, lime);
        });
      });
      break;
    }
    case 'package-lift': {
      fill('#e8e2d7');
      const lid = hold(0.065, 0.484, 0.835),
        gift = hold(0.422, 0.74, 0.768);
      const shear = (x, z, h) => [x * 0.92 - z * 0.55, h + x * 0.18 + z * 0.285];
      const carton = (y, h, top, front, side) => {
        const base = [
          [-157, -121],
          [157, -121],
          [157, 121],
          [-157, 121],
        ];
        const lower = base.map(([x, z]) => shear(x, z, y + h)),
          upper = base.map(([x, z]) => shear(x, z, y));
        poly([upper[1], upper[2], lower[2], lower[1]], side);
        poly([upper[2], upper[3], lower[3], lower[2]], front);
        poly(upper, top);
        return base;
      };
      scene(() => {
        shadow(-30, 185, 318, 56, 0.49);
        const pts = carton(87, 71, '#7e756c', '#cfb592', '#be9a79');
        poly(
          pts.map(([x, z]) => shear(x * 0.91, z * 0.88, 87)),
          '#1a1821',
        );
        disk(0, 86, 94, '#0a090f', 34);
        const up = 85 - gift * (70 + u * 24);
        ball(0, up - 12, 58, metal);
        ring(-14, up - 28, 16, '#ffe6acbd', 4, pi, 1.65 * pi);
        carton(38 - lid * (213 + 42 * u), 51, '#fff3d6', '#fce8c5', '#e5c7a2');
        local(
          c,
          0,
          38 - lid * (213 + 42 * u),
          0.178,
          () => type('SOL', 0, 0, 68, '#ad5628', 907, 185),
          1,
          0.63,
        );
      });
      break;
    }
    case 'swatch-switch': {
      fill('#e8e5e2');
      const k = hold(0.057, 0.368, 0.875),
        color = hold(0.124 + u * 0.22, 0.59 + u * 0.177, 0.862);
      const cols = ['#213072', '#f25125', '#138262'];
      scene(() => {
        const headset = (col) => {
          ring(0, -52, 147, '#383738', 47, pi, 2 * pi);
          ring(0, -52, 147, col, 39, pi, 2 * pi);
          ring(0, -52, 151, '#ffffff6c', 5, pi, 2 * pi);
          for (const dir of [-1, 1])
            local(c, dir * 139, 22, dir * 0.19, () => {
              box(-13, -99, 26, 99, 8, steel(-13, 26));
              box(-54, -67, 108, 147, 49, col);
              box(
                -39,
                -61,
                80,
                120,
                42,
                lin(-37, 0, 41, 0, '#00000036', '#ffffff12', '#ffffff44', '#0000002c'),
              );
              box(
                dir === -1 ? 25 : -67,
                -72,
                42,
                157,
                20,
                lin(-52, 0, 52, 0, '#16141a', '#4e4950', '#16141a'),
              );
              ring(0, 5, 21, '#fff9eabf', 3);
              line(
                [
                  [-9, 5],
                  [9, 5],
                ],
                '#fff9eabf',
                3,
              );
            });
        };
        shadow(0, 129, 220, 19, 0.27);
        headset(cols[0]);
        mask(-234, -254, 468 * color, 415, () => headset(cols[1]));
        for (let j = 0; j < 3; j++) disk((j - 1) * 82, 202, 25, cols[j]);
        ring((k - 1) * 82, 202, 34, ink, 3.2);
      });
      break;
    }
    case 'watch-crown': {
      fill('#131313');
      scene(() => {
        const pull = hold(0.042, 0.257, 0.7),
          time = hold(0.254, 0.718, 0.904) * (0.46 + 1.71 * u);
        for (const y of [-474, 112])
          box(
            -100,
            y,
            200,
            362,
            31,
            lin(-103, 0, 104, 0, '#110f0f', '#52352b', '#2a1814', '#604036', '#0c0a0a'),
          );
        disk(0, 0, 182, steel(-182, 364));
        disk(0, 0, 169, '#141918');
        ring(0, 0, 165, '#c4baa9', 2);
        for (let j = 0; j < 60; j++) {
          const b = (tau * j) / 60,
            r = j % 5 ? 146 : 129;
          line(
            [
              [r * cos(b), r * sin(b)],
              [151 * cos(b), 151 * sin(b)],
            ],
            j % 5 ? '#8b9089' : '#fff4df',
            j % 5 ? 1.7 : 5,
          );
        }
        type('NOON', 0, -62, 20, '#dad4c8', 560, 81);
        for (const [b, r, w] of [
          [tau * (time / 12 - 0.435), 88, 8],
          [tau * (time - 0.085), 121, 5],
        ]) {
          line(
            [
              [-19 * cos(b), -19 * sin(b)],
              [r * cos(b), r * sin(b)],
            ],
            paper,
            w,
          );
        }
        disk(0, 0, 9, orange);
        rect(176, -8, 36, 16, steel(176, 36));
        const x = 183 + 23 * pull;
        box(x, -32, 38, 64, 8, lin(x, -32, x, 32, '#64625f', '#fff6d8', '#8b8c8e', '#282928'));
        for (let j = 0; j < 8; j++) rect(x + 2, -29 + mod(j / 8 + time) * 54, 34, 2, '#191b2199');
      }, 1.06 * S);
      break;
    }
    case 'lens-stack': {
      studio();
      const gap = hold(0.055, 0.651, 0.876);
      scene(
        () => {
          shadow(0, 221, 348, 39, 0.72);
          const extent = 87 + (92 + u * 66) * gap;
          const positions = seq(8, (_, q) => [-extent + q * extent * 2, 0]);
          line(
            [
              [-319, 0],
              [319, 0],
            ],
            '#68728c',
            1.6,
          );
          for (let j = 0; j < 8; j++) {
            const shell = j === 0 || j === 7 || j === 4;
            const x = positions[j][0],
              r = shell ? 149 : j === 3 ? 96 : 129;
            local(
              c,
              x,
              0,
              0,
              () => {
                if (shell) {
                  rect(
                    -22,
                    -r,
                    46,
                    2 * r,
                    lin(0, -r, 0, r, '#85818b', '#37353c', '#11121b', '#202127', '#403f51'),
                  );
                  disk(-22, 0, r * 1.01, '#171724');
                  ring(-22, 0, r, '#6b6b7b', 4);
                  disk(22, 0, r, blackRim(-105, 214));
                  ring(22, 0, r - 3, '#a3a3b6', 3);
                  disk(22, 0, r - 20, radial(-10, -40, r, '#25283b', '#1c1930', '#08080c'));
                } else {
                  disk(0, 0, r, lin(-r, -40, r, 13, '#92cbffe3', '#92bcff44', '#8c6bca38', '#a7fafa8a'));
                  ring(0, 0, r, '#bfeaff', 3.9);
                  ring(0, 0, r - 12, '#fafcffee', 7, 3.6, 4.32);
                }
              },
              shell ? 0.42 : 0.32,
              1,
            );
          }
          const ray = hold(0.576, 0.813, 0.863);
          mask(-314, -172, 633 * ray, 350, () => {
            const pts = [
              [-316, 42],
              [-extent, 42],
              [-extent * 0.46, 17],
              [extent * 0.43, -24],
              [extent, -35],
              [322, -35],
            ];
            line(pts, '#ffb45938', 19);
            line(pts, '#fff2d2', 3.2);
          });
        },
        S,
        X,
        Y,
        -0.16,
      );
      break;
    }
    case 'fabric-tag': {
      fill('#ecdfc8');
      const v = phase(t, 0, 0.957),
        drop = 283 * (1 - ease(t, 0, 0.21) + ease(t, 0.849, 1));
      const theta = cos(v * 4.68 * pi) * (0.49 + 0.63 * u) * Math.exp(-v * 3.76);
      const twist = 1.44 * Math.exp(-Math.abs(v - 0.388) * 4.8) * sin(v * 4 * pi);
      scene(() => {
        const anchor = -224 - drop;
        shadow(0, 227, 181, 22, 0.22);
        local(c, 0, anchor, theta, () => {
          line(
            [
              [0, 0],
              [0, 147],
            ],
            '#55463b',
            3,
          );
          local(
            c,
            0,
            142,
            0,
            () => {
              box(-108, -23, 216, 293, 5, '#39211b');
              box(-108, -28, 216, 294, 6, '#f9592c');
              disk(0, 0, 14, '#a3341b');
              disk(0, 0, 9, '#ecdfc8');
              type('DAY', -3, 84, 81, ink, 900, 193);
              type('07', -2, 150, 94, ink, 890, 182);
              for (let i = 0; i < 36; i++) rect(-77 + i * 4.3, 217, 1.45 + rand(i) * 1.49, 22, ink);
            },
            cos(twist),
            1,
          );
        });
        ball(0, anchor, 10, chrome);
      });
      break;
    }
  }
};
