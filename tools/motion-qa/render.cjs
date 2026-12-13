// Render the first-party canvas studies directly into GitHub previews. Run on
// a fresh build. Each study is independent so a single preview can be rebuilt.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const root = path.resolve(process.env.MOTION_OUTPUT || 'docs/art');
const save = (name, data) => {
  const target = path.join(root, name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
};
const decode = (data) => Buffer.from(data.split(',')[1], 'base64');
function integer(n, bytes) {
  const b = Buffer.alloc(bytes);
  b.writeUIntLE(n, 0, bytes);
  return b;
}
function chunk(name, ...parts) {
  const payload = Buffer.concat(parts);
  return Buffer.concat([
    Buffer.from(name),
    integer(payload.length, 4),
    payload,
    Buffer.alloc(payload.length % 2),
  ]);
}
// The first frame fills the canvas. Later frames may redraw just the area
// to the right of a fixed title. WebP stores the x offset in two-pixel units.
// Container layout: https://developers.google.com/speed/webp/docs/riff_container
function webp(frames, width, height, { ms = 3600, inset = 0 } = {}) {
  assert(inset >= 0 && inset < width && inset % 2 === 0);
  const extent = (x) => Buffer.concat([integer(width - x - 1, 3), integer(height - 1, 3)]);
  const parts = [
    Buffer.from('WEBP'),
    chunk('VP8X', integer(2, 4), extent(0)),
    chunk('ANIM', Buffer.from([0, 0, 0, 255, 0, 0])),
  ];
  const index = (i) => Math.round((ms * i) / frames.length);
  const unique = [];
  for (const [i, url] of frames.entries()) {
    const data = decode(url);
    assert.equal(data.subarray(8, 12).toString(), 'WEBP');
    let payload;
    for (let at = 12; at + 8 <= data.length; ) {
      const tag = data.subarray(at, at + 4).toString();
      const size = data.readUInt32LE(at + 4);
      const end = at + 8 + size + (size % 2);
      if (tag === 'VP8 ' || tag === 'VP8L') payload = data.subarray(at, end);
      at = end;
    }
    assert(payload, 'Missing image payload');
    const duration = index(i + 1) - index(i);
    if (unique.length && unique.at(-1).payload.equals(payload)) unique.at(-1).duration += duration;
    else unique.push({ payload, duration });
  }
  assert(unique.length > 1);
  for (const [i, { payload, duration }] of unique.entries()) {
    const x = i === 0 ? 0 : inset;
    const origin = Buffer.concat([integer(x / 2, 3), integer(0, 3)]);
    parts.push(chunk('ANMF', origin, extent(x), integer(duration, 3), Buffer.of(2), payload));
  }
  return chunk('RIFF', ...parts);
}
// Pair the wordmark and the moving study in one tile. The stacked type
// stays legible even when GitHub narrows the tile to a phone screen.
async function readmeCover(page) {
  const layout = { width: 876, height: 336, inset: 400 };
  const frames = await page.evaluate(async ({ width, height, inset }) => {
    await document.fonts.load('850 116px DM');
    const banner = document.createElement('canvas');
    banner.width = width;
    banner.height = height;
    const moving = document.createElement('canvas');
    moving.width = width - inset;
    moving.height = height;
    const panel = moving.getContext('2d', { alpha: false });
    const art = document.createElement('canvas');
    art.width = 540;
    art.height = 382;
    const c = banner.getContext('2d', { alpha: false });
    const fade = panel.createLinearGradient(0, 0, 76, 0);
    fade.addColorStop(0, '#0c0b0d');
    fade.addColorStop(1, '#0c0b0d00');

    c.fillStyle = '#0c0b0d';
    c.fillRect(0, 0, banner.width, banner.height);
    c.save();
    c.translate(48, 39);
    c.scale(1.62, 1.62);
    c.fillStyle = '#ff5a26';
    c.fill(new Path2D('M2 2H36V9H2ZM2 9H11V32H2ZM11 14H24V21H11Z'));
    c.fillStyle = '#ffb188';
    c.fill(new Path2D('M31 14Q32 22 40 23Q32 24 31 32Q30 24 22 23Q30 22 31 14Z'));
    c.restore();
    c.fillStyle = '#fffaf5';
    c.font = '850 116px DM, sans-serif';
    c.letterSpacing = '-7px';
    c.fillText('Frame', 43, 191);
    c.fillText('Tricks', 49, 287);

    return Array.from({ length: 72 }, (_, index) => {
      draw(art, 'pleated-halo', (0.418 + index / 72) % 1, 0.69);
      panel.drawImage(art, -35, -23);
      panel.fillStyle = fade;
      panel.fillRect(0, 0, 76, height);
      if (index) return moving.toDataURL('image/webp', 0.81);
      c.drawImage(moving, inset, 0);
      return banner.toDataURL('image/webp', 0.92);
    });
  }, layout);
  save('hero.webp', webp(frames, layout.width, layout.height, { inset: layout.inset }));
  save('poster.webp', decode(frames[0]));
}

// The website share card keeps its wide composition. Only the first frame is needed.
async function socialCard(page) {
  const firstFrame = await page.evaluate(() => {
    const cv = document.createElement('canvas');
    cv.width = 1232;
    cv.height = 474;
    const art = document.createElement('canvas');
    art.width = 741;
    art.height = 474;
    const c = cv.getContext('2d', { alpha: false });
    const print = (str, x, y, size, color, weight = 580, family = 'DM', ls = 0) => {
      c.font = weight + ' ' + size + 'px ' + family + ', sans-serif';
      c.fillStyle = color;
      c.letterSpacing = ls + 'px';
      c.fillText(str, x, y);
      c.letterSpacing = '0px';
    };
    const phase = 0.418;
    c.fillStyle = '#0c0b0d';
    c.fillRect(0, 0, cv.width, cv.height);
    draw(art, 'pleated-halo', phase, 0.69);
    c.drawImage(art, 500, 0, 741, 474);
    const g = c.createLinearGradient(493, 0, 675, 0);
    g.addColorStop(0, '#0c0b0d');
    g.addColorStop(1, '#0c0b0d00');
    c.fillStyle = g;
    c.fillRect(490, 0, 186, 474);
    c.save();
    c.translate(60, 62);
    c.scale(1.41, 1.41);
    c.fillStyle = '#ff5a26';
    c.fill(new Path2D('M2 2H36V9H2ZM2 9H11V32H2ZM11 14H24V21H11Z'));
    c.fillStyle = '#ffb188';
    c.fill(new Path2D('M31 14Q32 22 40 23Q32 24 31 32Q30 24 22 23Q30 22 31 14Z'));
    c.restore();
    print('Frame Tricks', 55, 233, 86, '#fffaf5', 755, 'DM', -5.5);
    print('200 interactive motion studies', 62, 289, 33, '#d0c7c3', 475, 'DM', -1);
    print('001', 62, 373, 18, '#ff8358', 500, 'Plex');
    print('PLEATED HALO', 114, 373, 18, '#f4edeb', 500, 'Plex', 1);
    const left = 62,
      len = 470;
    for (let i = 0; i <= 94; i++) {
      const h = i % 10 === 0 ? 18 : i % 5 === 0 ? 11 : 6;
      c.fillStyle = i / 94 <= phase ? '#ff7040' : '#585051';
      c.fillRect(left + (len * i) / 94, 403 - h / 2, 1.6, h);
    }
    c.fillStyle = '#ff6b37';
    c.fillRect(left + len * phase - 1.5, 388, 3, 30);
    return cv.toDataURL('image/webp', 0.855);
  });
  const share = await page.evaluate(async (src) => {
    const poster = new Image();
    poster.src = src;
    await poster.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0c0b0d';
    ctx.fillRect(0, 0, 1200, 630);
    ctx.drawImage(poster, 0, 84, 1200, 462);
    return canvas.toDataURL('image/jpeg', 0.94);
  }, firstFrame);
  if (process.env.MOTION_OUTPUT) save('share.jpg', decode(share));
  else fs.writeFileSync('hype/share.jpg', decode(share));
}
async function render(page, id, width = 480, count = 54, quality = 0.77) {
  const height = (width * 9) / 16;
  const frames = await page.evaluate(
    ({ id, width, height, count, quality }) => {
      const cv = document.createElement('canvas');
      cv.width = width;
      cv.height = height;
      cv.getContext('2d', { alpha: false, willReadFrequently: true });
      return Array.from({ length: count }, (_, i) => {
        draw(cv, id, i / count, 0.6);
        return cv.toDataURL('image/webp', quality);
      });
    },
    { id, width, height, count, quality },
  );
  return webp(frames, width, height);
}
async function inspect(page, file) {
  const b64 = file.toString('base64');
  const result = await page.evaluate(async (encoded) => {
    const bytes = Uint8Array.from(atob(encoded), (v) => v.charCodeAt(0));
    const reader = new ImageDecoder({ type: 'image/webp', data: bytes, preferAnimation: true });
    await reader.tracks.ready;
    const { animated, frameCount } = reader.tracks.selectedTrack;
    const indices = [0, Math.floor(frameCount / 2), frameCount - 1];
    let end = 0;
    for (const frameIndex of indices) {
      const { image } = await reader.decode({ frameIndex });
      end = image.timestamp + image.duration;
      image.close();
    }
    reader.close();
    return { animated, frameCount, end };
  }, b64);
  assert(result.animated && result.frameCount > 1 && result.end === 3600000, JSON.stringify(result));
  return result.frameCount;
}
async function indexCards(page, groups) {
  for (const group of groups) {
    const data = await page.evaluate((family) => {
      const items = studies.filter((s) => s.family === family);
      const cv = document.createElement('canvas'),
        c = cv.getContext('2d', { alpha: false });
      const thumbCanvas = document.createElement('canvas');
      thumbCanvas.width = 300;
      thumbCanvas.height = 183;
      cv.width = 1540;
      cv.height = 420;
      c.fillStyle = '#111115';
      c.fillRect(0, 0, cv.width, cv.height);
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const f = Number(thumb(item).dataset.frame);
        draw(thumbCanvas, item.id, f, 0.6);
        const x = 4 + 307 * (i % 5),
          y = 4 + 207 * Math.floor(i / 5);
        c.drawImage(thumbCanvas, x, y);
        c.fillStyle = '#f6f4f1';
        c.font = '540 16px DM, sans-serif';
        c.fillText(item.title, x + 5, y + 201);
      }
      return cv.toDataURL('image/webp', 0.92);
    }, group);
    save('sheets/' + group.toLowerCase() + '.webp', decode(data));
  }
}
async function gifs(page, items) {
  for (const item of items) {
    const data = await page.evaluate(async (id) => {
      const blob = await renderMotionGIF(id, 60, 3.6);
      const reader = new FileReader();
      const result = new Promise((res, rej) => {
        reader.onload = () => res(reader.result);
        reader.onerror = rej;
      });
      reader.readAsDataURL(blob);
      return result;
    }, item.id);
    const b = decode(data);
    assert.equal(b.subarray(0, 6).toString(), 'GIF89a');
    assert.equal(b.at(-1), 59);
    save(item.family + '/' + item.id + '.gif', b);
    console.log('GIF', item.id, b.length);
  }
}
async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    page.on('pageerror', (e) => errors.push(e.message));
    await page.route(/^https?:/, (r) => {
      errors.push('Unexpected network request');
      return r.abort();
    });
    await page.goto('file://' + path.resolve('hype/dist/playground.html'));
    await page.evaluate(() => document.fonts.ready);
    const args = process.argv.slice(2);
    const items = await page.evaluate(() => studies.map(({ id, family }) => ({ id, family })));
    const chosen = items.filter((s) => !args.length || args.includes(s.id) || args.includes(s.family));
    if (process.env.MOTION_GIFS) {
      await gifs(page, chosen);
      return;
    }
    if (!args.length || args.includes('posters')) {
      for (const { id } of items) {
        const poster = await page.evaluate((id) => {
          const canvas = document.createElement('canvas');
          canvas.width = 480;
          canvas.height = 270;
          draw(canvas, id, Number(thumb(catalog.requireId(id)).dataset.frame), 0.6);
          return canvas.toDataURL('image/webp', 0.89);
        }, id);
        save('posters/' + id + '.webp', decode(poster));
      }
    }
    if (!args.length || args.includes('cover') || args.includes('readme')) {
      await readmeCover(page);
      const cover = fs.readFileSync(path.join(root, 'hero.webp'));
      console.log('README', await inspect(page, cover), 'frames', cover.length, 'bytes');
    }
    if (!args.length || args.includes('cover')) {
      await socialCard(page);
      await indexCards(page, [...new Set(items.map((s) => s.family))]);
    }
    let total = 0;
    for (const { id } of chosen) {
      let file = await render(page, id);
      if (file.length > 630000) file = await render(page, id, 416, 45, 0.735);
      if (file.length > 890000) file = await render(page, id, 352, 45, 0.69);
      const count = await inspect(page, file);
      save('loops/' + id + '.webp', file);
      total += file.length;
      console.log(id, count, file.length);
    }
    console.log('Verified ' + chosen.length + ' loops · ' + total + ' bytes');
  } finally {
    await browser.close();
    assert.deepEqual(errors, []);
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
