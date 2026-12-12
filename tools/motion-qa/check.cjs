const { chromium } = require('playwright-core'),
  fs = require('fs'),
  assert = require('node:assert/strict');
const root = fs.existsSync('preview/index.html') ? 'preview' : 'hype/dist';
const out = process.env.MOTION_OUTPUT || 'work/motion-qa';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    let errors = [],
      hits = [];
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    p.on('pageerror', (e) => errors.push(e.message));
    await p.route(/^https?:/, async (r) => {
      const u = new URL(r.request().url());
      if (
        root === 'preview' &&
        u.origin === 'https://vercel.live' &&
        u.pathname === '/_next-live/feedback/feedback.js'
      ) {
        console.log('Vercel preview toolbar detected and excluded');
        return r.abort();
      }
      hits.push(u.hostname === 'demo.example' ? u.pathname : u.origin + u.pathname);
      if (
        u.hostname !== 'demo.example' ||
        !['/', '/fonts/dm.woff2', '/fonts/plex.woff2', '/icon.svg', '/motion-studies.zip'].includes(
          u.pathname,
        )
      )
        return r.abort();
      await r.fulfill({ path: root + (u.pathname === '/' ? '/index.html' : u.pathname) });
    });
    await p.goto('https://demo.example/', { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator('.entry').count(), 200);
    await p.locator('#fresh').click();
    assert.equal(await p.locator('.entry').count(), 100);
    await p.selectOption('#category', 'Materials');
    assert.equal(await p.locator('.entry').count(), 10);
    await p.selectOption('#category', 'Camera');
    assert.equal(await p.locator('.entry').count(), 0);
    await p.selectOption('#category', '');
    await p.locator('#fresh').click();
    const sample = await p.evaluate(() => {
      const grid = document.createElement('canvas');
      grid.width = 1250;
      grid.height = Math.ceil(studies.length / 5) * 176;
      const c = grid.getContext('2d');
      c.fillStyle = '#fff';
      c.fillRect(0, 0, grid.width, grid.height);
      const cv = document.createElement('canvas');
      cv.width = 245;
      cv.height = 145;
      let stat = [];
      for (const [i, v] of studies.entries()) {
        const x = (i % 5) * 250,
          y = Math.floor(i / 5) * 176;
        const hashes = (q, range) =>
          range.map((t) => {
            draw(cv, v.id, t, q);
            return cv.toDataURL();
          });
        const times = [0.025, 0.17, 0.32, 0.44, 0.5, 0.56, 0.65, 0.8, 0.93, ...v.beats.map((b) => b[0])];
        const def = hashes(0.6, times),
          diff = hashes(1, times),
          low = hashes(0, times);
        if (!low.some((f, i) => def[i] !== f)) throw new Error('No comparison ' + v.id);
        const phases = new Set(def).size,
          controls = def.filter((h, i) => h !== diff[i]).length;
        const unique = new Set(def.slice(-3)).size;
        if (hashes(0.6, times).some((value, index) => value !== def[index]))
          throw new Error('Frame changes on seek ' + v.id);
        stat.push({ id: v.id, phases, controls, unique });
        draw(cv, v.id, v.beats[1][0], 0.6);
        c.drawImage(cv, x, y);
        c.font = '600 14px DM';
        c.fillStyle = 'black';
        c.fillText(v.title, x + 3, y + 164);
      }
      return { stat, src: grid.toDataURL('image/jpeg', 0.88) };
    });
    fs.writeFileSync(out + '/grid.jpg', Buffer.from(sample.src.split(',')[1], 'base64'));
    fs.writeFileSync(out + '/motion-checks.json', JSON.stringify(sample.stat));
    const weak = sample.stat.filter((x) => !x.controls || x.unique < 3 || x.phases < 3);
    console.log('Inspect', weak);
    assert.deepEqual(weak, []);
    const validations = [];
    for (const width of [320, 360, 390, 430, 680, 700, 768, 920, 930, 1024, 1280, 1440]) {
      await p.setViewportSize({ width, height: width <= 680 ? 844 : 900 });
      const fails = await p.evaluate(() => {
        const result = [];
        for (const s of studies) {
          choose(s, false);
          const click = (sel) => document.querySelector(sel).click();
          const video = document.getElementById('stage').getBoundingClientRect();
          const overflow = () => document.documentElement.scrollWidth > innerWidth + 1;
          if (overflow() || video.width < 265 || !video.height) result.push(s.id + ' stage');
          if (document.getElementById('title').textContent !== s.title) result.push(s.id + ' title');
          click('#beats-tab');
          for (let i = 0; i < 3; i++) {
            click('#beats button:nth-child(' + (i + 1) + ')');
            if (Math.abs(t - s.beats[i][0]) > 0.001 || playing || overflow()) result.push(s.id + ' cue ' + i);
          }
          click('#prompt-tab');
          if (!document.querySelector('#prompt').value.startsWith(s.prompt) || overflow())
            result.push(s.id + ' brief');
          click('#source-tab');
          if (!document.querySelector('#examples a') || overflow()) result.push(s.id + ' source');
          click('#tune-tab');
        }
        return result;
      });
      if (fails.length) console.log('width', width, fails.length, fails.slice(0, 4));
      validations.push(...fails);
    }
    console.log('Size checks', validations.length, 'failures', 'external loading', hits);
    console.log('Errors', errors.slice(0, 5));
    assert.deepEqual(errors, []);
    assert.deepEqual(validations, []);
    assert.deepEqual(
      hits.filter((s) => !s.startsWith('/fonts') && s !== '/icon.svg'),
      ['/'],
    );
    await p.goto('file://' + process.cwd() + '/' + root + '/playground.html#stagger?level=34&seconds=5.8');
    assert.equal(await p.locator('#intensity').inputValue(), '34');
    assert.equal(await p.locator('#seconds').inputValue(), '5.8');
    await p.locator('#next').click();
    await p.locator('#previous').click();
    assert.equal(await p.locator('#intensity').inputValue(), '34');
    await p.locator('#open-skill').click();
    const save = p.waitForEvent('download');
    await p.locator('#zip').click();
    const f = await save;
    assert.equal(await f.failure(), null);
    assert.deepEqual(fs.readFileSync(await f.path()), fs.readFileSync(root + '/motion-studies.zip'));
    console.log('Passed offline settings, navigation, download and 200 animations × 12 widths × 3 beats.');
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
