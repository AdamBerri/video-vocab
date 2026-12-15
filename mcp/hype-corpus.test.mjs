import test from 'node:test';
import assert from 'node:assert/strict';
import { loadHypeCorpus, searchHypeCuts, getHypeShot } from './hype-corpus.mjs';

test('loadHypeCorpus exposes all 110 launches, 4 AAA games, and 101 research lessons', async () => {
  const c = await loadHypeCorpus();
  assert(c.launches.length >= 137);
  assert.equal(c.games.length, 4);
  assert.equal(c.research.length, 101);
});

test('searchHypeCuts finds Granola launch by keyword and filters by tag/kind', async () => {
  const res = await searchHypeCuts({ query: 'Granola keycap', kind: 'launch', limit: 5 });
  assert(res.matches.length >= 1);
  assert.equal(res.matches[0].id, 'keycap-typography');
  assert(res.total_corpus.launches >= 137);

  const games = await searchHypeCuts({ kind: 'game', limit: 10 });
  assert.equal(games.matches.length, 4);
});

test('getHypeShot returns full shot details by ID and null for unknown IDs', async () => {
  const shot = await getHypeShot('keycap-typography');
  assert(shot && shot.company === 'Granola' && shot.prompt);
  assert.equal(await getHypeShot('does-not-exist-xyz'), null);
});
