import {
  W,
  H,
  mint,
  cream,
  orange,
  ink,
  clamp,
  mix,
  phase,
  pulse,
  text,
  box,
  dot,
  ellipse,
  path,
  arrow,
  pill,
  gradient,
  backdrop,
  clip,
  shadow,
  bottle,
  panel,
  browser,
  figure,
  progress,
  compare,
} from './art.js';

export function defect(c, mode, t) {
  const k = phase(t, 0.06, 0.92),
    jog = Math.sin(t * 23),
    tick = Math.floor(t * 24);
  backdrop(c, '#3f3449', '#605b70');
  for (let i = 0; i < 2; i++) {
    const x = 120 + i * 240,
      bad = i === 0;
    const px = x + (['shadow', 'swim', 'ghost', 'halo'].includes(mode) ? 55 * (k - 0.5) : 0);
    c.save();
    c.beginPath();
    c.rect(i * 240, 46, 240, 192);
    c.clip();
    if (
      mode === 'background' ||
      mode === 'camera' ||
      mode === 'rolling' ||
      mode === 'warp' ||
      mode === 'continuity'
    ) {
      for (let j = -3; j < 10; j++) {
        const left = x - 120 + j * 38;
        const offset = bad
          ? mode === 'continuity'
            ? t > 0.5
              ? 11 + 7 * Math.sin(j)
              : 0
            : 10 * Math.sin(t * 11 + j * 0.7)
          : 0;
        if (mode === 'camera')
          path(
            c,
            [
              [left + offset, 46],
              [left + offset, 218],
            ],
            '#d4d6b49a',
            2,
          );
        else
          path(
            c,
            [
              [left, 46],
              [left + offset, 103],
              [left + (bad ? offset * 1.4 : 0), 166],
              [left, 218],
            ],
            '#d4d6b49a',
            2,
          );
      }
      if (mode === 'continuity') box(c, x + (bad && t > 0.5 ? 61 : -64), 71, 27, 30, 4, orange);
    }
    if (mode === 'ui') {
      browser(
        c,
        x - 107,
        63,
        214,
        149,
        bad ? (tick % 13 < 5 ? 0 : tick % 13 < 9 ? 1 : 2) : t > 0.67 ? 2 : 0,
      );
      if (bad && t < 0.65) {
        box(c, x + 26, 178, 56 + jog * 9, 19, 5, '#87628c');
        text(c, tick % 2 ? 'E✦ort' : 'Ex•r†', x + 53, 186, 11, cream, 'center');
      }
      c.restore();
      continue;
    }
    if (mode === 'foot') {
      const foot = x - 54 + (bad ? 38 * k : 0);
      path(
        c,
        [
          [x - 105, 214],
          [x + 101, 214],
        ],
        cream,
        2,
      );
      figure(c, x - 13 + 38 * k, 164, 1, Math.sin(t * 2.8), orange);
      dot(c, foot, 214, 7, bad ? orange : mint);
      path(
        c,
        [
          [foot, 214],
          [x - 12 + 38 * k, 179],
        ],
        bad ? '#c29288' : '#c6eaa4',
        5,
      );
      c.restore();
      continue;
    }
    if (mode === 'flicker' && bad) {
      c.fillStyle = tick % 5 < 2 ? '#d9dda831' : '#17231e65';
      c.fillRect(0, 46, 240, 192);
    }
    if (mode === 'swap') {
      bottle(c, x - 83 + 166 * k, 131, 0.73, {
        color: bad && t > 0.55 ? '#d39181' : '#d4e58e',
        label: bad && t > 0.55 ? 'OTHER' : 'FIELD',
      });
      box(c, x - 26, 67, 52, 143, 7, '#39423e', cream);
      c.restore();
      continue;
    }
    if (mode === 'pop' && (!bad || tick % 12 < 8))
      bottle(c, x - 51, 141, 0.45, { label: 'MINI', color: '#ebb08b' });
    shadow(c, mode === 'shadow' && bad ? x - 49 + 2 * Math.sin(t * 6) : px, 209, 0.7);
    if (mode === 'ghost' && bad) bottle(c, px - 21, 134, 0.76, { ghost: true });
    if (mode === 'halo' && bad) {
      c.shadowColor = cream;
      c.shadowBlur = 7;
    }
    if (mode === 'geometry' && bad) {
      c.translate(px, 134);
      c.scale(1 + 0.21 * Math.sin(t * 10), 1 + 0.1 * Math.cos(t * 6));
      c.translate(-px, -134);
    }
    if (mode === 'chatter' && bad) {
      c.translate(4 * Math.sin(tick * 2.72), 3 * Math.cos(tick * 2.21));
      c.shadowBlur = 3;
      c.shadowColor = cream;
    }
    if (mode === 'identity' && bad)
      bottle(c, px, 137, 0.79, {
        cap: tick % 13 < 6 ? '#282d51' : '#647849',
        label: tick % 13 < 7 ? 'FIELD' : 'MERE',
        color: tick % 13 < 6 ? '#bfd884' : '#efa78b',
      });
    else
      bottle(c, px, 134, 0.76, {
        label: mode === 'logo' || mode === 'letters' ? '' : 'FIELD',
        color: mode === 'flicker' && bad && tick % 5 < 2 ? '#819d69' : undefined,
      });
    c.shadowBlur = 0;
    if (mode === 'logo' || mode === 'letters') {
      const lx = px + (mode === 'logo' && bad ? 14 * Math.sin(t * 14) : 0);
      box(c, lx - 26, 145, 52, 33, 3, cream);
      if (mode === 'letters' && bad) {
        'FIELD'
          .split('')
          .forEach((s, j) =>
            text(
              c,
              s,
              lx - 18 + j * (8 + 1.3 * jog),
              160 + (j % 2 ? 1 : -1) * 5 * jog,
              13 + (j % 2 ? 3 : -1) * jog,
              ink,
              'left',
              900,
            ),
          );
      } else {
        text(c, 'FIELD', lx, 161, 13, ink, 'center', 900);
      }
    }
    if (mode === 'swim' || mode === 'shimmer') {
      c.save();
      clip(c, px - 31, 113, 62, 82, 12);
      for (let j = -3; j < 13; j++) {
        const gap = mode === 'shimmer' ? 6 : 10,
          yy = 119 + j * gap + (bad && mode === 'swim' ? (t * 64) % 33 : 0);
        path(
          c,
          [
            [px - 28, yy],
            [px + 26, yy + 4],
          ],
          bad && mode === 'shimmer' && (tick + j) % 5 < 2 ? '#f7ffc6' : '#567853ad',
          mode === 'shimmer' ? 1.5 : 2,
        );
      }
      c.restore();
    }
    c.restore();
  }
  compare(c, 'Defect', 'Corrected');
}

