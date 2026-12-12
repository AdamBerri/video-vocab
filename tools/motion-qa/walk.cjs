const { chromium } = require('playwright-core'),
  fs = require('fs'),
  { execFile } = require('child_process'),
  run = require('util').promisify(execFile);
const path = require('node:path');
const output = path.resolve(process.env.MOTION_OUTPUT || 'work/motion-qa');
for (const dir of ['record', 'capture', 'raw']) fs.mkdirSync(path.join(output, dir), { recursive: true });
const before = process.argv[2] === 'before',
  target = process.argv[3] || 'http://127.0.0.1:8324',
  journeys = {
    discovery:
      'Find an original animation on the home page, watch it in isolation and step through two more ideas.',
    search: 'Search for a whip motion, pick a result and use the library to explore other animations.',
    timing: 'Pause, seek to a different point, advance a frame and replay at half speed.',
    prompt: 'Open the animation prompt, personalize it, copy the draft and restore the original.',
    saved:
      'Bookmark an animation, visit another one, recover the saved item after reloading, then remove it.',
    empty: 'Recover from a search with no results and then find typography.',
    skill:
      'Open the skill instructions, copy the suggested request, download the skill and return to the demo.',
    tune: 'Change two animation controls, compare the customized version with the default, then reset.',
    breakdown: 'Inspect three key moments with explanatory notes, then resume the loop.',
    share: 'Share a customized animation, change views and open the copied address to restore it.',
    input: 'Browse with keyboard or swipes, watch in expanded view, then exit it.',
    reduced:
      'With reduced motion enabled, inspect a still, intentionally start the animation, pause and change examples.',
    collection:
      'Filter the animation library by category and explore within that category without losing your place.',
    shortcuts: 'Discover keyboard controls, return to the library and browse into a second example.',
    favorite: 'Open the empty saved collection, recover to exploration and save the first animation.',
    contrast:
      'Compare the copper ring with its shallowest folds before changing any settings, then switch back.',
    recent:
      'Browse only the new additions. Narrow them to a single category and open one of the new animations.',
    related:
      'Browse related approaches from a study. Play the short selection and inspect another study before returning.',
    install:
      'Choose the right agent, copy the installation command, then copy a request with the current animation.',
    goal: 'Choose a brand introduction by goal, compare two of its studies and return to the full collection.',
    handoff:
      'Tune the chart at 3 seconds, pause on the second beat, personalize its prompt and copy the exact selection for the agent.',
    resume:
      'Open a shortlist from an agent. Check the selected beat, compare a second example and restore the first one with its own settings.',
    brief:
      'Describe a room stretching around a stationary person in plain English, then inspect the matched animation.',
    paste:
      'Paste a player selection into search. Explore the selected set and then continue browsing the full library.',
    sharelist: 'Bookmark two animations and export them to your agent with their own timing settings.',
    export:
      'Export the selected motion as a looping GIF. Verify that playback still works after the download.',
    introduction:
      'Let a first visit reveal four examples, then focus on one. Reopen the player and verify that the introduction does not repeat.',
    lock: 'On first visit, keep Paper tear looping. Check that it stays selected for a full extra loop, then save it for later.',
    gallery:
      'Compare several previews immediately, select three by their artwork and expand the favorite to study one movement.',
    pin: 'Keep two interesting previews while the original keeps playing. Return to Saved after reloading, remove one and open the other.',
    reel: 'Start the highlights reel. Let the first three play, isolate the fluted glass, save it and inspect the middle beat.',
    previews:
      'Pause only the gallery motion while the main player continues. Check the preference on a return visit, resume the previews, then pause everything.',
    myreel:
      'Pick two previews without interrupting playback. Watch only the saved pair as a reel, pause the second example and return to the first.',
    boardlink:
      'Customize one animation, save a second and copy a link to both. Reopen the link with empty browser storage and check that both studies keep their own controls.',
    collectionshare:
      'Save two different animations, copy the pair for an agent and then step between the two saved studies.',
    more: 'See the next group of previews, explore the whole library and use search to study Soap film.',
    github:
      'Locate the public GitHub star link, save an individual animation locally and copy its reusable prompt. Leave the repository link available without navigating away.',
    reference: 'From a motion study, find the references, try a related example and return to the controls.',
  };
