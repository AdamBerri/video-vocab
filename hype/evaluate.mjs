import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { makeFinder } from './search.mjs';
const load = async (name) => JSON.parse(await readFile(new URL(name + '.json', import.meta.url), 'utf8'));
const skill = (name) => load('../skills/hype-cuts/' + name);
const cases = await load('search-cases');
const launches = await skill('launches'),
  studio = await skill('effects'),
  cuts = [...launches, ...studio];
const tags = await skill('techniques'),
  concepts = await skill('search-terms');
assert.deepEqual(Object.keys(concepts).sort(), cuts.map((c) => c.id).sort());
const rank = makeFinder(cuts, tags, concepts);
const reports = [];
for (const [set, tests] of Object.entries(cases)) {
  for (const { query, accept } of tests) {
    assert(query.trim());
    for (const id of accept) assert(tags[id] || concepts[id], 'Unknown label ' + id);
    const hits = rank(query).map((i) => cuts[i]);
    const place = 1 + hits.findIndex((c) => [c.id, ...(c.tags || [])].some((id) => accept.includes(id)));
    reports.push({
      set,
      query,
      accept,
      rank: place,
      hits: hits.length,
      top: hits.slice(0, 3).map((c) => c.id),
      pass: accept.length ? place >= 1 && place <= 3 : hits.length === 0,
    });
  }
}
const missed = reports.filter((r) => !r.pass);
if (process.argv.includes('--json')) console.log(JSON.stringify(reports, null, 2));
else {
  for (const [set, tests] of Object.entries(cases)) {
    const rows = reports.filter((r) => r.set === set);
    console.log(
      set,
      rows.filter((r) => r.pass).length,
      '/',
      tests.length,
      'passed,',
      rows.filter((r) => r.rank === 1).length,
      'first picks,',
      rows.filter((r) => !r.accept.length).length,
      'empty-result controls',
    );
  }
  for (const r of missed) console.log('Review', r.query, r.top);
}
if (process.argv.includes('--check')) {
  assert.equal(missed.length, 0, 'Search regressions detected. Run node hype/evaluate.mjs for details.');
  assert.equal(rank('').length, launches.length);
  assert.equal(rank('', { tab: 'studio' }).length, studio.length);
  for (const [id, t] of Object.entries(tags)) {
    assert.deepEqual(
      rank('', { filter: id }).map((i) => cuts[i].id),
      launches.filter((c) => c.tags.includes(id)).map((c) => c.id),
    );
  }
  for (const c of launches) {
    assert(
      rank(c.title)
        .slice(0, 3)
        .some((i) => cuts[i].id === c.id),
      c.title,
    );
  }
  const kept = launches[0];
  const saved = new Set([kept.id]);
  assert.deepEqual(rank(kept.company, { saved, tab: 'saved' }), [0]);
  assert.equal(rank('speed ramp', { tab: 'saved', saved }).length, 0);
  assert.equal(rank('speed ramp', { filter: kept.tags[0] }).length, 0);
}