export function direction(c, mode, t) {
  const k = phase(t, 0.13, 0.8);
  backdrop(c, '#32434e', '#56736b');
  if (mode === 'locked' || mode === 'subject') {
    for (let i = 0; i < 7; i++)
      path(
        c,
        [
          [57 + i * 61, 45],
          [57 + i * 61, 206],
        ],
        '#e5f2ca45',
        1,
      );
    path(
      c,
      [
        [0, 209],
        [480, 209],
      ],
      '#e5f2ca62',
      2,
    );
    shadow(c, 234, 221);
    bottle(c, 234, 138, 0.96, {
      rotate: mode === 'locked' ? k * Math.PI * 2 : 0,
      open: mode === 'subject' ? k : 0,
    });
    pill(c, 'FIXED FRAME', 24, 19);
    return;
  }
  if (mode === 'plate') {
    box(c, 59, 47, 362, 180, 13, '#637f71');
    for (let i = 0; i < 6; i++)
      path(
        c,
        [
          [i * 65 + 70, 60],
          [i * 65 + 70, 201],
        ],
        '#e8eac653',
        2,
      );
    shadow(c, 249, 207, 0.74);
    bottle(c, 249, 145, 0.76, { label: k > 0.51 ? 'FIELD' : '' });
    pill(c, k > 0.51 ? 'PLATE + TRACKED ART' : 'BASE PLATE', 25, 19);
    return;
  }
  const pose = mode === 'last' ? k : mode === 'first' ? k * 0.75 : k * 0.5;
  box(c, 34, 58, 139, 153, 10, '#738878');
  bottle(c, 102, 134, 0.52, { open: mode === 'last' ? 0.8 : 0 });
  pill(c, mode === 'last' ? 'END FRAME' : mode === 'first' ? 'FIRST FRAME' : 'REFERENCE', 45, 67);
  arrow(c, 201, 133, 0, 20);
  box(c, 228, 42, 219, 181, 10, '#87a28b');
  shadow(c, 330, 202, 0.61);
  bottle(c, 330, 132, 0.72, { open: pose, color: '#daec98' });
  pill(c, 'MOTION', 239, 52);
}

