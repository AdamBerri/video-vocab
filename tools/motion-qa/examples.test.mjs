import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { loadLibrary } from '../../skills/motion-studies/scripts/motion.mjs';

const root = new URL('../../', import.meta.url);
const bytes = (path) => readFileSync(new URL(path, root));
const text = (path) => bytes(path).toString('utf8');
const studies = JSON.parse(text('skills/motion-studies/studies.json'));
const index = text('examples/README.md');
const folder = 'examples/launch/';

test('the README opens with eight loops and the reel plays the same studies in order', () => {
  const lib = loadLibrary();
  const readme = text('README.md');
  const opening = readme.split('</p>', 1)[0];
  const cards = [...opening.matchAll(/<a href="(https:\/\/frametricks\.com\/#[^"]+)"[^>]*>(.*?)<\/a>/gs)];
  const reel = lib.selection(readme.match(/\]\((https:\/\/frametricks\.com\/#[^)]*&set=[^)]*)\)/)[1]);
  assert.equal(cards.length, 8);
  assert.deepEqual(cards.map(([, url]) => lib.selection(url).id), reel.ids);
  for (const [, url, picture] of cards) {
    const { id, tuning } = lib.selection(url);
    assert.deepEqual(tuning[id], reel.tuning[id], id);
    assert(readme.includes('](docs/studies/' + id + '.md)'), id);
    const still = picture.match(/<source media="\(prefers-reduced-motion: reduce\)" srcset="([^"]+)"/)[1];
    const loop = picture.match(/<img [^>]*src="([^"]+)"/)[1];
    const branded = id === 'pleated-halo';
    assert.equal(still, branded ? 'docs/art/poster.webp' : 'docs/art/posters/' + id + '.webp');
    assert.equal(loop, branded ? 'docs/art/hero.webp' : 'docs/art/loops/' + id + '.webp');
    assert.match(picture, /alt="[^"]+"/);
    assert(!bytes(still).includes('ANMF'), still);
    assert(bytes(loop).includes('ANMF'), loop);
  }
});

test('every study has one animated gallery card in its own family', () => {
  const galleries = readdirSync(new URL('examples/gallery/', root)).filter((p) => p.endsWith('.md'));
  const ids = [];
  for (const file of galleries) {
    assert(index.includes('](gallery/' + file + ')'), file);
    const page = text('examples/gallery/' + file);
    const loops = [...page.matchAll(/src="\.\.\/\.\.\/docs\/art\/loops\/([\w-]+)\.webp"/g)];
    const expected = studies.filter((study) => study.family.toLowerCase() + '.md' === file);
    assert(expected.length > 0, file);
    assert.deepEqual(loops.map((m) => m[1]).sort(), expected.map((s) => s.id).sort());
    for (const [, id] of loops) {
      assert(page.includes('posters/' + id + '.webp'), id);
      assert(page.includes('studies/' + id + '.md'), id);
      assert(page.includes('frametricks.com/#' + id + '"'), id);
      ids.push(id);
    }
  }
  assert.deepEqual(ids.sort(), studies.map((s) => s.id).sort());
});

test('the launch scenes use local drawings and have timed previews with still alternatives', () => {
  const { filmScenes, sceneMap } = runInNewContext(text(folder + 'scenes.js') + '\n;({filmScenes, sceneMap})');
  const html = text(folder + 'index.html');
  const code = text(folder + 'art.js').split('\n');
  const media = new Set();
  assert.equal(filmScenes.length, 8);
  for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!path.startsWith('https:')) assert(bytes(folder + path).length > 0, path);
  }
  for (const [id, family] of Object.entries(sceneMap)) {
    assert.equal(studies.find((s) => s.id === id)?.family.toLowerCase(), family);
    assert(html.includes('/scenes/' + family + '.js'), family);
  }
  for (const [, n] of (index + text(folder + 'README.md')).matchAll(/art\.js#L(\d+)/g)) {
    assert.match(code[Number(n) - 1], /function \w+\(/, 'Stale drawing link at line ' + n);
  }
  for (const { id, study, start, end, poster } of filmScenes) {
    assert(0 <= start && start <= poster && poster < end && end <= 1664, id);
    if (study) assert(studies.some((s) => s.id === study), id);
    for (const suffix of ['.webp', '-still.webp']) {
      const name = id + suffix;
      media.add(name);
      const file = bytes(folder + 'previews/' + name);
      assert(index.includes('launch/previews/' + name), id);
      assert.equal(file.toString('ascii', 0, 4), 'RIFF');
      assert.equal(file.toString('ascii', 8, 12), 'WEBP');
      assert.equal(file.readUInt32LE(4) + 8, file.length);
      let frames = 0, duration = 0;
      for (let p = 12; p < file.length; ) {
        const n = file.readUInt32LE(p + 4);
        assert(p + n + 8 <= file.length, name);
        if (file.toString('ascii', p, p + 4) === 'ANMF') {
          duration += file.readUIntLE(p + 20, 3);
          frames++;
        }
        p += 8 + n + (n % 2);
      }
      const loop = suffix === '.webp';
      assert.equal(frames, loop ? (end - start) / 4 : 0);
      assert.equal(duration, loop ? Math.round((end - start) * 1000 / 60) : 0);
    }
  }
  assert.deepEqual(readdirSync(new URL(folder + 'previews/', root)).sort(), [...media].sort());
});
