import { readFileSync } from 'node:fs';
import { loadLibrary } from '../../skills/motion-studies/scripts/motion.mjs';

const lib = loadLibrary(),
  active = new Set(lib.search().map((s) => s.id));
const requests = JSON.parse(
  readFileSync(
    new URL(
      process.argv.includes('--unseen')
        ? './unseen.json'
        : process.argv.includes('--probes')
          ? './probes.json'
          : './requests.json',
      import.meta.url,
    ),
    'utf8',
  ),
);
const rows = [];
for (const { query, accept, subset } of requests) {
  if (!accept.every((id) => active.has(id))) throw Error('Unknown ID in ' + query);
  const found = lib.search(query, { limit: 3 });
  const rank = found.findIndex((item) => accept.includes(item.id)) + 1;
  const accepted = accept.length > 0 ? rank > 0 : found.length === 0;
  rows.push({
    query,
    subset,
    accept,
    rank,
    accepted,
    results: found.map(({ id, title, description }) => ({ id, title, description })),
  });
}
const summarize = (set) => ({
  cases: set.length,
  positive: set.filter((r) => r.accept.length).length,
  top1: set.filter((r) => r.rank === 1).length,
  top3: set.filter((r) => r.rank > 0).length,
  empty: set.filter((r) => r.accepted && !r.accept.length).length,
  missed: set.filter((r) => !r.accepted).map((r) => r.query),
});
const report = {
  all: summarize(rows),
  ...(rows.some((r) => r.subset === 'development')
    ? {
        development: summarize(rows.filter((r) => r.subset === 'development')),
        challenge: summarize(rows.filter((r) => r.subset === 'challenge')),
      }
    : {}),
  rows,
};
if (process.argv.includes('--json')) console.log(JSON.stringify(report, null, 2));
else {
  console.log(report.all);
  for (const r of rows.filter((r) => !r.accepted))
    console.log(r.query, '→', r.results.map((s) => s.id).join(', '));
}