const audioNames = {
  riser: 'Rising energy',
  whoosh: 'Movement',
  impact: 'Transient',
  stinger: 'Musical cue',
  logo: 'Brand motif',
  prelap: 'Sound starts early',
  click: 'Opening click',
  beat: 'Cut markers',
};
const audioCue = {
  riser: 0.7,
  whoosh: 0.45,
  impact: 0.48,
  stinger: 0.54,
  logo: 0.56,
  prelap: 0.36,
  click: 0.15,
  beat: 0.25,
};
function envelope(mode, x) {
  const p = audioCue[mode];
  if (mode === 'riser') return x < p ? (x / p) ** 1.55 : Math.exp(-29 * (x - p)) * 0.24;
  if (mode === 'whoosh') return Math.exp(-((x - p) ** 2) / 0.013);
  if (mode === 'beat')
    return [0.12, 0.32, 0.52, 0.72, 0.92].reduce((a, k) => Math.max(a, pulse(x, k, 0.07)), 0);
  if (mode === 'logo' || mode === 'stinger')
    return [p - 0.16, p, p + 0.14].reduce((a, k) => Math.max(a, pulse(x, k, 0.1)), 0);
  return x >= p ? Math.exp(-(mode === 'impact' ? 19 : 12) * (x - p)) * 0.9 : 0;
}
export function audio(c, mode, t) {
  backdrop(c, '#40394d', '#675873');
  const cue = audioCue[mode],
    over = t >= cue;
  if (mode === 'beat') {
    const i = [0.12, 0.32, 0.52, 0.72, 0.92].filter((beat) => beat < t).length % 3;
    box(c, 184, 50, 112, 83, 13, ['#efb392', mint, '#a6b3df'][i]);
    text(c, String(i + 1), 240, 92, 27, ink, 'center');
  } else if (mode === 'whoosh') {
    dot(c, 83 + 314 * phase(t, 0.23, 0.72), 95, 22, orange);
  } else if (mode === 'impact') {
    const y = 52 + 63 * phase(t, 0.11, 0.48);
    ellipse(c, 240, y, pulse(t, 0.48, 0.11) * 12 + 26, 26 - pulse(t, 0.48, 0.11) * 9, mint);
    path(
      c,
      [
        [81, 136],
        [399, 136],
      ],
      cream,
      1,
    );
  } else if (mode === 'prelap') {
    box(c, 168, 49, 144, 85, 10, t < 0.55 ? '#aeb9dd' : '#f4b190');
    text(c, t < 0.55 ? 'SHOT A' : 'SHOT B', 240, 90, 18, ink, 'center');
  } else {
    c.save();
    c.globalAlpha = mode === 'click' ? (t > 0.23 ? 1 : 0) : 0.5 + phase(t, cue, 0.85) * 0.5;
    if (mode === 'logo') text(c, 'FIELD', 240, 95, 47, mint, 'center', 900, 'Georgia');
    else bottle(c, 240, 85, 0.52, { open: mode === 'riser' ? 0.8 * phase(t, 0.64, 0.81) : 0 });
    c.restore();
  }
  const curve = Array.from({ length: 145 }, (_, i) => {
    const x = i / 144;
    return [38 + 404 * x, 182 + Math.sin(i * 1.7) * (2 + 40 * envelope(mode, x))];
  });
  path(c, curve, '#e9c2b5aa', 1.5);
  const played = curve.slice(0, 1 + Math.floor(144 * t));
  if (played.length > 1) path(c, played, mint, 2);
  if (mode === 'prelap')
    path(
      c,
      [
        [38 + 0.55 * 404, 143],
        [38 + 0.55 * 404, 225],
      ],
      orange,
      1.5,
    );
  pill(c, audioNames[mode].toUpperCase(), 23, 17, over ? mint : cream);
  progress(c, t, 231, ['PLAYHEAD']);
}

