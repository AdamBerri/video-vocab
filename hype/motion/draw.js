// All studies and their thumbnails share a seekable, deterministic renderer.
// Project the same scene into a wide stage or a nearly square phone viewport.
const tau = Math.PI * 2,
  { sin, cos, pow, abs } = Math;
const clamp = (x) => Math.min(1, Math.max(0, x));
const phase = (t, a, b) => clamp((t - a) / (b - a));
const smooth = (x) => x * x * (3 - 2 * x);
const ease = (t, a, b) => smooth(phase(t, a, b));
const sweep = (x) => (1 - cos(tau * x)) * 0.5;
const rand = (i) => (((sin(i * 42.117 + 12.4) * 4782.24) % 1) + 1) % 1;
function draw(canvas, id, t, u) {
  const c = canvas.getContext('2d', { alpha: false }),
    H = 600,
    W = (H * canvas.width) / canvas.height;
  const X = W / 2,
    Y = H / 2,
    S = Math.min(1, W / 800),
    pi = Math.PI;
  c.setTransform(canvas.height / H, 0, 0, canvas.height / H, 0, 0);
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const fill = (color) => rect(-2, -2, W + 4, H + 4, color);
  const disk = (x, y, r, col, v = r) => {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, r, v, 0, 0, tau);
    c.fill();
  };
  const poly = (pts, col) => {
    c.beginPath();
    for (const pt of pts) c.lineTo(...pt);
    c.closePath();
    c.fillStyle = col;
    c.fill();
  };
  function gradient(g, colors) {
    colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
    return g;
  }
  const lin = (x, y, z, v, ...stops) => gradient(c.createLinearGradient(x, y, z, v), stops);
  const radial = (x, y, r, ...stops) => gradient(c.createRadialGradient(x, y, 0, x, y, r), stops);
  function type(str, x, y, size, col, weight = 900, width = W * 0.83) {
    c.fillStyle = col;
    c.font = weight + ' ' + size + 'px DM, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.letterSpacing = -size * 0.065 + 'px';
    c.fillText(str, x, y + size * 0.349, width);
    c.letterSpacing = '0px';
  }
  function shadow(x, y, w, h, opacity = 1) {
    c.save();
    c.translate(x, y);
    c.scale(1, h / w);
    c.globalAlpha *= opacity;
    disk(0, 0, w, radial(0, 0, w, '#040207ed', '#04020755', '#04020700'));
    c.restore();
  }
  function ball(x, y, r, colors) {
    disk(x, y, r, radial(x - r * 0.29, y - r * 0.39, r * 1.5, ...colors));
  }
  const pearl = ['#fff', '#ffefe3', '#ffaca2', '#ed515c', '#84244b', '#f48fbc', '#401226'];
  const chrome = ['#fff', '#fafbff', '#c7deff', '#8490d1', '#292660', '#9c8eed', '#f0ccff', '#3b2358'];
  const black = '#111114',
    paper = '#fff5de';
  // Project the plate rims from local 3D coordinates. Draw back to front
  // along the vertical axis so each cap hides the one directly beneath.
  function plates(split) {
    fill(radial(X, Y * 0.65, Math.max(X, 550), '#35302f', '#1f1e20', '#101013', '#0b0b0d'));
    shadow(X, Y + 240 * S, 355 * S, 46 * S);
    shadow(X - 55 * S, Y + 229 * S, 257 * S, 33 * S, 0.85);
    const n = split ? 9 : 23;
    const depth = split ? 155 + 178 * (0.25 + 0.75 * u) * sweep(t) : 283;
    const h = split ? 7.4 : 4.35;
    const corners = [];
    for (let q = 0; q < 4; q++) {
      const x = [1, -1, -1, 1][q],
        z = [1, 1, -1, -1][q];
      for (let k = 0; k <= 6; k++) {
        const a = ((q + k / 6) * pi) / 2;
        corners.push([x * 154 + 29 * cos(a), z * 125 + 29 * sin(a)]);
      }
    }
    c.save();
    c.translate(X, Y);
    c.scale(S, S);
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1);
      const lag = f * 0.35 * u;
      const turn = ease(t, lag, lag + 0.34) - ease(t, 0.69 + lag * 0.21, 0.975 + lag * 0.07);
      const rot = split ? 0.62 + 0.23 * sin(tau * t) : 0.6 + turn * pi * 1.11 + 0.11 * sin(tau * t);
      const ca = cos(rot),
        sa = sin(rot),
        y = (f - 0.5) * depth;
      const project = (p, rise) => {
        const x = p[0] * ca - p[1] * sa,
          z = p[1] * ca + p[0] * sa;
        const k = 1900 / (1900 - z * 0.92 - (y + rise) * 0.39);
        return [x * k, (z * 0.39 - (y + rise) * 0.92) * k + 9];
      };
      const top = corners.map((p) => project(p, h)),
        bottom = corners.map((p) => project(p, -h));
      const left = Math.min(...top.map((p) => p[0])),
        right = Math.max(...top.map((p) => p[0]));
      poly(bottom, split ? '#314463' : '#551205');
      const edge = split
        ? lin(left, 0, right, 0, '#47a2cf', '#d4f5ff', '#88aec2', '#244673', '#eefeff', '#5999ae')
        : lin(left, 0, right, 0, '#ffb153', '#f2540f', '#961a00', '#ff5511', '#ff7f21', '#c72e03', '#ff7c37');
      // The front rim spans the visible contour from right to left. Close it
      // against the corresponding lower contour instead of drawing a tube.
      const front = [],
        base = [];
      for (let k = 0; k < top.length; k++) {
        const j = (k + 1) % top.length;
        if (top[k][0] > top[j][0]) {
          front.push(top[k], top[j]);
          base.push(bottom[k], bottom[j]);
        }
      }
      front.sort((a, b) => b[0] - a[0]);
      base.sort((a, b) => a[0] - b[0]);
      poly([...front, ...base], edge);
      c.beginPath();
      for (const pt of base) c.lineTo(...pt);
      c.lineWidth = 2.1;
      c.strokeStyle = split ? '#173747' : '#4b0d04';
      c.stroke();
      poly(
        top,
        split
          ? lin(left, -y - 70, right, -y + 40, '#aff3ff', '#79a2ca', '#33637e', '#d1f9ff')
          : lin(left, -y - 60, right, -y + 20, '#ffac65', '#ff6325', '#f43303', '#ff9740'),
      );
      if (i < n - 1) {
        c.fillStyle = split ? '#00274944' : 'rgba(82,5,0,' + (0.79 - 0.22 * f) + ')';
        c.fill();
      }
      c.lineWidth = 1.4;
      c.strokeStyle = split ? '#fff9' : 'rgba(255,210,132,' + (0.43 + 0.46 * f) + ')';
      c.stroke();
    }
    c.restore();
  }
  function landscape(offset, depth = 1) {
    fill(lin(0, 0, 0, H, '#525ae1', '#fd91ac', '#ffbb78'));
    disk(X + 155 * S - offset * 0.06, 211, 92, '#fff3af');
    for (let n = 0; n < 5; n++) {
      const d = offset * (0.15 + depth * n * 0.26),
        pts = [[-5, H + 4]];
      for (let x = -5; x <= W + 8; x += 4) {
        const a = x + d + 120 * n;
        pts.push([x, 294 + 58 * n + sin(a / 130) * 59 + cos(a / 67) * 27 + sin(a / 26) * 8 + sin(a / 6) * 2]);
      }
      pts.push([W + 10, H + 4]);
      poly(pts, ['#bc719c', '#7e548e', '#493980', '#28225d', '#161736'][n]);
    }
  }
  function poster(blue = false) {
    fill(blue ? '#1238e8' : '#f8cb3f');
    c.save();
    c.translate(X, Y);
    c.rotate(blue ? -0.3 : 0.25);
    for (let i = 0; i < 16; i++) {
      c.rotate(pi / 8);
      disk(0, 133, 36, blue ? '#b1efff' : '#ff522b', 139);
    }
    disk(0, 0, 100, blue ? '#ff6229' : black);
    c.restore();
  }
  function dial(r, record = false) {
    c.save();
    c.translate(X, Y);
    c.rotate(t * tau * 0.5);
    const g = gradient(
      c.createConicGradient(0, 0, 0),
      record
        ? ['#121016', '#34313a', '#131018', '#313239', '#121016']
        : ['#606468', '#fff', '#868582', '#e2ded7', '#43474c', '#ebedf3', '#7b7d7f', '#eff1f2', '#606468'],
    );
    disk(0, 0, r, g);
    for (let i = 1; i < 66; i++) {
      c.beginPath();
      c.arc(0, 0, (r * i) / 66, 0, tau);
      c.lineWidth = 1;
      c.strokeStyle = record ? '#0008' : '#0002';
      c.stroke();
    }
    if (record) {
      disk(0, 0, r * 0.33, '#ec4d27');
      disk(0, 0, r * 0.043, paper);
    } else {
      for (let j = 0; j < 60; j++) {
        c.rotate(tau / 60);
        rect(-1.8, -r * 0.95, 3.6, r * (j % 5 ? 0.065 : 0.13), black);
      }
      disk(0, 0, r * 0.42, g);
      disk(0, -r * 0.59, r * 0.037, '#fc521f');
    }
    c.restore();
  }
  function strokes(tone) {
    c.strokeStyle = tone;
    c.lineWidth = 1.7;
    c.setLineDash([4, 9]);
    c.beginPath();
    c.moveTo(W * 0.14, Y);
    c.lineTo(W * 0.86, Y);
    c.stroke();
    c.setLineDash([]);
  }
  c.save();
  switch (id) {
    case 'stagger':
    case 'exploded-view':
      plates(id === 'exploded-view');
      break;
    case 'kinetic-typography': {
      fill('#e0fa4b');
      const step = ease(t, 0.18, 0.39) + ease(t, 0.5, 0.71) + ease(t, 0.88, 1);
      const gap = 295 + 135 * u;
      c.save();
      c.beginPath();
      c.rect(0, 148, W, 304);
      c.clip();
      ['MAKE', 'IT', 'MOVE', 'MAKE'].forEach((s, i) =>
        type(s, X, Y + (i - step) * gap, 345, black, 960, W * 0.8),
      );
      c.restore();
      break;
    }
    case 'revolution':
    case 'speed-ramp': {
      const fast = id === 'speed-ramp';
      const a = tau * (fast ? t * (1 - u * 0.96) + ease(t, 0.31, 0.69) * u * 0.96 : t);
      const incline = fast ? 0.42 : 0.1 + 0.54 * u;
      fill(radial(X, Y, 660, fast ? '#751d28' : '#4834aa', fast ? '#320a24' : '#171346', '#0c0c21'));
      c.translate(X, Y);
      c.scale(S, S);
      c.rotate(-0.3);
      for (let n = 0; n < 4; n++) {
        c.beginPath();
        c.ellipse(0, 0, 318 - n * 8, (318 - n * 8) * incline, 0, 0, tau);
        c.lineWidth = n === 0 ? 1.5 : 0.6;
        c.strokeStyle = '#fff6';
        c.stroke();
      }
      const z = sin(a + 1.95),
        satellite = () => ball(318 * cos(a + 1.95), 318 * incline * z, 55 + 14 * z, fast ? chrome : pearl);
      if (z < 0) satellite();
      ball(0, 0, 164, fast ? pearl : chrome);
      if (z >= 0) satellite();
      break;
    }
    case 'motion-trail': {
      fill('#101715');
      const n = 140;
      for (let i = n; i >= 0; i--) {
        const k = 1 - i / n,
          a = (t - (i / n) * (0.08 + 0.8 * u)) * tau;
        disk(
          X + W * 0.339 * sin(a),
          Y + 167 * sin(2 * a),
          4 + k * 38,
          'hsl(' + (135 - k * 63) + ' 96% ' + (9 + 57 * k) + '%)',
        );
      }
      break;
    }
    case 'whip-pan-transition':
    case 'foreground-wipe':
    case 'push-transition':
    case 'clipping-mask': {
      const back = t >= 0.86,
        progress = back ? 1 - ease(t, 0.86, 1) : ease(t, 0.3, 0.7);
      if (id === 'clipping-mask') {
        poster();
        c.beginPath();
        c.arc(X, Y, progress * Math.hypot(X, Y) * (1.06 + u * 0.52), 0, tau);
        c.clip();
        poster(true);
      } else if (id === 'foreground-wipe') {
        poster(progress > 0.5);
        const width = W * (1.04 + 0.65 * u),
          x = -width + progress * (W + width);
        rect(x, 0, width, H, lin(x, 0, x + width, 0, '#201b15', '#58524c', '#171414'));
        for (let i = 0; i < width; i += 28) rect(x + i, 0, 14, H, '#ffffff15');
      } else {
        let q = progress;
        if (id === 'push-transition') q = q ** (1 + 2 * u) / (q ** (1 + 2 * u) + (1 - q) ** (1 + 2 * u));
        else {
          q = back ? progress : ease(t, 0.42, 0.58);
          if (q > 0 && q < 1) c.filter = 'blur(' + (2 + 13 * u) * sin(pi * q) + 'px)';
        }
        c.save();
        c.translate(-q * W, 0);
        poster();
        c.translate(W - 1, 0);
        poster(true);
        c.restore();
        if (id === 'whip-pan-transition' && q > 0 && q < 1) {
          c.globalAlpha = sin(q * pi) * 0.86;
          for (let j = 0; j < 50; j++)
            rect((rand(j) - 0.45) * W, j * 12, W * (0.4 + u), 14, j % 3 ? '#0c2bd7' : '#f9b144');
        }
      }
      break;
    }
    case 'per-character-animation':
    case 'per-line-reveal': {
      const lines = id === 'per-line-reveal';
      fill(lines ? '#fccdd7' : '#2421c4');
      let labels = lines ? ['NEW', 'WAVE', 'RADIO'] : [...'WAVES'];
      labels.forEach((s, i) => {
        const size = lines ? 144 : Math.min(242, W / 4.1),
          y = lines ? Y + (i - 1) * 153 : Y;
        const delay = (i / (labels.length - 1)) * (0.1 + 0.43 * u);
        const q = phase(t, delay, delay + 0.285),
          v = 1 - pow(1 - q, 3) * cos(5 * q) - ease(t, 0.85, 0.99);
        c.save();
        c.beginPath();
        c.rect(0, y - size * 0.55, W, size * 1.1);
        c.clip();
        type(
          s,
          lines ? X : X + (i - 2) * size * 0.69,
          y + size * (1 - v),
          size,
          lines ? '#ba1544' : '#f4e6ff',
          900,
          lines ? W * 0.88 : size * 0.68,
        );
        c.restore();
      });
      break;
    }
    case 'particle-breakup':
    case 'pixel-scatter': {
      const grid = id === 'pixel-scatter';
      fill(grid ? '#fff1c7' : '#19131f');
      const n = grid ? 21 : 37,
        step = 380 / n;
      for (let i = 0; i < n * n; i++) {
        let a = (i % n) / (n - 1),
          b = Math.floor(i / n) / (n - 1),
          x = (a - 0.5) * 380,
          y = (b - 0.5) * 380;
        if (!grid && Math.hypot(x, y) > 190) continue;
        let wait = grid ? a * 0.32 : 0.22 * (1 - Math.hypot(x, y) / 190);
        const k = (ease(t, wait + 0.05, wait + 0.39) - ease(t, 0.56 + wait * 0.4, 0.97)) * (0.3 + 1.55 * u);
        const r = rand(i) * tau + k;
        x += cos(r) * k * rand(i + 72) * X * 0.7;
        y += sin(r) * k * rand(i + 212) * 280;
        if (grid)
          rect(
            X + x - step / 2,
            Y + y - step / 2,
            step + 1,
            step + 1,
            Math.hypot(a - 0.5, b - 0.5) < 0.38 ? '#ff4527' : '#3850ed',
          );
        else disk(X + x, Y + y, step * (0.68 - 0.2 * k), 'hsl(' + (16 + 80 * b + 26 * a) + ' 100% 65%)');
      }
      break;
    }
    case 'elastic': {
      fill('#d5c9fe');
      strokes('#7162aa');
      const f = phase(t, 0.08, 0.81);
      const x = W * (0.22 + 0.5 * (1 - pow(1 - f, 4) * cos(f * (8 + 20 * u))) * (1 - ease(t, 0.84, 1)));
      rect(W * 0.72, 112, 1, 376, '#655a97');
      shadow(x, 432, 156, 23, 0.4);
      ball(x, Y, 100 * S, chrome);
      break;
    }
    case 'odometer': {
      fill('#111113');
      const w = 175 * S;
      for (let i = 0; i < 3; i++) {
        let x = X + w * (i - 1);
        c.save();
        c.beginPath();
        c.roundRect(x - w * 0.47, Y - 132, w * 0.94, 264, 17);
        c.fillStyle = '#29292d';
        c.fill();
        c.clip();
        const stop = 1 + i * Math.round(1 + u * 5),
          offset = ease(t, 0.08, 0.62 + i * 0.08) * stop + ease(t, 0.89, 1);
        for (let j = 0; j < 17; j++)
          type(String(j === stop + 1 ? 0 : j % 10), x, Y + (j - offset) * 264, 204, '#ff6036', 650, w * 0.9);
        rect(x - w * 0.5, Y - 1, w, 3, '#0009');
        c.restore();
      }
      break;
    }
    case 'zoom-in':
    case 'pull-back':
    case 'graphic-match-cut': {
      let match = id === 'graphic-match-cut';
      fill(match ? (t < 0.5 ? '#ff6e3b' : '#c5cde0') : '#171719');
      let v = ease(t, 0.29, 0.61) - ease(t, 0.86, 1);
      dial(
        S * (match ? 132 + 155 * u : 213 + (id === 'zoom-in' ? v : 1 - v) * (260 + 510 * u)),
        match && t < 0.5,
      );
      break;
    }
    case 'light-sweep': {
      fill('#15181f');
      const x = (1.9 * t - 0.45) * W,
        w = (0.07 + 0.33 * u) * W;
      const col = lin(x - w, Y, x + w, Y, '#636570', '#9d99aa', '#fff', '#babed5', '#636570');
      type('LUSTRE', X, Y + 6, 265, '#353746', 900);
      type('LUSTRE', X, Y, 265, col, 900);
      break;
    }
    case 'card-stack': {
      fill('#e2ded6');
      c.translate(X, Y + 177 * S);
      c.scale(S, S);
      for (let i = 0; i < 5; i++) {
        c.save();
        c.rotate((i - 2) * (0.032 + (0.17 + u * 0.6) * sweep(t)));
        c.translate(0, -184);
        c.fillStyle = ['#242121', '#cdff72', '#feeffb', '#2853df', '#ff672b'][i];
        c.shadowColor = '#110b0944';
        c.shadowBlur = 24;
        c.shadowOffsetY = 10;
        c.beginPath();
        c.roundRect(-137, -190, 274, 380, 19);
        c.fill();
        c.shadowColor = 'transparent';
        type('0' + (i + 1), -54, -105, 117, i === 3 || i === 0 ? 'white' : black, 680, 138);
        for (let j = 0; j < 17; j++) rect(-104 + j * 12, 87, j % 3 ? 5 : 9, 60, black);
        c.restore();
      }
      break;
    }
    case 'write-on': {
      fill('#052d27');
      c.strokeStyle = '#cdff80';
      c.lineCap = c.lineJoin = 'round';
      c.lineWidth = 5 + u * 42;
      c.beginPath();
      for (let j = 0; j < 500 * (ease(t, 0.01, 0.81) - ease(t, 0.91, 1)); j++) {
        let a = j / 500;
        c.lineTo(
          W * (0.14 + 0.72 * a - 0.049 * sin(a * tau * 4)),
          Y + 146 * sin(a * tau * 4) * sin(a * pi) - 100 * (a - 0.5),
        );
      }
      c.stroke();
      break;
    }
    case 'motion-path': {
      fill('#c6e9ff');
      const route = (q) => [W * (0.12 + q * 0.76), Y + (u * 184 + 28) * cos(q * pi)];
      c.setLineDash([7, 8]);
      c.strokeStyle = '#3a82a4';
      c.lineWidth = 2;
      c.beginPath();
      for (let i = 0; i <= 100; i++) c.lineTo(...route(i / 100));
      c.stroke();
      const f = ease(t, 0.01, 0.93) - ease(t, 0.93, 1);
      c.translate(...route(f));
      c.rotate(Math.atan2(-(u * 184 + 28) * pi * sin(f * pi), W * 0.76));
      poly(
        [
          [-49, -48],
          [66, 0],
          [-49, 48],
          [-28, 0],
        ],
        '#1645ce',
      );
      break;
    }
    case 'dutch-angle':
    case 'parallax': {
      if (id === 'parallax') landscape((sweep(t) - 0.5) * 490, u * 1.8);
      else {
        c.translate(X, Y);
        c.rotate((0.1 + u * 0.58) * sweep(t));
        const z = 1 + (W / H) * 0.59;
        c.scale(z, z);
        c.translate(-X, -Y);
        landscape(0);
      }
      break;
    }
    case 'bounce': {
      fill('#f0b2c2');
      const impact = 0.34,
        rest = 0.12 + u * 0.34;
      let h = 1 - (t / impact) ** 2,
        time = t - impact,
        dt = impact * 2 * rest;
      if (time >= 0) {
        for (let i = 0; i < 15 && time > dt; i++) {
          time -= dt;
          dt *= rest;
        }
        h = Math.max(0, (time * (dt - time)) / impact ** 2) * (1 - ease(t, 0.74, 0.82));
      }
      h += ease(t, 0.83, 1);
      const squash = Math.min(0.22, (Math.max(0, 0.22 - abs(time) * 6) * dt) / 0.45);
      shadow(X, 519, 154 - h * 29, 24, 0.5 - h * 0.32);
      c.translate(X, 514 - h * 345);
      c.scale(1 / (1 - squash), 1 - squash);
      ball(0, -79, 79, pearl);
      break;
    }
    case 'grouped-motion': {
      fill('#1c1430');
      c.translate(X, Y);
      c.scale(S, S);
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 16; j++) {
          const a = i - 7.5,
            b = j - 7.5;
          ball(
            32 * a + 13 * b,
            19 * b - 7 * a + 61 * cos(tau * t - Math.hypot(a, b) * (0.2 + u * 1.3)),
            14,
            chrome,
          );
        }
      break;
    }
    case 'perspective-warp': {
      fill('#202026');
      const a = (0.24 + u * 1.1) * sweep(t),
        tilt = sin(a);
      const pt = (x, y) => {
        let f = 640 / (640 - x * tilt);
        return [X + x * cos(a) * f * S, Y + y * f * S];
      };
      const panel = (x, y, w, h, col) => poly([pt(x, y), pt(x + w, y), pt(x + w, y + h), pt(x, y + h)], col);
      panel(-246, -156, 492, 312, '#fe6230');
      for (let i = 0; i < 15; i++) panel(i * 29 - 215, -121, 5 + i, 242, black);
      break;
    }
    case 'polarity-switch': {
      function state(invert) {
        fill(invert ? '#121115' : '#e9ebdd');
        type('SHIFT', X, Y, 299, invert ? '#e9ebdd' : '#121115');
      }
      state(true);
      const m = (u - 0.5) * 500,
        x = -260 + (W + 520) * (ease(t, 0.09, 0.89) - ease(t, 0.9, 1));
      poly(
        [
          [0, 0],
          [x + m, 0],
          [x - m, H],
          [0, H],
        ],
        '#121115',
      );
      c.clip();
      state(false);
      break;
    }
    case 'text-knock-out': {
      fill('#161424');
      const x = -t * 400 * Math.round(1 + 4 * u),
        g = c.createLinearGradient(x, 0, x + 4800, 0);
      for (let j = 0; j <= 48; j++)
        g.addColorStop(j / 48, ['#f681ff', '#465eff', '#95fee1', '#ff9b41'][j % 4]);
      type('FLOW', X, Y, 311, g);
      break;
    }
    default:
      moreMotion({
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
      });
  }
  c.restore();
}
