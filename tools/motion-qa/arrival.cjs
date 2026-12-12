const { chromium } = require('playwright-core');
const fs = require('node:fs'),
  path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(process.env.MOTION_ROOT || 'hype/dist'),
  out = path.resolve(process.env.MOTION_OUTPUT || 'work/motion-qa/opening');
const variants = ['final'];
for (const dir of ['record', 'capture', 'raw']) fs.mkdirSync(path.join(out, dir), { recursive: true });
async function take(b, mode, phone) {
  const view = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const id = (phone ? 'phone-' : 'desktop-') + mode;
  const ctx = await b.newContext({
    viewport: view,
    isMobile: phone,
    hasTouch: phone,
    deviceScaleFactor: 1,
    recordVideo: { dir: path.join(out, 'raw'), size: view },
  });
  const p = await ctx.newPage(),
    video = p.video(),
    errors = [];
  p.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  await p.route(/^https?:/, async (r) => {
    const u = new URL(r.request().url());
    if (
      u.origin !== 'https://test.example' ||
      !['/', '/fonts/dm.woff2', '/fonts/plex.woff2', '/icon.svg'].includes(u.pathname)
    )
      return r.abort();
    if (u.pathname === '/') return r.fulfill({ body: html, contentType: 'text/html' });
    return r.fulfill({ path: root + u.pathname });
  });
  await p.goto('https://test.example/', { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // A tiny contact print establishes motion separately from whether the model perceived it.
  const sample = async () =>
    p.evaluate(() => {
      const cv = document.createElement('canvas');
      cv.width = 12;
      cv.height = 8;
      const g = cv.getContext('2d', { willReadFrequently: true });
      return Array.from(document.querySelectorAll('canvas')).flatMap((el) => {
        const { width: w, height: h, x, y } = el.getBoundingClientRect();
        if (w < 48 || h < 27 || x < -0.1 || y < -0.1 || x + w > innerWidth + 1 || y + h > innerHeight + 1)
          return [];
        for (const dx of [0.1, 0.5, 0.9])
          for (const dy of [0.1, 0.5, 0.9]) {
            const top = document.elementFromPoint(x + w * dx, y + h * dy);
            if (top !== el && !el.parentElement.contains(top)) return [];
          }
        const id =
          el.dataset.study ||
          el.closest('[data-id]')?.dataset.id ||
          document.querySelector('.entry[aria-current="true"]')?.dataset.id ||
          el.getAttribute('aria-label');
        g.drawImage(el, 0, 0, 12, 8);
        const data = g.getImageData(0, 0, 12, 8).data;
        const hash = data.reduce((sum, n) => ((sum * 31) ^ n) >>> 0, 0);
        return [{ id, hash, width: Math.round(w), height: Math.round(h), stage: el.id === 'stage' }];
      });
    });
  await p.waitForTimeout(350);
  const initial = await sample();
  const fps = p.evaluate(
    () =>
      new Promise((done) => {
        const times = [];
        function frame(now) {
          times.push(now);
          if (now - times[0] < 4500) return requestAnimationFrame(frame);
          const dt = times
            .slice(1)
            .map((v, i) => v - times[i])
            .sort((a, b) => a - b);
          done({
            fps: +((dt.length / (now - times[0])) * 1000).toFixed(2),
            p95: Math.round(dt[Math.floor(dt.length * 0.95)]),
            max: Math.round(dt.at(-1)),
          });
        }
        requestAnimationFrame(frame);
      }),
  );
  await p.waitForTimeout(820);
  await p.screenshot({ path: out + '/capture/' + id + '.jpg', quality: 91 });
  const mid = await sample();
  await p.waitForTimeout(1230);
  const late = await sample();
  const timing = await fps;
  await p.waitForTimeout(750);
  const content = await p.evaluate(() => ({
    title: document.title,
    overflow: document.documentElement.scrollWidth - innerWidth,
    stars: [...document.querySelectorAll('a[href="https://github.com/AdamBerri/video-vocab"]')]
      .filter((a) => a.offsetWidth && a.offsetHeight)
      .map((a) => a.innerText),
  }));
  const moving = initial.filter((e) =>
    [mid, late].some((frame) => frame.some((n) => n.id === e.id && n.stage === e.stage && n.hash !== e.hash)),
  );
  const distinct = new Set(initial.map((e) => e.id)).size,
    animated = new Set(moving.map((e) => e.id)).size;
  const summary = {
    id,
    goal: 'Open the library and understand the range, the active player and ways to return without interacting.',
    viewport: view,
    initial,
    distinct,
    animated,
    moving: moving.map((e) => e.id),
    content,
    timing,
    errors,
  };
  fs.writeFileSync(out + '/record/' + id + '.json', JSON.stringify(summary, null, 2));
  console.log(id, initial.length, 'visible,', moving.length, 'moving', timing, content, errors);
  await ctx.close();
  execFileSync('ffmpeg', [
    '-loglevel',
    'error',
    '-y',
    '-i',
    await video.path(),
    '-an',
    '-vf',
    'fps=24',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-threads',
    '3',
    '-crf',
    '17',
    '-maxrate',
    '3500k',
    '-bufsize',
    '2500k',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    out + '/record/' + id + '.mp4',
  ]);
  if (errors.length || content.overflow > 1) process.exitCode = 1;
  if (distinct < (phone ? 7 : 9) || animated < 3 || !content.stars.includes('Star on GitHub'))
    process.exitCode = 1;
}
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mode of variants) for (const phone of [false, true]) await take(browser, mode, phone);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