export const duration = 3600;
let audioContext;
export function playSound(mode) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return () => {};
  audioContext ||= new AudioContext();
  void audioContext.resume();
  const start = audioContext.currentTime + 0.012,
    nodes = [];
  function note(at, seconds, frequency, gain, endFrequency = frequency, type = 'sine') {
    const oscillator = audioContext.createOscillator(),
      volume = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start + at);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, endFrequency), start + at + seconds);
    volume.gain.setValueAtTime(0.0001, start + at);
    volume.gain.exponentialRampToValueAtTime(gain, start + at + Math.min(0.075, seconds * 0.22));
    volume.gain.exponentialRampToValueAtTime(0.0001, start + at + seconds);
    oscillator.connect(volume).connect(audioContext.destination);
    oscillator.start(start + at);
    oscillator.stop(start + at + seconds + 0.01);
    nodes.push(oscillator);
  }
  function noise(at, seconds, gain, hz, end = hz) {
    const length = Math.round(seconds * audioContext.sampleRate),
      buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) output[i] = Math.random() * 2 - 1;
    const source = audioContext.createBufferSource(),
      filter = audioContext.createBiquadFilter(),
      volume = audioContext.createGain();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(hz, start + at);
    filter.frequency.exponentialRampToValueAtTime(end, start + at + seconds);
    volume.gain.setValueAtTime(0.0001, start + at);
    volume.gain.linearRampToValueAtTime(gain, start + at + seconds * 0.32);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + at + seconds);
    source.buffer = buffer;
    source.connect(filter).connect(volume).connect(audioContext.destination);
    source.start(start + at);
    nodes.push(source);
  }
  const sec = duration / 1000;
  if (mode === 'verbal') {
    if ('speechSynthesis' in window) {
      const speech = new SpeechSynthesisUtterance('See the kit.');
      speech.rate = 0.9;
      window.speechSynthesis.speak(speech);
      return () => window.speechSynthesis.cancel();
    }
  } else if (mode === 'riser') noise(0.08, sec * 0.7, 0.19, 260, 6300);
  else if (mode === 'whoosh') noise(sec * 0.28, sec * 0.4, 0.22, 2800, 550);
  else if (mode === 'impact') note(sec * 0.48, 0.36, 155, 0.31, 42, 'triangle');
  else if (mode === 'click') {
    noise(sec * 0.15, 0.079, 0.35, 3300, 1400);
    note(sec * 0.15, 0.095, 410, 0.12, 110);
  } else if (mode === 'beat')
    [0.12, 0.32, 0.52, 0.72, 0.92].forEach((n) => note(sec * n, 0.14, 105, 0.23, 46, 'triangle'));
  else if (mode === 'prelap') noise(sec * 0.36, 1.3, 0.2, 800, 2100);
  else if (mode === 'logo' || mode === 'stinger') {
    (mode === 'logo' ? [392, 523.25, 659.25] : [293.66, 392, 493.88]).forEach((frequency, i) =>
      note(sec * (audioCue[mode] - 0.16 + i * 0.15), 0.47, frequency, 0.105, frequency, 'triangle'),
    );
  }
  return () =>
    nodes.forEach((node) => {
      try {
        node.stop();
      } catch {}
    });
}
