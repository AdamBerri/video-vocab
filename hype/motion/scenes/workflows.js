scenes.workflows = ({
  c,
  id,
  t,
  u,
  W,
  H,
  rect,
  fill,
  disk,
  poly,
  lin,
  type,
  shadow,
  poster,
  pi,
  a,
  ink,
  white,
  orange,
  mix,
  hold,
  scene,
  mask,
  line,
  ring,
  box,
  label,
  fade,
  project,
}) => {
  const accent = '#5539ff',
    muted = '#646777',
    snow = '#f3f4f9',
    edge = '#e6e7ed',
    limeLight = '#e0fbe9';
  const board = (width = 604, height = 377, bg = white) => {
    shadow(0, height / 2, width * 0.63, 55, 0.18);
    box(-width / 2, -height / 2, width, height, 27, bg);
  };
  const pointer = (x, y, col, name) => {
    local(c, x, y, 0, () => {
      poly(
        [
          [-1, -2],
          [16, 35],
          [22, 23],
          [36, 17],
        ],
        white,
      );
      poly(
        [
          [3, 3],
          [16, 29],
          [20, 21],
          [30, 17],
        ],
        col,
      );
      if (name) {
        box(24, 27, 97, 41, 13, col);
        type(name, 72, 46, 22, white, 700, 80);
      }
    });
  };
  const check = (x, y, r, col = '#14945e') => {
    disk(x, y, r, col);
    line(
      [
        [x - r * 0.44, y],
        [x - r * 0.12, y + r * 0.32],
        [x + r * 0.43, y - r * 0.34],
      ],
      white,
      0.14 * r,
    );
  };
  const text = (s, x, y, n = 24, col = ink) => label(s, x, y, n, col, 'DM');
  const magnify = (x, y) => {
    ring(x, y, 11, muted, 3);
    line(
      [
        [x + 8, y + 8],
        [x + 17, y + 17],
      ],
      muted,
      3,
    );
  };
  fill('#ececf2');
  switch (id) {
    case 'command-palette': {
      fill(lin(0, 0, W, H, '#c4bcfe', '#f5e4f1', '#ffe5cf'));
      scene(() => {
        const show = hold(0.181, 0.388, 0.862) - hold(0.602, 0.696, 0.86);
        const key = 1 - ease(t, 0.172, 0.245) + ease(t, 0.91, 1);
        const selected = ease(t, 0.419, 0.54);
        fade(key, () => {
          for (let j = 0; j <= 1; j++) {
            const x = j ? 10 : -171,
              y = -62 + 16 * sin(pi * phase(t, 0.036, 0.174));
            box(x, -39, 161, 122, 23, '#aca9b1');
            box(x, y, 161, 124, 23, white);
            type(j ? 'K' : 'Ctrl', x + 80, y + 58, 52, ink, 750, 125);
          }
        });
        fade(show, () =>
          local(
            c,
            0,
            (1 - show) * (36 + u * 116),
            0,
            () => {
              board(560, 350, '#fff');
              magnify(-231, -128);
              text('Run a command', -193, -118, 27, muted);
              rect(-278, -81, 556, 2, edge);
              box(-260, -68 + 72 * selected, 520, 68, 13, '#ede9ff');
              for (let j = 0; j < 3; j++) {
                const y = -27 + 72 * j,
                  col = j === Math.round(selected) ? accent : ink;
                text(['New project', 'Export', 'Preferences'][j], -200, y, 25, col);
                if (!j) {
                  line(
                    [
                      [-244, y - 8],
                      [-222, y - 8],
                    ],
                    col,
                    3,
                  );
                  line(
                    [
                      [-233, y - 19],
                      [-233, y + 3],
                    ],
                    col,
                    3,
                  );
                } else if (j === 1) {
                  line(
                    [
                      [-233, y - 20],
                      [-233, y + 2],
                    ],
                    col,
                    3,
                  );
                  line(
                    [
                      [-242, y - 9],
                      [-233, y + 2],
                      [-224, y - 9],
                    ],
                    col,
                    3,
                  );
                } else ring(-233, y - 8, 10, col, 3);
                if (j === Math.round(selected)) label('Enter', 164, y, 20, col);
              }
            },
            0.89 + 0.11 * show,
          ),
        );
        fade(hold(0.653, 0.737, 0.852), () => {
          board(347, 94, '#fff');
          check(-118, 0, 21);
          text('Export complete', -76, 9, 26);
        });
      });
      break;
    }
    case 'search-filter': {
      fill('#d4e5fa');
      scene(() => {
        board(563, 422, '#fff');
        const v = hold(0.085, 0.707, 0.865),
          prefix = 'SUN'.slice(0, Math.floor(v * 3.95));
        magnify(-232, -163);
        label(prefix, -194, -152, 32, ink);
        rect(-191 + prefix.length * 19, -181, 2.6, 36, accent);
        rect(-280, -116, 560, 2, edge);
        const rows = ['Sea', 'Paper', 'Summer', 'Sun'],
          start = [0.407, 0.298, 0.528, 2];
        let y = -71;
        rows.forEach((word, i) => {
          const k = start[i] + u * 0.073 - 0.026;
          const q = i === 3 ? 1 : 1 - hold(k, k + 0.094, 0.848);
          const col = ['#4580ea', '#ff714a', '#fa78b2', '#f9c54c'][i];
          fade(q, () => {
            if (i === 3) fade(hold(0.71, 0.78, 0.838), () => box(-258, y - 33, 516, 68, 13, '#f1efff'));
            disk(-227, y, 18, col);
            text(word, -185, y + 8, 27);
            line(
              [
                [221, y - 8],
                [230, y],
                [221, y + 8],
              ],
              muted,
              2.5,
            );
          });
          y += q * 75;
        });
      });
      break;
    }
    case 'kanban-drop': {
      fill('#e9e6dc');
      scene(() => {
        const rise = hold(0.124, 0.242, 0.812),
          travel = hold(0.193, 0.692, 0.852),
          drop = hold(0.585, 0.73, 0.821);
        const card = (x, y, name, col, highlight = false) => {
          box(x, y, 285, 91, 15, highlight ? '#201f2a' : '#fffefa');
          box(x + 16, y + 15, 52, 10, 5, col);
          text(name, x + 16, y + 64, 23, highlight ? white : ink);
        };
        text('In progress', -301, -154, 26, ink);
        text('Done', 26, -154, 26, ink);
        for (let i = 0; i < 2; i++) box(-316 + i * 330, -122, 301, 297, 20, '#d6d5cf');
        const gap = hold(0.3, 0.577, 0.852);
        card(-308, -12 - 99 * rise, 'Polish copy', '#9e6cff');
        card(22, -112 + 100 * gap, 'Pick a name', '#ff895d');
        const x = -308 + travel * 330,
          y = -112 - sin(pi * travel) * (24 + u * 46) + 14 * rise * (1 - drop);
        local(c, x + 143, y + 46, 0.092 * sin(travel * pi), () => {
          if (rise > drop) shadow(0, 54, 180, 32, 0.39 * (rise - drop));
          card(-143, -46, 'Motion tests', '#5ee5b2', true);
          if (drop > 0.98) check(109, 7, 14);
        });
        pointer(x + 171 + 49 * drop, y + 32 + 119 * drop, ink);
      });
      break;
    }
    case 'diff-view': {
      fill('#1d2132');
      scene(() => {
        board(647, 363, '#10121b');
        const add = hold(0.243, 0.438, 0.864),
          gone = hold(0.494, 0.707, 0.862),
          spacing = 45 + u * 19;
        for (let j = 0; j < 3; j++) disk(-285 + j * 24, -143, 6.4, ['#fc7156', '#ffd169', '#66df9b'][j]);
        label('ease.js', -44, -136, 19, '#bcbfd2');
        rect(-322, -115, 644, 1, '#333747');
        const row = (i, y, content, col = white, sign = '') => {
          label(String(i), -284, y, 21, '#a2a7be');
          label(sign, -236, y, 25, col);
          label(content, -199, y, 26, col);
        };
        row(1, -63, 'function move(t) {', '#c2aeff');
        const y = 1,
          active = hold(0.057, 0.21, 0.867);
        fade(1 - gone, () => {
          fade(active, () => rect(-257, y - 32, 577, spacing - 1, '#5f202e'));
          row(2, y, '  return t', '#ffa8ac', '−');
        });
        const next = y + spacing * (1 - gone);
        fade(add, () => {
          rect(-257, next - 32, 577, spacing - 3, '#12392d');
          row(gone > 0.6 ? 2 : 3, next, '  return t * t', '#6afeb6', '+');
        });
        row(add - gone > 0.48 ? 4 : 3, y + spacing * (1 + add - gone), '}', '#c2aeff');
      });
      break;
    }
    case 'calendar-snap': {
      fill('#dae1fc');
      scene(() => {
        board(575, 407, '#fff');
        text('Tuesday', -242, -145, 30);
        for (let i = 0; i < 4; i++) {
          const y = -102 + i * 88;
          label(String(i + 9).padStart(2, '0') + '.00', -244, y + 6, 20, muted);
          rect(-153, y, 414, 1.2, edge);
        }
        const meeting = (x, y, name, bg, col) => {
          box(x, y, 362, 80, 11, bg);
          box(x + 8, y + 9, 5, 62, 3, col);
          text(name, x + 25, y + 47, 24, col);
        };
        meeting(-130, -98, 'Planning', '#f4ebdc', '#724910');
        meeting(-130, 78, 'Review', '#def6e7', '#236b48');
        const k = hold(0.126, 0.525, 0.84),
          q = hold(0.525, 0.664, 0.833);
        fade(k - q, () => {
          c.setLineDash([8, 8]);
          c.strokeStyle = accent;
          c.lineWidth = 2;
          c.strokeRect(-131, -10, 363, 80);
          c.setLineDash([]);
        });
        const x = mix(-337, -130, k) + (13 + 57 * u) * (k - q),
          y = -10 - 41 * (1 - q) - 36 * (1 - k);
        local(c, x, y, -0.071 * (1 - q), () => {
          if (q < 1) shadow(162, 88, 232, 44, 0.29 * (1 - q));
          meeting(0, 0, 'Design sync', accent, white);
        });
        pointer(x + 219, y + 48 + 58 * q, ink);
      });
      break;
    }
    case 'multiplayer': {
      fill('#e5e5e8');
      scene(() => {
        board(503, 357, '#fef9e7');
        const q = hold(0.21, 0.68 - 0.22 * u, 0.858),
          edit = hold(0.247, 0.59, 0.838);
        const x = -167 + 305 * q,
          y = 98 - 162 * q;
        disk(x, y, 78, '#ff734c');
        const selected = hold(0.276, 0.39, 0.6) - hold(0.547, 0.6, 0.6);
        fade(selected, () => rect(-217, -82, 270, 94, '#b9aeff'));
        const message = edit < 0.62 ? 'Draft' : 'Live';
        type(message, -94, -43, 108, ink, 874, 255);
        line(
          [
            [-211, 10],
            [-70, 10],
          ],
          ink,
          4,
        );
        fade(q, () => text('Open studio', -210, 130, 22));
        const enter = hold(0.022, 0.18, 0.875),
          leave = hold(0.564, 0.775, 0.838);
        pointer(x - 116 * (1 - enter) + 42 * leave, y + 29 + 106 * leave, '#ca391d', 'Ada');
        pointer(-319 + enter * 284 - 247 * leave, -204 + 143 * enter - 126 * leave, accent, 'Ivo');
      });
      break;
    }
    case 'upload-confirm': {
      fill('#edeafc');
      scene(() => {
        const drop = hold(0.12, 0.351, 0.863),
          compress = hold(0.304, 0.428, 0.853),
          loaded = hold(0.39, 0.733 - 0.166 * u, 0.86),
          done = hold(0.756 - 0.166 * u, 0.829 - 0.166 * u, 0.864);
        const h = 282 - 168 * compress;
        shadow(0, h / 2, 352, 39, 0.12);
        box(-272, -h / 2, 544, h, 24, '#fff');
        fade(1 - compress, () => {
          c.strokeStyle = '#ac99fd';
          c.lineWidth = 3;
          c.setLineDash([8, 10]);
          c.beginPath();
          c.roundRect(-251, -h / 2 + 20, 502, h - 40, 16);
          c.stroke();
          c.setLineDash([]);
          type('Drop here', 0, 69, 34, accent, 720, 280);
        });
        local(
          c,
          -181 * (1 - drop) - 218 * compress,
          -164 + drop * 123 + 41 * compress,
          0.23 * (drop - 1),
          () => {
            box(-43, -50, 86, 100, 11, accent);
            poly(
              [
                [6, -50],
                [43, -12],
                [6, -12],
              ],
              '#b3acff',
            );
            type('MOV', -1, 19, 23, white, 758, 77);
          },
          1 - 0.42 * compress,
        );
        fade(compress, () => {
          text('Demo.mov', -162, done * 15 - 9, 25);
          fade(1 - done, () => {
            box(-161, 12, 361, 10, 7, edge);
            box(-161, 12, 361 * loaded, 10, 7, accent);
            label(Math.round(100 * loaded) + '%', 158, -8, 18, muted);
          });
          fade(done, () => check(211, 0, 23));
        });
      });
      break;
    }
    case 'timeline-trim': {
      fill('#151519');
      scene(() => {
        board(717, 300, '#27282e');
        const k = hold(0.11, 0.534, 0.847),
          d = (39 + 76 * u) * k,
          q = hold(0.58, 0.753, 0.824);
        const x = -344,
          y = -78;
        for (let j = 0; j <= 24; j++) {
          const h = j % 4 ? 7 : 15;
          rect(-335 + 27 * j, -118, 2, h, '#90929b');
        }
        const strip = (left, w, seed) => {
          clipBox(c, left, y, w, 157, 8, () => {
            for (let j = 0; j < Math.ceil(w / 86); j++) {
              const from = left + j * 86;
              mask(from, y, 86, 157, () => {
                rect(
                  from,
                  y,
                  86,
                  157,
                  lin(0, y, 0, y + 157, ...(seed ? ['#593ace', '#f6b1b9'] : ['#e75232', '#ffcf7e'])),
                );
                disk(from + 24 + ((j * 13) % 51), -23, 22, '#fff6c5');
                poly(
                  [
                    [from, 76],
                    [from, 19],
                    [from + 26, -1 + 9 * j],
                    [from + 69, 42 - j * 7],
                    [from + 86, 29],
                    [from + 88, 79],
                  ],
                  seed ? '#261933' : '#6f2516',
                );
                rect(from + 85, y, 1, 157, '#0003');
              });
            }
          });
        };
        strip(x, 162, 0);
        const L = -177,
          w = 519;
        const begin = L + d - q * (d + 5),
          end = begin + w - 2 * d;
        fade(1 - q, () => {
          strip(L, w, 1);
          rect(L, y, d, 157, '#14141ec2');
          rect(L + w - d, y, d, 157, '#14141ec2');
        });
        mask(begin, y, end - begin, 157, () => strip(L - q * (d + 5), w, 1));
        for (const edge of [begin, end]) {
          box(edge - 9, y - 7, 18, 171, 7, '#ffd869');
          rect(edge - 1.5, -12, 3, 27, ink);
        }
        for (const v of [y - 5, y + 78 * 2]) rect(begin, v, end - begin, 6, '#ffd869');
      });
      break;
    }
    case 'version-scrub': {
      fill('#d8d8db');
      scene(() => {
        const k = hold(0, 0.842, 0.882),
          split = -305 + 610 * k;
        const poster = (after) => {
          rect(-303, -198, 606, 396, after ? '#f7b33f' : '#ceccbe');
          for (let j = 0; j < 11; j++) {
            local(c, 0, 0, (j * tau) / 11, () => {
              disk(0, 95, 29, after ? orange : '#e7e5d8', 118);
            });
          }
          type('Folio', 0, -3, 155, after ? '#251d51' : '#52504f', 842, 463);
        };
        shadow(8, 202, 361, 39, 0.21);
        clipBox(c, -303, -198, 606, 396, 17, () => {
          poster(false);
          mask(-305, -202, 610 * k, 404, () => poster(true));
        });
        const w = 2 + u * 12;
        box(split - w / 2, -200, w, 400, 6, white);
        disk(split, 0, 33, white);
        for (const dir of [-1, 1])
          line(
            [
              [9 * dir, -9],
              [18 * dir, 0],
              [9 * dir, 9],
            ],
            ink,
            3.7,
          );
      });
      break;
    }
    case 'inbox-zero': {
      fill('#f3e9d9');
      scene(() => {
        board(531, 443, '#fff');
        const rows = ['Design notes', 'New comment', 'Export ready', 'Weekly digest'];
        const names = ['D', 'C', 'E', 'W'];
        const start = 0.115,
          delta = 0.093 + 0.063 * u;
        const vals = rows.map((_, i) => hold(start + i * delta, start + 0.154 + i * delta, 0.864));
        const active = vals.filter((v) => v < 0.91).length;
        text('Inbox', -221, -159, 34);
        box(-117, -189, 44, 38, 18, active ? accent : limeLight);
        type(String(active), -95, -171, 22, active ? white : ink, 700);
        let y = -91;
        clipBox(c, -243, -133, 486, 333, 9, () => {
          for (let j = 0; j < 4; j++) {
            const k = vals[j];
            fade(1 - k, () =>
              local(c, 312 * k, y, 0, () => {
                rect(-225, -38, 450, 1, edge);
                disk(-189, 0, 23, ['#fbc195', '#afe3e1', '#c5b7ff', '#fdcfda'][j]);
                type(names[j], -190, -1, 21, ink, 720);
                text(rows[j], -142, 8, 24);
                disk(208, 0, 6, accent);
              }),
            );
            y += (1 - k) * 78;
          }
        });
        fade(vals.at(-1), () => {
          check(0, 1, 48);
          type('All clear', 0, 94, 34, ink, 735);
        });
      });
      break;
    }
  }
};
