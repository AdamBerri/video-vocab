import { readFile, access } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
const root = new URL('./dist/', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const { terms, pairs } = JSON.parse(await read('library.json'));
const sitemap = await read('sitemap.xml');
const routes = new Set();
for (const [type, rows] of [
  ['terms', terms],
  ['comparisons', pairs],
]) {
  for (const item of rows) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    const path = type + '/' + item.id + '/';
    assert(!routes.has(path));
    routes.add(path);
    assert(sitemap.includes('/' + path + '</loc>'), path);
    const page = await read(path + 'index.html');
    assert(page.includes('/' + path + '">') && !page.includes('__SITE_URL__'), path);
    if (type === 'terms') {
      for (const ref of [item.source, ...item.reading.map((x) => x.url)])
        assert.equal(new URL(ref).protocol, 'https:', path);
      assert(item.prompt && item.definition && item.scene, path);
    } else {
      assert.equal(item.options.length, 2, path);
      for (const file of [item.preview, item.poster, item.listen].filter(Boolean))
        await access(new URL(file.slice(1), root));
      for (const option of item.options)
        assert(option.name && option.prompt && (item.preview || option.scene), path);
    }
  }
}
for (const file of ['studio/bottle.webp', 'studio/fern.webp', 'share.png', 'style.css', 'app.js'])
  await access(new URL(file, root));
const studio = JSON.parse(
  await readFile(new URL('../skills/video-vocab/references/studio-vocabulary.json', import.meta.url)),
);
for (const row of studio.terms) {
  assert(row.jev.pass);
  for (const [metric, floor] of Object.entries(studio.promptRubric.thresholds))
    assert(row.jev.scores[metric] >= floor, row.name);
}
console.log(
  'Checked ' +
    routes.size +
    ' deep links, local media, source URL formats and studio prompt thresholds.',
);

// The web index, inline cards and downloadable skill must agree with the same catalog.
const { makeFinder } = await import('./finder.mjs');
const { notes } = JSON.parse(await read('library.json'));
const find = makeFinder(pairs, notes);
for (const pair of pairs) assert.equal(find(pair.example)[0]?.pair.id, pair.id, pair.example);
for (const example of notes) assert.equal(find(example.note)[0]?.pair.id, example.id, example.note);
assert.equal(find('make my video better').length, 0);
assert.equal(find('make the title pop')[0].pair.id, 'title-motion');
assert.equal(find('I want my background out of focus')[0].pair.id, 'focus-pull-or-hold');
const inline = JSON.parse(await read('inline.json'));
assert.equal(inline.length, 11);
for (const card of inline) {
  const row = pairs.find((p) => p.id === card.id);
  assert(row);
  assert.equal(card.terms.length, 2);
  await access(new URL('media/' + card.id + '.mp4', root));
  await access(new URL('media/' + card.id + '.jpg', root));
  if (card.listen) await access(new URL('media/' + card.id + '-audio.mp4', root));
}
for (const section of ['skill', 'guides']) {
  const html = await read(section + '/index.html');
  assert(!/__[_A-Z]+__/.test(html));
  assert(sitemap.includes('/' + section + '/</loc>'));
  for (const [, id] of html.matchAll(/href="\/terms\/([^/"]+)\//g))
    assert(routes.has('terms/' + id + '/'), id);
  if (section === 'guides') {
    assert.equal([...html.matchAll(/data-panel=/g)].length, 8);
    assert.equal([...html.matchAll(/<details/g)].length, 6);
  }
}
await access(new URL('video-vocab-skill.zip', root));
console.log(
  'Checked all editing notes, both resource pages, the skill download and all inline previews.',
);
