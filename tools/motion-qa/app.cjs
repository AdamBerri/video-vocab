const { chromium } = require('playwright-core');
const { readFileSync } = require('fs'),
  path = require('path'),
  assert = require('assert/strict');
const dir = path.resolve(process.env.MOTION_OUTPUT || 'work/motion-qa');
const read = (filename) => readFileSync(path.join(dir, filename), 'utf8');
const recordings = JSON.parse(read('app-data.json'));
const app = read('app.html');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const [width, capability] of [
      [750, 'message'],
      [390, 'updateModelContext'],
      [326, 'manual'],
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 930 } });
      const errors = [],
        requests = [];
      page.on('pageerror', (e) => {
        errors.push(String(e));
        console.log(e.stack?.slice(0, 400));
      });
      page.on('console', (msg) => {
        if (msg.type() === 'error') console.log('Console', msg.text().slice(0, 230));
      });
      console.log('Host fixture', width, app.length);
      page.on('crash', () => console.error('Page crash'));
      await page.route(/^https?:/, (req) => {
        if (req.request().url() === 'https://motion.example/')
          return req.fulfill({ contentType: 'text/html', body: app });
        requests.push(req.request().url());
        return req.abort();
      });
      await page.setContent(
        '<style>body{margin:0}iframe{width:100%;height:930px;border:0}</style><iframe title="Study" sandbox="allow-scripts"></iframe>',
      );
      await page.evaluate(
        ({ capability, data }) => {
          const frame = document.querySelector('iframe');
          const send = (m) => frame.contentWindow.postMessage({ jsonrpc: '2.0', ...m }, '*');
          window.calls = [];
          window.emit = (result) => send({ method: 'ui/notifications/tool-result', params: result });
          window.addEventListener('message', (event) => {
            if (event.source !== frame.contentWindow || event.data.jsonrpc !== '2.0') return;
            const { id, method, params } = event.data;
            window.calls.push({ method, params });
            if (method === 'ui/initialize')
              send({
                id,
                result: {
                  protocolVersion: params.protocolVersion,
                  hostInfo: { name: 'isolated-screen-test', version: '1.0.0' },
                  hostCapabilities: capability === 'manual' ? {} : { [capability]: { text: {} } },
                  hostContext: { theme: 'light', displayMode: 'inline' },
                },
              });
            if (method === 'ui/notifications/initialized') window.emit(data);
            if (method === 'ui/message' || method === 'ui/update-model-context')
              send({ id, result: { isError: false } });
          });
          frame.src = 'https://motion.example/';
        },
        { capability, data: recordings.choice },
      );
      const wait = async () => {
        const frame = page.frames().at(-1);
        await frame.waitForSelector('#motion-picks button', { timeout: 5500 });
        return frame;
      };
      let f;
      try {
        f = await wait();
      } catch (e) {
        console.log(await page.evaluate(() => window.calls.map((c) => c.method)));
        console.log((await page.frames().at(-1).locator('body').innerText()).slice(0, 200));
        throw e;
      }
      const title = () => f.locator('#title').textContent();
      assert.equal(await title(), 'Dolly zoom');
      assert.equal(await f.locator('#intensity').inputValue(), '68');
      assert.equal(await f.locator('#beats button:nth-child(2)').getAttribute('aria-pressed'), 'true');
      await page.screenshot({ path: path.join(dir, 'app-' + width + '.jpg'), quality: 91 });
      await f.locator('#motion-picks button').nth(1).click();
      assert.equal(await title(), 'Rack focus');
      await f.locator('#tune-tab').click();
      await f.locator('#intensity').fill('86');
      await f.locator('#prompt-tab').click();
      await f.locator('#edit').click();
      await f.locator('#prompt').fill('Keep my product still.');
      assert.equal(
        await page.evaluate(
          () =>
            window.calls.filter((c) => ['ui/message', 'ui/update-model-context'].includes(c.method)).length,
        ),
        0,
      );
      await f.locator('#use-motion').click();
      await f.waitForFunction(() => document.querySelector('#choice-status').textContent.length > 0);
      const posted = await page.evaluate(() =>
        window.calls.filter((c) => ['ui/message', 'ui/update-model-context'].includes(c.method)),
      );
      if (capability === 'manual') assert.equal(posted.length, 0);
      else {
        assert.equal(posted.length, 1);
        const msg = JSON.stringify(posted[0]);
        assert(msg.includes('rack-focus?level=86') && msg.includes('Keep my product still.'), msg);
      }
      for (const choice of [recordings.single, recordings.preset, recordings.copied]) {
        await page.evaluate((choice) => window.emit(choice), choice);
        const goal = choice.structuredContent.selection;
        await f.waitForFunction(
          (id) => document.querySelector('#title').textContent === id,
          choice.structuredContent.items.find((s) => s.id === goal.id).title,
        );
        assert.equal(await f.locator('#seconds').inputValue(), String(goal.seconds));
        if (goal.at != null) {
          assert.equal(await f.locator('#time').textContent(), '1.75');
          assert(await f.locator('#next').isDisabled());
        }
        assert.equal(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
      }
      await f.locator('#previous').click();
      assert.equal(await f.locator('#intensity').inputValue(), '12');
      assert.deepEqual(errors, []);
      assert.deepEqual(requests, []);
      console.log('MCP App', width, capability, 'passed');
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
