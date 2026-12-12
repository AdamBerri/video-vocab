scenes.physics = ({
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
  shadow,
  ball,
  chrome,
  paper,
  pi,
  white,
  orange,
  mix,
  mod,
  hold,
  seq,
  scene,
  line,
  ring,
  box,
  glow,
  fade,
  metal,
  silver,
  rot3,
  project,
}) => {
  const eggshell = '#f6f1e6',
    ground = 125;
  const darkRoom = () => fill(radial(X, Y, Math.max(X, 490), '#242535', '#131420', '#090912'));
  switch (id) {
    case 'domino-run': {
      fill(lin(0, 0, 0, H, '#ede6d8', '#fff9e9', '#dcd4c6'));
      const count = 13,
        h = 116,
        w = 19,
        d = 41;
      const onset = 0.117 + 0.106 * u,
        dt = 0.0388;
      const touch = Math.asin((d - w) / h),
        rest = Math.acos(w / d);
      const k = t - onset;
      scene(() => {
        shadow(10, ground + 4, 388, 21, 0.43);
        fade(1 - ease(t, 0.863, 1), () => {
          const angle = [];
          for (let j = count - 1; j >= 0; j--) {
            const q = Math.max(0, k / dt - j);
            let theta = touch * q * q;
            if (j < count - 1) {
              const next = angle[j + 1];
              theta = Math.min(theta, rest, next + Math.asin(clamp((d * cos(next) - w) / h)));
            } else theta = Math.min(pi / 2, theta);
            angle[j] = theta;
            const x = -271 + j * d;
            local(c, x, ground, theta, () => {
              box(-w, -h, w, h, 3, j % 2 ? '#1f3395' : '#2c43f4');
              box(-4, -h, 4, h, 2, '#798bff');
              rect(-w, -h + 19, w - 2, 5, white);
            });
          }
          const x = -271 - w - 28 + Math.min(0, k * 577) - 26 * ease(k, 0.008, 0.135);
          ball(x, ground - 28, 28, metal);
        });
      }, S * 1.05);
      break;
    }
    case 'pluck-string': {
      darkRoom();
      scene(() => {
        const v = t - 0.239,
          f = 0.389;
        const stretch = ease(t, 0, 0.234);
        const initial = (q) => {
          let x = 2 * mod(q / 2);
          const sign = x > 1 ? -1 : 1;
          if (x > 1) x = 2 - x;
          return -sign * 145 * Math.min(x / f, (1 - x) / (1 - f));
        };
        const wave = (x, age) => {
          if (age < 0) return initial(x) * stretch;
          const d = age * (3.1 + 6 * u);
          return (initial(x + d) + initial(x - d)) * 0.5 * Math.exp(-3.88 * age) * (1 - ease(t, 0.85, 1));
        };
        for (let i = 7; i >= 0; i--) {
          const pts = seq(216, (_, x) => [(x - 0.5) * 622, wave(x, v - 0.007 * i)]);
          if (i) fade((0.09 * (8 - i)) / 8, () => line(pts, '#8afbc1', 3));
          else line(pts, '#cffabb', 5);
        }
        for (const s of [-1, 1]) ball(s * 311, 0, 13, chrome);
        fade(1 - ease(t, 0.226, 0.296), () => disk((f - 0.5) * 622, initial(f) * stretch, 13, orange));
      });
      break;
    }
    case 'elastic-hit': {
      fill('#174a43');
      scene(() => {
        const b = 0.27 + 0.87 * u,
          r = 41,
          velocity = 555;
        const before = Math.min(0, t - 0.437),
          after = Math.max(0, t - 0.437);
        const normal = [cos(b), -sin(b)],
          initial = [-normal[0] * r, -normal[1] * r],
          target = normal.map((v) => v * r);
        const impulse = velocity * cos(b);
        const cue = [
          initial[0] + velocity * before + after * (velocity - impulse * normal[0]),
          initial[1] - after * impulse * normal[1],
        ];
        const object = target.map((x, i) => x + after * impulse * normal[i]);
        c.setLineDash([6, 11]);
        line([[-338, initial[1]], initial], '#fefdee6c', 2);
        fade(1 - ease(t, 0.888, 1), () => {
          for (const [pos, start, palette] of [
            [cue, initial, ['#ffffff', '#fcfcf9', '#ecebe8', '#a6a5ae', '#717182']],
            [object, target, metal],
          ]) {
            if (t > 0.437) line([start, pos], '#fff9e69c', 2);
            shadow(pos[0] + 9, pos[1] + 18, r * 1.26, r * 0.94, 0.7);
            ball(...pos, r, palette);
          }
        });
      }, S);
      break;
    }
    case 'hourglass': {
      darkRoom();
      scene(() => {
        const sand = lin(-110, -117, 100, 168, '#ffbd60', '#fc882f', '#fcb544');
        const q = hold(0.078, 0.854 - u * 0.118, 0.88),
          r = 116;
        const side = (dir) => seq(90, (_, v) => [dir * (5 + 119 * smooth(abs(v * 2 - 1))), v * 371 - 185]);
        const shape = [...side(1), ...side(-1).reverse()];
        poly(shape, lin(-121, 0, 121, 0, '#a3e1ef68', '#12142603', '#b7d1fa4d', '#11101900', '#bcd9ff57'));
        clipShape(c, shape, () => {
          const top = -178 * Math.sqrt(1 - clamp(q)),
            h = 144 * q;
          if (q < 1) rect(-128, top, 256, -top, sand);
          const stream = sin(pi * clamp(q)) ** 0.45;
          for (let i = 0; i < 125; i++) {
            const v = mod(t * 2.88 + rand(i)),
              y = 171 * v * v;
            if (i < 125 * stream)
              disk((rand(i + 28) - 0.5) * (6 + 12 * v), y, 1 + rand(i * 22) * 1.9, '#ffd365');
          }
          const base = seq(83, (_, v) => {
            const x = (v - 0.5) * 260;
            return [x, 190 - h - 31 * q * Math.max(0, 1 - abs(x) / 105) + 2 * rand(193 * v)];
          });
          poly([...base, [132, 202], [-132, 201]], sand);
        });
        for (const dir of [-1, 1]) {
          line(side(dir), '#d4f3ffd9', 3);
          box(-152, dir * 193 - 9, 304, 18, 7, '#bba890');
          rect(-144, dir * 193 - 7, 288, 3, paper);
        }
      }, 1.12 * S);
      break;
    }
    case 'orbit-slingshot': {
      fill('#05051a');
      scene(() => {
        for (let i = 0; i < 312; i++) {
          disk(1747 * rand(i * 4 + 89) - 870, 647 * rand(i + 2) - 321, rand(17 * i) * 1.58, '#c9c1ef8e');
        }
        const eccentricity = 1.75 + u * 0.99,
          scale = (105 + 89 * u) / (eccentricity - 1);
        const path = (v) => {
          const M = (v - 0.5) * 5.55;
          let h = Math.asinh(M / eccentricity);
          for (let j = 0; j < 6; j++)
            h -= (eccentricity * Math.sinh(h) - h - M) / (eccentricity * Math.cosh(h) - 1);
          return [
            scale * Math.sqrt(eccentricity ** 2 - 1) * Math.sinh(h),
            103 - scale * (eccentricity - Math.cosh(h)),
          ];
        };
        glow(0, 103, 222, '58,125,251', 0.65);
        ball(0, 103, 77, ['#edfcff', '#60a2ff', '#0a25a6', '#100f42', '#0c0622']);
        ring(0, 103, 77, '#80c0ff', 2, -3.02, -0.83);
        const pts = seq(108, (_, v) => path(v));
        c.setLineDash([5, 9]);
        line(pts, '#bfd2fe48', 1.4);
        c.setLineDash([]);
        for (let j = 0; j < 54; j++) {
          const v = t - j * 0.0039;
          fade(1 - j / 54, () => line([path(v), path(v - 0.004)], '#ffce97', 4));
        }
        glow(...path(t), 43, '255,136,80');
        disk(...path(t), 9, '#fff5c6');
      });
      break;
    }
    case 'spring-chain': {
      fill(eggshell);
      scene(() => {
        const beads = seq(8, (i, q) => {
          const age = t - 0.076 * q * 7;
          const damp = 3 + 5.5 * u;
          const pulse = age > 0 ? Math.sin(age * 5.6 * pi) * Math.exp(-damp * age) : 0;
          return [mix(-298, 298, q) + pulse * 48 * (1 - ease(t, 0.837, 1)), 0];
        });
        shadow(7, 56, 407, 11, 0.31);
        for (let j = 0; j < 7; j++) {
          const x = beads[j][0],
            end = beads[j + 1][0];
          line(
            seq(127, (_, q) => [mix(x, end, q) + 2.4 * sin(q * tau * 5), 10 * cos(q * tau * 5)]),
            '#45414d',
            3.1,
          );
        }
        for (const [i, pt] of beads.entries()) ball(...pt, 24, i % 2 ? metal : silver);
      });
      break;
    }
    case 'buoyancy': {
      fill('#eaf4f8');
      scene(() => {
        const age = t - 0.298,
          y0 = 8;
        const y =
          age < 0
            ? -206 + 214 * (t / 0.298) ** 2
            : y0 + 108 * Math.exp(-4.82 * age) * sin((15 + 9 * u) * age);
        const z = y - 206 * ease(t, 0.866, 1);
        ball(0, z, 61, metal);
        const ripple = seq(220, (_, v) => {
          const x = (v - 0.5) * Math.max(1297, W / S + 15),
            d = age - abs(x) * 0.00128;
          return [x, d > 0 ? 17 * sin(d * 32) * Math.exp(-3.8 * d) * Math.exp(-abs(x) * 0.0038) : 0];
        });
        poly([...ripple, [2100, 620], [-2100, 620]], lin(0, 0, 0, 300, '#52cdeb98', '#036cc1d9'));
        line(ripple, '#ffffffeb', 4.4);
        if (age > 0)
          for (let j = 0; j < 47; j++) {
            const s = age * (3.4 + rand(3 * j) * 2.2),
              x = (j % 2 ? 1 : -1) * (44 + s * rand(j) * 137);
            if (s < 1) disk(x, -450 * s * (1 - s) * rand(j * 7), 1.2 + rand(j + 1) * 3, '#48abd9');
          }
      });
      break;
    }
    case 'tether-ball': {
      fill('#f6e4c9');
      scene(() => {
        const L = 197 + 102 * u,
          anchor = -179;
        const a0 = -1.102,
          dx = L * sin(a0),
          dy = L * cos(a0);
        const q = phase(t, 0.312, 0.831),
          swing = -1.102 + 2.03 * sin((q * pi) / 2);
        const pos = t < 0.312 ? [dx, -47 + (dy + 47) * pow(t / 0.312, 2)] : [L * sin(swing), L * cos(swing)];
        const slack = Math.max(0, L - Math.hypot(...pos));
        const curve = seq(44, (_, v) => [
          pos[0] * v,
          anchor + pos[1] * v + (slack * 1.64 + 34 * Math.sqrt(slack)) * v * (1 - v),
        ]);
        fade(1 - ease(t, 0.856, 1), () => {
          line(curve, '#463329', 4);
          ball(pos[0], anchor + pos[1], 40, metal);
        });
        disk(0, anchor, 17, '#382530');
        disk(0, anchor, 5, white);
        shadow(0, 197, 306, 13, 0.2);
      });
      break;
    }
    case 'cloth-pin': {
      darkRoom();
      scene(() => {
        const age = Math.max(0, t - 0.123);
        const drop =
          (97 + 155 * u) *
          (1 - Math.exp(-6 * age) * (cos(18 * age) + sin(18 * age) / 3)) *
          (1 - ease(t, 0.867, 1));
        const point = (v, w) => {
          const x = (v - 0.5) * 2,
            z = (w - 0.5) * 2;
          const y = -116 + drop * (1 - 0.5 * x * x - 0.5 * z * z);
          return project(rot3([x * 215, y, z * 165], -0.43, 0.5, 0));
        };
        for (let j = 0; j < 22; j++) {
          const q = j / 21,
            w = j % 7 === 0 ? 2.9 : 1.36;
          line(
            seq(38, (_, v) => point(v, q)),
            j % 7 === 0 ? '#ffeaba' : '#e0a4ff',
            w,
          );
          line(
            seq(38, (_, v) => point(q, v)),
            j % 7 === 0 ? '#ffeaba' : '#8879ff',
            w,
          );
        }
        for (let i = 0; i < 4; i++) ball(...point(i % 2, i >> 1), 12, metal);
      });
      break;
    }
    case 'jet-arc': {
      fill('#131c30');
      scene(() => {
        const reach = 499 + 49 * cos(pi * u),
          height = 148 + 168 * u;
        const start = -277,
          impact = 148;
        box(-332, impact - 12, 56, 47, 7, '#49566a');
        box(-291, impact - 13, 26, 24, 3, white);
        box(start + reach - 103, impact + 1, 207, 14, 6, '#8992a0');
        const count = c.canvas.width < 250 ? 214 : 712;
        for (let j = 0; j < count; j++) {
          const v = (t - (j / count) * 0.474) / 0.452;
          if (v < 0 || v > 1.23) continue;
          const n = rand(j + 4),
            d = rand(5 * j),
            k = Math.min(v, 1),
            x = start + reach * k + (n - 0.5) * 36 * k;
          const y = impact - 4 * (height + (d - 0.5) * 28) * k * (1 - k) + 5 * sin(j);
          const b = clamp((v - 1) / 0.23);
          disk(
            x + (d - 0.5) * 145 * b,
            y - 252 * n * b * (1 - b),
            1 + 2.84 * rand(14 * j),
            j % 3 ? '#9ee6ffc9' : '#4ba2ffeb',
          );
        }
      });
      break;
    }
  }
};