const groups = [
  'Timing',
  'Space',
  'Type',
  'Transitions',
  'Camera',
  'Effects',
  'Particles',
  'Forms',
  'Interface',
  'Light',
  'Materials',
  'Logos',
  'Generative',
  'Product',
  'Workflows',
  'Data',
  'Optics',
  'Mechanics',
  'Physics',
  'Cuts',
];
for (const group of groups)
  journeys['tour-' + group] =
    'Browse the entire ' +
    group +
    ' collection, view every example individually and see what distinguishes each technique.';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const selected = Object.keys(journeys)
  .slice(0, before ? 7 : undefined)
  .filter((n) =>
    process.argv[2] === 'tours'
      ? n.startsWith('tour-') && (!process.argv[4] || process.argv[4].split(',').includes(n))
      : !n.startsWith('tour-') && (!process.argv[4] || process.argv[4].split(',').includes(n)),
  );
const jobs = selected.flatMap((key) => [false, true].map((phone) => ({ key, phone })));
async function walk(browser, { key, phone }) {
  const id = (phone ? 'phone' : 'desktop') + '-' + key,
    viewport = phone ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  const ctx = await browser.newContext({
    viewport,
    isMobile: phone,
    hasTouch: phone,
    deviceScaleFactor: 1,
    reducedMotion: key === 'reduced' ? 'reduce' : 'no-preference',
    permissions: ['clipboard-read', 'clipboard-write'],
    recordVideo: { dir: path.join(output, 'raw'), size: viewport },
  });
  const p = await ctx.newPage(),
    video = p.video(),
    checks = {},
    errors = [],
    events = [];
  p.setDefaultTimeout(4800);
  p.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
  await p.addInitScript(() => {
    addEventListener(
      'pointerdown',
      (e) => {
        let mark = document.createElement('span');
        mark.style.cssText =
          'z-index:2147483647;pointer-events:none;position:fixed;left:' +
          (e.clientX - 17) +
          'px;top:' +
          (e.clientY - 17) +
          'px;width:34px;height:34px;border-radius:50%;background:#20da9470;border:2px solid #10d791;box-shadow:0 0 0 2px #fff9';
        (document.querySelector('dialog[open]') || document.body).append(mark);
        mark.animate(
          [
            { opacity: 1, transform: 'scale(.45)' },
            { opacity: 0, transform: 'scale(1.65)' },
          ],
          { duration: 650 },
        ).onfinish = () => mark.remove();
      },
      true,
    );
  });
  const el = (s) => p.locator(s).first(),
    visible = (s) => el(s).isVisible(),
    value = (s) => el(s).inputValue(),
    txt = (s) => el(s).innerText();
  const check = (name, q) => (checks[name] = !!q),
    shot = (tag) => p.screenshot({ path: output + '/capture/' + id + '-' + tag + '.jpg', quality: 87 });
  const click = async (s, t = 805) => {
    events.push(s);
    let b = el(s);
    await b.scrollIntoViewIfNeeded();
    if (phone) await b.tap();
    else await b.click();
    await sleep(t);
  };
  const browse = async () => {
      if (before) await click('#open-index');
      else if (!(await visible('#search'))) await click('#browse');
    },
    find = async (q) => {
      await el('#search').fill(q);
      await sleep(940);
    };
  const pos = () =>
    p.evaluate(() => document.querySelector('video')?.currentTime ?? +document.querySelector('#seek').value);
  const current = () => txt(before ? '#name' : '#title');
  const waitFilm = async () =>
    p.waitForFunction(() => document.querySelector('video')?.readyState >= 2, null, { timeout: 12000 });
  try {
    const preset =
      '/#dolly-zoom?level=70&seconds=3&set=dolly-zoom,rack-focus,parallax&tune=70x3,47x2.8,65x4.5&beat=2';
    await p.goto(
      target + (before && key !== 'discovery' ? '/cuts/whip-zoom/' : key === 'resume' ? preset : '/'),
      {
        waitUntil: 'domcontentloaded',
      },
    );
    if (before) await waitFilm();
    else await p.waitForSelector('#stage');
    await sleep(1350);
    if (key === 'discovery') {
      await shot('home');
      check(
        'original demo on arrival',
        before
          ? !(await visible('#credit strong')) || (await txt('#credit strong')) === 'Frame Tricks'
          : (await visible('#stage')) && !(await visible('video')),
      );
      if (before) {
        await browse();
        await click('#studio');
        await click('.entry');
        await waitFilm();
      }
      const first = await current(),
        a = await pos();
      await sleep(1000);
      check('moving', Math.abs((await pos()) - a) > 0.02);
      await click('#next', 1000);
      let second = await current();
      await shot('second');
      await click('#next', 950);
      check('distinct choices', new Set([first, second, await current()]).size === 3);
      await click('#previous');
      check('back', (await current()) === second);
    } else if (key === 'search' || key === 'empty') {
      await browse();
      if (key === 'empty') {
        await find('zzzznope');
        check('helpful empty', (await p.locator('.entry').count()) === 0 && !!(await txt('#entries')));
        await shot('empty');
      }
      await find(key === 'search' ? 'whip' : 'type');
      check('found', (await p.locator('.entry').count()) > 0);
      await shot('list');
      await click('.entry', 1100);
      check(
        'open result',
        (await visible(before ? 'video' : '#stage')) && /whip|type|typography/i.test(await current()),
      );
      if (key === 'search') {
        await browse();
        if (!before) await find('');
        await click('#entries .tile:nth-child(3) .entry', 900);
        check('open another', !!(await current()));
      }
    } else if (key === 'timing') {
      await click('#play');
      const a = await pos();
      await sleep(340);
      check('pause', Math.abs((await pos()) - a) < 0.01);
      let range = el(before ? '#scrub' : '#seek'),
        box = await range.boundingBox();
      await range.click({ position: { x: box.width * 0.65, y: box.height / 2 } });
      await sleep(650);
      const b = await pos();
      check('scrub', Math.abs(b - a) > 0.01);
      await click('#step-right');
      check('step', (await pos()) > b);
      await el('#rate').selectOption('.5');
      await click('#play', 1150);
      check('half-speed', (await value('#rate')) === '.5' && Math.abs((await pos()) - b) > 0.01);
    } else if (key === 'prompt') {
      if (!before) await click('#prompt-tab');
      let orig = await value('#prompt');
      await click('#edit');
      let draft = 'Hold on the final shape for one second.';
      await el('#prompt').fill(draft);
      await sleep(600);
      await click('#copy', 840);
      check('draft copied', (await p.evaluate(() => navigator.clipboard.readText())) === draft);
      await shot('draft');
      await click('#reset');
      check('reset', (await value('#prompt')) === orig && orig.length > 28);
    } else if (key === 'saved') {
      let initial = await current();
      if (!before) await el('#intensity').fill('72');
      await click('#save');
      check('saved', (await el('#save').getAttribute('aria-pressed')) === 'true');
      await click('#next');
      await p.reload({ waitUntil: 'domcontentloaded' });
      await sleep(850);
      if (before) await browse();
      await click('#saved');
      check('one saved', (await p.locator('.entry').count()) === 1);
      await shot('list');
      await click('.entry');
      check('restored', (await current()) === initial);
      if (!before) check('saved setting', (await value('#intensity')) === '72');
      await click('#save');
      check('removed', (await el('#save').getAttribute('aria-pressed')) === 'false');
    } else if (key === 'skill') {
      if (!before && phone) await click('#more');
      await click('#open-skill', 950);
      check('instructions', await visible('#agent-example'));
      await shot('skill');
      await click('#agent');
      check('copy', !!(await p.evaluate(() => navigator.clipboard.readText())));
      const download = p.waitForEvent('download', { timeout: 12000 });
      await click('#zip');
      const d = await download;
      check('download', !(await d.failure()) && d.suggestedFilename().endsWith('.zip'));
      await click('#skill .close');
      check('return', !(await visible('#skill')));
    } else {
      await extra({ key, p, el, check, click, shot, txt, current, value, visible, pos, phone, browse, find });
    }
    await sleep(600);
    check(
      'no horizontal overflow',
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    );
  } catch (e) {
    errors.push(String(e.message).slice(0, 170));
    await shot('error').catch(() => {});
  }
  checks['completed without error'] = errors.length === 0;
  await ctx.close();
  let meta = { id, goal: journeys[key], viewport, checks, errors, events };
  fs.writeFileSync(output + '/record/' + id + '.json', JSON.stringify(meta, null, 2));
  const file = await video.path();
  await run('ffmpeg', [
    '-loglevel',
    'error',
    '-y',
    '-i',
    file,
    '-an',
    '-vf',
    phone ? 'fps=24,scale=390:844' : 'fps=24,scale=1152:720',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-threads',
    '2',
    '-crf',
    '21',
    '-maxrate',
    '1050k',
    '-bufsize',
    '1750k',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    output + '/record/' + id + '.mp4',
  ]);
  console.log(
    id,
    Object.keys(checks).filter((k) => !checks[k]),
    errors.join(' ').slice(0, 120),
  );
}
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    await Promise.all(
      // Clipboard state belongs to the browser. Serialize task recordings so
      // one tab cannot replace a different tab's clipboard before its assertion.
      Array.from({ length: process.argv[2] === 'tours' ? 3 : 1 }, async () => {
        while (jobs.length) await walk(b, jobs.shift());
      }),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
async function extra({
  key,
  p,
  el,
  check,
  click,
  shot,
  txt,
  current,
  value,
  visible,
  pos,
  phone,
  browse,
  find,
}) {
  if (
    [
      'gallery',
      'pin',
      'reel',
      'previews',
      'collectionshare',
      'boardlink',
      'myreel',
      'introduction',
      'lock',
      'more',
      'github',
    ].includes(key)
  ) {
    const grid = phone ? '#strip' : '#entries';
    const art = (id) => grid + ' [data-id="' + id + '"]';
    const pin = (id) => grid + ' [data-pin="' + id + '"]';
    const selected = () => el('.entry[aria-current=true]').getAttribute('data-id');
    const was = await current();
    const preview = async (id) => el(art(id) + ' canvas').evaluate((cv) => cv.toDataURL());
    if (key === 'introduction' || key === 'lock') {
      check(
        'automatic sampler visible',
        (await visible('#reel-stop')) && (await txt('#reel-stop')).includes('1 / 4'),
      );
      const historySize = await p.evaluate(() => history.length);
      const waitFor = (title) =>
        p.waitForFunction((s) => document.querySelector('#title').innerText === s, title, { timeout: 11000 });
      await waitFor('Paper tear');
      await sleep(970);
      check('paper follows copper', (await selected()) === 'paper-rip');
      if (key === 'lock') {
        await click('#reel', 1500);
        check('locked', !(await visible('#reel-stop')));
        await sleep(3850);
        check('loops the chosen study', (await selected()) === 'paper-rip');
        await click('#save', 980);
        check('kept locked study', (await el('#save').getAttribute('aria-pressed')) === 'true');
      } else {
        await waitFor('Fluted glass');
        await sleep(1210);
        check('glass follows paper', (await selected()) === 'glass-ribs');
        await waitFor('Harmonic orb');
        await sleep(880);
        await shot('fourth');
        check('orb follows glass', (await selected()) === 'harmonic-orb');
        await p.waitForFunction(() => document.querySelector('#reel-stop').hidden, null, { timeout: 10500 });
        check('ends on fourth', (await selected()) === 'harmonic-orb');
        check(
          'no history pollution',
          (await p.evaluate(() => !location.hash && history.length)) === historySize,
        );
        await p.reload({ waitUntil: 'domcontentloaded' });
        await sleep(1170);
        check('no repeat', !(await visible('#reel-stop')) && (await selected()) === 'pleated-halo');
      }
    }
    if (key === 'gallery') {
      const a = await preview('paper-rip');
      await sleep(750);
      check('moving preview', a !== (await preview('paper-rip')));
      for (const id of ['paper-rip', 'harmonic-orb', 'pixel-scatter']) {
        await click(art(id), 1520);
        check('plays ' + id, (await selected()) === id && (await current()) !== was);
      }
      await shot('third');
      await click('#expand', 1100);
      check('isolated', await visible('#focus-name'));
      await click('#exit');
      check('choice kept', (await selected()) === 'pixel-scatter');
    }
    if (key === 'pin') {
      await click(pin('paper-rip'));
      check('unchanged player', (await current()) === was);
      check('saved locally', (await el(pin('paper-rip')).getAttribute('aria-pressed')) === 'true');
      await click(pin('harmonic-orb'), 1100);
      check('two saved', (await txt('#count')) === '2');
      await shot('saved');
      await p.reload({ waitUntil: 'domcontentloaded' });
      await sleep(1050);
      await click('#saved', 1250);
      check('restored after reload', (await p.locator('.entry').count()) === 2);
      await click('#entries [data-pin="paper-rip"]', 950);
      check('removed one', (await p.locator('.entry').count()) === 1);
      await click('#entries [data-id="harmonic-orb"]', 1450);
      check(
        'opened correct item',
        (await selected()) === 'harmonic-orb' && (await el('#save').getAttribute('aria-pressed')) === 'true',
      );
    }
    if (key === 'reel') {
      if (await visible('#reel-stop')) await click('#reel-stop', 650);
      await click('#reel', 850);
      check('reel on', await visible('#reel-stop'));
      const waitForStudy = (target) =>
        p.waitForFunction((name) => document.querySelector('#title').innerText === name, target, {
          timeout: 12000,
        });
      await waitForStudy('Paper tear');
      await sleep(1200);
      check('second', (await selected()) === 'paper-rip');
      await shot('second');
      await waitForStudy('Fluted glass');
      await sleep(820);
      await click('#reel-stop', 950);
      check('isolated third', !(await visible('#reel-stop')) && (await selected()) === 'glass-ribs');
      await click('#save', 800);
      await click('#beats-tab');
      await click('#beats button:nth-child(2)', 1120);
      check('inspected', (await visible('#cue-label')) && (await selected()) === 'glass-ribs');
      check('kept', (await el('#save').getAttribute('aria-pressed')) === 'true');
    }
    if (key === 'previews') {
      const control = phone ? '#mini-previews' : '#previews';
      const tile = () => preview('paper-rip');
      const a = await tile();
      await sleep(780);
      check('library previews active', a !== (await tile()));
      await click(control);
      const paused = await tile();
      await sleep(650);
      check('quiet', paused === (await tile()));
      const t = await pos();
      await sleep(620);
      check('stage independent', Math.abs(t - (await pos())) > 0.02);
      await p.reload({ waitUntil: 'domcontentloaded' });
      await sleep(1070);
      check('preference persisted', (await el(control).getAttribute('aria-pressed')) === 'false');
      await click(control, 1250);
      const resumed = await tile();
      await sleep(690);
      check('previews resumed', resumed !== (await tile()));
      await click('#play');
      const both = await preview('paper-rip'),
        time = await pos();
      await sleep(860);
      check('master pause stops both', both === (await preview('paper-rip')) && time === (await pos()));
    }
    if (key === 'collectionshare') {
      await click(pin('glass-ribs'));
      await click(art('pixel-scatter'), 1200);
      await click('#save');
      await click('#saved', 1160);
      await click('#copy-list', 1100);
      const copy = await p.evaluate(() => navigator.clipboard.readText());
      check('both in order', copy.includes('glass-ribs,pixel-scatter'));
      check('agent command', copy.includes('$motion-studies'));
      await click('#entries [data-id="glass-ribs"]', 1560);
      await click('#next', 1180);
      check('second favorite', (await selected()) === 'pixel-scatter');
    }
    if (key === 'myreel') {
      await click(pin('paper-rip'));
      await click(pin('glass-ribs'));
      await click('#saved', 1200);
      await shot('saved');
      await click('#play-saved');
      check('my reel', (await visible('#reel-stop')) && (await selected()) === 'paper-rip');
      await p.waitForFunction(() => document.querySelector('#title').innerText === 'Fluted glass', null, {
        timeout: 12500,
      });
      await sleep(1000);
      check('advanced inside saved', (await selected()) === 'glass-ribs');
      await click('#play');
      check(
        'paused here',
        !(await visible('#reel-stop')) && (await el('#play').getAttribute('aria-label')).startsWith('Play'),
      );
      await click('#previous');
      check(
        'still in saved',
        (await selected()) === 'paper-rip' && (await p.locator('.entry').count()) === 2,
      );
    }
    if (key === 'boardlink') {
      await click(art('glass-ribs'), 1300);
      await el('#intensity').fill('81');
      await sleep(760);
      await click('#save', 920);
      await click(pin('harmonic-orb'));
      await click('#saved', 1200);
      await click('#share-saved', 1030);
      const copied = await p.evaluate(() => navigator.clipboard.readText());
      check(
        'portable link with both',
        copied.startsWith(new URL(p.url()).origin + '/') &&
          copied.includes('glass-ribs,harmonic-orb') &&
          copied.includes('81x3.6,60x3.6'),
      );
      // Start with empty storage to simulate a visitor receiving just the URL.
      await p.evaluate(() => localStorage.clear());
      await p.goto('about:blank');
      await p.goto(copied, { waitUntil: 'domcontentloaded' });
      await sleep(1200);
      check(
        'two choices without saved data',
        (await txt('#count')) === '0' && (await p.locator('.entry').count()) === 2,
      );
      check(
        'recipient gets custom refraction',
        (await selected()) === 'glass-ribs' && (await value('#intensity')) === '81',
      );
      await click('#next', 1120);
      check(
        'recipient gets second animation',
        (await selected()) === 'harmonic-orb' && (await value('#intensity')) === '60',
      );
      await click('#previous', 1080);
      check(
        'custom value survives return',
        (await selected()) === 'glass-ribs' && (await value('#intensity')) === '81',
      );
      await shot('received');
    }
    if (key === 'more') {
      if (phone) {
        await click('#shuffle', 1350);
        check('different previews', (await p.locator('#strip [data-id="glass-ribs"]').count()) === 0);
        await click('#strip .pick', 1200);
        await click('#pick-all', 1100);
      } else {
        await el('#entries').hover();
        await p.mouse.wheel(0, 515);
        await sleep(1420);
        check('scrolled', await el('#entries').evaluate((el) => el.scrollTop > 0));
      }
      await shot('library');
      check('all 200', (await p.locator('.entry').count()) === 200);
      await find('soap film');
      await click('#entries [data-id="soap-film"]', 1560);
      check('chosen', (await selected()) === 'soap-film');
    }
    if (key === 'github') {
      const link = el('#github');
      const test = async () =>
        link.evaluate((a) => {
          const r = a.getBoundingClientRect();
          return (
            a.innerText.trim() === 'Star on GitHub' &&
            a.href === 'https://github.com/AdamBerri/video-vocab' &&
            a.relList.contains('noopener') &&
            a.target === '_blank' &&
            r.top >= 0 &&
            r.right <= innerWidth &&
            r.width > 0 &&
            r.height >= 32
          );
        });
      check('star link on arrival', await test());
      await click(art('paper-rip'), 1150);
      await click('#save', 990);
      check(
        'local save distinct',
        (await el('#save').getAttribute('aria-pressed')) === 'true' && (await test()),
      );
      await click('#prompt-tab', 960);
      await click('#copy', 940);
      check('reusable prompt', (await p.evaluate(() => navigator.clipboard.readText())).length > 80);
      if (!phone) await link.hover();
      await sleep(1250);
      await shot('return');
      check('star link visible while exploring', await test());
    }
    return;
  }
  if (key === 'tune' || key === 'share') {
    for (const [s, x] of [
      ['#intensity', 0.88],
      ['#seconds', 0.18],
    ]) {
      const r = await el(s).boundingBox();
      await el(s).click({ position: { x: r.width * x, y: r.height / 2 } });
      await sleep(800);
    }
    let level = await value('#intensity'),
      seconds = await value('#seconds');
    check('changed', level !== '60' && seconds !== '3.6');
    await shot('custom');
    if (key === 'tune') {
      await click('#compare', 1150);
      check('original', (await value('#intensity')) === '60' && (await visible('#badge')));
      await click('#compare', 1100);
      check('restore mine', (await value('#seconds')) === seconds);
      await click('#restore', 800);
      check('reset', (await value('#seconds')) === '3.6');
    } else {
      await click('#share');
      const link = await p.evaluate(() => navigator.clipboard.readText());
      check('copied', link.includes('level=' + level) && link.includes('seconds=' + seconds));
      if (link.startsWith(target)) {
        await click('#next');
        await p.goto(link);
        await p.reload({ waitUntil: 'domcontentloaded' });
        await sleep(1150);
        check(
          'new page state',
          (await value('#intensity')) === level && (await value('#seconds')) === seconds,
        );
      }
    }
  } else if (key === 'breakdown') {
    await click('#beats-tab');
    let arr = [];
    for (let i = 1; i <= 3; i++) {
      await click('#beats button:nth-child(' + i + ')', 850);
      arr.push(await pos());
      if (i === 2) await shot('inspect');
    }
    check('advancing cues', arr[0] < arr[1] && arr[1] < arr[2]);
    await click('#play', 750);
    check('resume', Math.abs(arr[2] - (await pos())) > 0.02);
  } else if (key === 'input') {
    const start = await current();
    if (phone) {
      const c = await p.context().newCDPSession(p),
        r = await el('#stage').boundingBox();
      for (let i = 0; i <= 8; i++) {
        await c.send('Input.dispatchTouchEvent', {
          type: i === 0 ? 'touchStart' : i === 8 ? 'touchEnd' : 'touchMove',
          touchPoints:
            i === 8
              ? []
              : [{ x: Math.round(r.x + r.width * (0.85 - 0.08 * i)), y: Math.round(r.y + r.height / 2) }],
        });
        await sleep(38);
      }
    } else await p.keyboard.press('ArrowRight');
    await sleep(800);
    check('browse', start !== (await current()));
    await click('#expand', 1150);
    check('focus', (await el('#expand').getAttribute('aria-pressed')) === 'true');
    await shot('focus');
    await click('#expand');
    check('exit', (await el('#expand').getAttribute('aria-pressed')) === 'false');
  } else if (key === 'reduced') {
    let t = await pos();
    await sleep(650);
    check('still', (await pos()) === t);
    await click('#play', 1050);
    check('manual play', Math.abs(t - (await pos())) > 0.01);
    await click('#play');
    await click('#next');
    t = await pos();
    await sleep(650);
    check('respects preference', t === (await pos()));
  } else if (key === 'collection') {
    await browse();
    await el('#category').selectOption('Camera');
    await sleep(690);
    check(
      'matching camera set',
      (await p.locator('.entry').count()) ===
        fs
          .readFileSync('hype/motion/studies.txt', 'utf8')
          .split('\n')
          .filter((v) => v.includes('|Camera|')).length,
    );
    await click('.entry', 900);
    const a = await current();
    await click('#next', 1120);
    check('next in family', a !== (await current()) && (await txt('#group')).toLowerCase() === 'camera');
    await click('#previous', 650);
    check('previous in family', a === (await current()));
  } else if (key === 'shortcuts') {
    if (phone) await click('#more');
    await click('#help');
    check('quick guide', await visible('#shortcuts'));
    await shot('help');
    if (phone) {
      await click('#shortcuts .close');
      await click('#next', 1200);
    } else {
      await p.keyboard.press('Escape');
      await p.keyboard.press('ArrowRight');
      await sleep(1200);
    }
    check('returned and advanced', (await current()) === 'Paper tear');
  } else if (key === 'favorite') {
    await click('#saved');
    check('empty', await visible('.empty'));
    await click('.empty button');
    check('recovered', (await p.locator('.entry').count()) === 200);
    await click('.entry');
    await click('#save');
    check('bookmark', (await txt('#count')) === '1');
  } else if (key === 'recent') {
    await browse();
    await click('#fresh');
    check('100 new', (await p.locator('.entry').count()) === 100);
    await el('#category').selectOption('Product');
    await sleep(710);
    check('ten new product shots', (await p.locator('.entry').count()) === 10);
    await shot('filter');
    await click('.entry', 1050);
    check('opens phone turn', (await current()) === 'Phone turn');
    await click('#next', 850);
    check('next is new', (await current()) === 'Key travel');
  } else if (key === 'contrast') {
    await click('#compare', 1700);
    check('shallowest folds', (await value('#intensity')) === '0' && (await visible('#badge')));
    await click('#compare', 1400);
    check('normal', (await value('#intensity')) === '60' && !(await visible('#badge')));
  } else if (key === 'related') {
    await click('#source-tab');
    check('three nearby options', (await p.locator('#near button').count()) === 3);
    await shot('options');
    await click('#near-open', 920);
    check('shortlist', (await p.locator('.entry').count()) === 4);
    const original = await current();
    await click('#next', 1080);
    check('different choice', original !== (await current()));
    await click('#previous');
    check('returned to origin', original === (await current()));
  } else if (key === 'install') {
    if (phone) await click('#more');
    await click('#open-skill', 930);
    await click('#hosts button:nth-child(2)');
    await click('#install-copy');
    check(
      'Claude install',
      (await p.evaluate(() => navigator.clipboard.readText())).includes('-a claude-code'),
    );
    await click('#hosts button:first-child');
    await click('#install-copy');
    check('Codex install', (await p.evaluate(() => navigator.clipboard.readText())).includes('-a codex'));
    await shot('install');
    await click('#agent');
    check(
      'precise example',
      (await p.evaluate(() => navigator.clipboard.readText())).includes('#pleated-halo?level=60&seconds=3.6'),
    );
    await click('#skill .close');
  } else if (key === 'goal') {
    await browse();
    await el('#goals').focus();
    await sleep(490);
    await el('#goals').selectOption('logo-entrance');
    await sleep(1050);
    check('first selection', (await txt('#group')).toLowerCase() === 'logos');
    check('five options', (await p.locator('.entry').count()) === 5);
    await shot('goal');
    await click('#next', 1400);
    check('second selection', (await current()) === 'Ink stamp');
    await browse();
    await click('#clear-set');
    check('all studies', (await p.locator('.entry').count()) === 200);
  } else if (key === 'handoff') {
    await browse();
    await el('#goals').selectOption('chart-proof');
    await sleep(920);
    await el('#seconds').focus();
    await el('#seconds').fill('3');
    await sleep(680);
    await el('#intensity').focus();
    await el('#intensity').fill('73');
    await sleep(720);
    await click('#beats-tab');
    await click('#beats button:nth-child(2)');
    await click('#prompt-tab');
    const prior = await value('#prompt');
    await click('#edit');
    await el('#prompt').fill(prior + ' Hold on revenue at the end.');
    await click('#edit');
    await click('#copy-intent');
    const message = await p.evaluate(() => navigator.clipboard.readText());
    check('prompt edit', message.includes('Hold on revenue'));
    check('timing', message.includes('seconds=3') && message.includes('beat=2'));
    check('id and level', message.includes('line-chase?level=73'));
    await shot('context');
  } else if (key === 'resume') {
    await sleep(325);
    check('cue restored', (await pos()) === 0.48 && (await visible('#cue-label')));
    await shot('restored');
    if (phone) {
      await click('#path-jump', 950);
      await click('#entries .tile:nth-child(2) .entry', 1260);
    } else await click('#next', 1300);
    check('second study', (await current()) === 'Rack focus' && (await value('#seconds')) === '2.8');
    await click('#tune-tab');
    await click('#previous', 1120);
    check('restored intensity', (await value('#intensity')) === '70');
  } else if (key === 'brief') {
    await browse();
    await el('#search').pressSequentially('keep the speaker still as the room stretches', { delay: 50 });
    await sleep(980);
    await shot('intent');
    await click('.entry', 1250);
    check('matched dolly zoom', (await current()) === 'Dolly zoom');
    await click('#beats-tab');
    await click('#beats button:nth-child(2)');
    check('inspected', await visible('#cue-label'));
  } else if (key === 'paste') {
    await browse();
    await el('#search').focus();
    const fragment = '#paper-rip?level=81&seconds=4&set=paper-rip,film-burn,film-advance&at=1.65';
    await el('#search').evaluate((e, value) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/plain', value);
      e.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
    }, fragment);
    await sleep(1100);
    check('specific time', (await txt('#time')) === '1.65');
    check('exact level', (await value('#intensity')) === '81');
    await click('#next', 1200);
    check('second study', (await current()) === 'Film burn');
    await browse();
    await click('#clear-set');
    check('unfiltered', (await p.locator('.entry').count()) === 200);
  } else if (key === 'sharelist') {
    await el('#intensity').focus();
    await el('#intensity').fill('41');
    await sleep(610);
    await click('#save');
    await click('#next');
    await el('#seconds').focus();
    await el('#seconds').fill('5.5');
    await sleep(640);
    await click('#save');
    await click('#saved');
    await click('#copy-list');
    const v = await p.evaluate(() => navigator.clipboard.readText());
    check('both saved', v.includes('pleated-halo,paper-rip'));
    check('independent settings', v.includes('41x3.6,60x5.5'));
    const fragment = v.match(/#[^ ]+/)?.[0];
    if (fragment) {
      await p.goto(target + '/' + fragment);
      await sleep(900);
      check('current duration retained', (await value('#seconds')) === '5.5');
      await click('#previous');
      check('first level retained', (await value('#intensity')) === '41');
    }
    await shot('multiselect');
  } else if (key === 'export') {
    if (phone) await click('#more');
    const download = p.waitForEvent('download', { timeout: 30000 });
    await click('#make-gif');
    const d = await download;
    const gif = fs.readFileSync(await d.path());
    check(
      'export',
      d.suggestedFilename().endsWith('.gif') &&
        gif.subarray(0, 6).toString() === 'GIF89a' &&
        gif.length > 15000,
    );
    await shot('downloaded');
    const v = await pos();
    await sleep(950);
    check('resumed', Math.abs(v - (await pos())) > 0.025);
  } else if (key.startsWith('tour-')) {
    const family = key.split('-')[1];
    await browse();
    await el('#category').selectOption(family);
    await sleep(660);
    const entries = await p.locator('.entry').count(),
      names = new Set();
    await click('.entry', 200);
    for (let i = 0; i < entries; i++) {
      if (i) await click('#next', 220);
      const name = await current(),
        t = await pos();
      names.add(name);
      await sleep(1950);
      check(
        name,
        Math.abs(t - (await pos())) > 0.01 && (await txt('#group')).toLowerCase() === family.toLowerCase(),
      );
      await sleep(1640);
    }
    check('all studies', names.size === entries && entries === 10);
  } else if (key === 'reference') {
    await click('#source-tab');
    check('linked examples', (await p.locator('#examples a').count()) > 1);
    await shot('links');
    check('external separate', (await el('#examples a').getAttribute('target')) === '_blank');
    await click('#examples a:last-child', 900);
    check('back to controls', await visible('#intensity'));
  }
}
