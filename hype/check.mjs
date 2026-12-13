import { readFile, readdir, stat } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const cuts = JSON.parse(await readFile('../skills/hype-cuts/effects.json', 'utf8'));
assert.equal(new Set(cuts.map((c) => c.id)).size, 12);
assert.equal(cuts.length, 12);
for (const c of cuts) {
  assert.match(c.id, /^[a-z0-9-]+$/);
  assert.equal(new URL(c.source).protocol, 'https:');
  assert(c.prompt && c.description && c.cue > 0 && c.cue < c.frames);
  const html = await readFile('dist/cuts/' + c.id + '/index.html', 'utf8');
  assert.equal(html.match(/<video\b/g)?.length, 1);
  assert(!html.includes('@@'));
  assert(html.includes(c.title) && html.includes(c.id));
  for (const ext of ['webp', 'mp4']) assert((await stat('dist/media/' + c.id + '.' + ext)).size > 1024);
}
execFileSync('python3', ['-m', 'zipfile', '-t', 'dist/hype-cuts.zip']);
console.log('Verified all 12 clip pages, cues, media and the skill archive.');

const launches = JSON.parse(await readFile('../skills/hype-cuts/launches.json', 'utf8'));
const index = await readFile('LAUNCHES.md', 'utf8');
const directions = await readFile('SHOT-PROMPTS.md', 'utf8');
const media = new Set();
assert.equal(new Set([...launches, ...cuts].map((c) => c.id)).size, launches.length + cuts.length);
assert.equal(new Set(launches.map((c) => c.source)).size, launches.length);
assert.equal(new Set(launches.map((c) => c.release)).size, launches.length);
for (const c of launches) {
  assert.match(c.id, /^[a-z0-9-]+$/);
  assert.match(c.source, /^https:\/\/x\.com\/\w+\/status\/\d+$/);
  assert.match(c.release, /^https:\/\/shipscenes\.com\/v\/[\w-]+$/);
  const url = new URL(c.video);
  assert.equal(url.origin + url.pathname, 'https://shipscenes.com/api/proxy');
  assert.equal(url.searchParams.get('tweet'), c.source);
  const film = new URL(url.searchParams.get('url'));
  assert.equal(film.origin, 'https://video.twimg.com');
  assert(film.pathname.endsWith('.mp4'));
  assert(!media.has(film.pathname));
  media.add(film.pathname);
  assert(0 <= c.start && c.start < c.inspect && c.inspect < c.end && c.end - c.start < 12);
  assert(c.company && c.product && c.prompt && c.description && c.notice);
  const html = await readFile('dist/cuts/' + c.id + '/index.html', 'utf8');
  assert.equal(html.match(/<video\b/g)?.length, 1);
  assert(!html.includes('@@') && html.includes(c.source) && html.includes(c.release));
  assert(index.includes('SHOT-PROMPTS.md#' + c.id));
  assert(directions.includes('<a id="' + c.id + '"></a>') && directions.includes(c.prompt));
  assert(index.includes(c.title) && index.includes(c.source) && index.includes(c.release));
}
execFileSync('python3', [
  '-c',
  `
import zipfile, pathlib
with zipfile.ZipFile('dist/hype-cuts.zip') as z:
 assert z.read('hype-cuts/launches.json') == pathlib.Path('../skills/hype-cuts/launches.json').read_bytes()
 assert z.read('hype-cuts/techniques.json') == pathlib.Path('../skills/hype-cuts/techniques.json').read_bytes()
 assert z.read('hype-cuts/research.json') == pathlib.Path('../skills/hype-cuts/research.json').read_bytes()
 assert sum(n.endswith('.mp4') for n in z.namelist()) == 12
`,
]);
console.log(
  'Verified',
  launches.length,
  'distinct launch films, time ranges, source links and packaged references.',
);

const tags = JSON.parse(await readFile('../skills/hype-cuts/techniques.json', 'utf8'));
const review = JSON.parse(await readFile('tag-review.json', 'utf8'));
const used = new Set();
for (const c of launches) {
  assert(c.tags.length >= 2 && new Set(c.tags).size === c.tags.length);
  if (c.productUrl) assert.equal(new URL(c.productUrl).protocol, 'https:');
  assert.deepEqual(Object.keys(review.scores[c.id]).sort(), [...c.tags].sort());
  for (const k of c.tags) {
    assert.match(k, /^[a-z0-9-]+$/);
    const t = tags[k],
      v = review.scores[c.id][k];
    assert(t.name && t.definition && t.prompt && t.origin);
    assert(typeof v === 'number' && v >= 0 && v <= 1);
    used.add(k);
  }
}
assert.equal(used.size, Object.keys(tags).length);
assert.equal(Object.keys(review.scores).length, launches.length);
execFileSync('node', ['index-launches.mjs', '--check']);
console.log('Verified', used.size, 'techniques and the GitHub indexes.');
execFileSync('node', ['evaluate.mjs', '--check'], { stdio: 'inherit' });

const { papers, lessons } = JSON.parse(await readFile('../skills/hype-cuts/research.json', 'utf8'));
const audit = JSON.parse(await readFile('research-review.json', 'utf8'));
const motion = JSON.parse(await readFile('motion-review.json','utf8'));
const allIds = new Set([...launches, ...cuts].map((c) => c.id));
assert(lessons.length && audit.threshold === 0.75);
assert.deepEqual(new Set(lessons.map((l) => l.paper)), new Set(Object.keys(papers)));
assert.deepEqual(Object.keys(audit.results).sort(), lessons.map((l) => l.id).sort());
assert.equal(new Set(Object.values(papers).map((p) => p.url)).size, Object.keys(papers).length);
for (const p of Object.values(papers)) {
  assert(p.title && p.authors && p.type && Number.isInteger(p.year));
  assert.equal(new URL(p.url).protocol, 'https:');
}
for (const l of lessons) {
  assert.match(l.id, /^[a-z0-9-]+$/);
  assert(!allIds.has(l.id), l.id);
  allIds.add(l.id);
  const c = launches.find((c) => c.id === l.shot);
  assert(c, l.id);
  const start = l.start ?? c.start, end = l.end ?? c.end;
  assert(0 <= start && start <= l.inspect && l.inspect < end && end - start < 12, l.id);
  if (l.start !== undefined) {
    const m = motion.accepted[l.id];
    assert(m && m.visible >= motion.thresholds.visible && m.useful >= motion.thresholds.useful, l.id);
    assert(motion.films[c.id].lessons.includes(l.id) && end <= motion.films[c.id].duration + .01);
    assert(l.tags.every(k => tags[k] && audit.intervalTags.scores[l.id][k]>=audit.intervalTags.threshold));
  }
  assert(
    l.title && l.category && l.locator && l.finding && l.description && l.notice && l.prompt && l.terms,
  );
  for (const key of ['support', 'usable']) {
    const score = audit.results[l.id][key];
    assert(typeof score === 'number' && score >= audit.threshold && score <= 1, l.id + ' ' + key);
  }
  const html = await readFile('dist/research/' + l.id + '/index.html', 'utf8');
  assert(
    !html.includes('@@') && html.includes(c.source) && html.includes(c.release) && html.includes(l.title),
  );
  assert.equal(html.match(/<video\b/g)?.length, 1);
}
assert((await readFile('dist/research/index.html', 'utf8')).includes(lessons[0].title));
console.log(
  'Verified',
  lessons.length,
  'research lessons, linked films, inspection times, paper references and text review scores.',
);

for (const [id, film] of Object.entries(motion.films)) {
  assert(launches.some(c=>c.id===id));
  let end=0;
  for(const window of film.windows){
    assert(window.start<=end && window.end>window.start);
    assert(window.status || typeof window.hybrid==='number');
    end=window.end;
  }
  assert.equal(end,film.duration);
  for (const k of ['miss','fusionGap','allCovered']) assert(film[k]>=0 && film[k]<=1);
}
assert.equal(lessons.filter(l=>l.start!==undefined).length,Object.keys(motion.accepted).length);
console.log('Checked frame coverage and per-interval tags.');

const intros = JSON.parse(await readFile('../skills/hype-cuts/game-openings.json','utf8'));
const gameAudit = JSON.parse(await readFile('game-review.json','utf8'));
assert(gameAudit.visualThreshold >= 0.75 && gameAudit.usefulThreshold >= 0.55 &&
  gameAudit.cinematicThreshold >= 0.80 && gameAudit.threshold >= 0.75);
assert.deepEqual((await readdir('dist/games')).sort(), ['index.html', ...intros.lessons.map(g => g.id)].sort());
assert.equal(new Set(intros.lessons.map(g => g.steamId)).size, intros.lessons.length);
for (const g of intros.lessons) {
  assert(!allIds.has(g.id));
  allIds.add(g.id);
  assert.equal(g.id,'game-'+g.trailerId);
  assert.equal(g.source,'https://store.steampowered.com/app/'+g.steamId+'/');
  const stream = new URL(g.video);
  assert.equal(stream.protocol,'https:');
  assert.match(stream.hostname,/^video\.[a-z0-9.-]+\.steamstatic\.com$/);
  assert(stream.pathname.startsWith('/store_trailers/'+g.steamId+'/') && stream.pathname.endsWith('.m3u8'));
  assert(g.start>=0 && g.start<g.setup && g.setup<g.inspect && g.inspect<g.end && g.end<=gameAudit.seconds);
  assert(lessons.some(l=>l.id===g.saas));
  assert.equal(gameAudit.survey[g.trailerId].app,g.steamId);
  assert.equal(gameAudit.survey[g.trailerId].trailer,g.trailer);
  assert(g.technique && g.description && g.prompt && g.finding && g.locator && (papers[g.paper]||intros.papers[g.paper]));
  const visual=gameAudit.candidates[g.trailerId].scores;
  assert(visual.visible>=gameAudit.visualThreshold && visual.useful>=gameAudit.usefulThreshold &&
    visual.cinematic>=gameAudit.cinematicThreshold);
  assert(gameAudit.results[g.id].support>=gameAudit.threshold && gameAudit.results[g.id].usable>=gameAudit.threshold);
  const html=await readFile('dist/games/'+g.id+'/index.html','utf8');
  assert(html.includes(g.source)&&html.match(/<video\b/g)?.length===1&&!html.includes('@@'));
}
assert((await readFile('dist/games/index.html','utf8')).includes(intros.lessons[0].title));
const auditPage = await readFile('dist/audit/index.html', 'utf8');
assert(!auditPage.includes('@@'));
const audited = JSON.parse(auditPage.match(/^const films=(.*);$/m)[1]);
assert.deepEqual(audited.map((film) => film.id).sort(), Object.keys(motion.films).sort());
assert(auditPage.includes('All ' + audited.length + ' audited films'));
assert(auditPage.includes(launches.length + ' launch references'));
execFileSync('python3',['-c',`
import pathlib,zipfile
with zipfile.ZipFile('dist/hype-cuts.zip') as z:
 assert z.read('hype-cuts/game-openings.json')==pathlib.Path('../skills/hype-cuts/game-openings.json').read_bytes()
`]);
console.log('Verified',intros.lessons.length,'game openings, stream locations, review scores and software pairings.');

const home = await readFile('dist/index.html', 'utf8');
assert(home.includes('aria-label="Frame Tricks home"'));
assert(home.includes('<link rel="canonical" href="https://frametricks.com/">'));
assert(home.includes('content="https://frametricks.com/share.jpg"'));
assert.deepEqual(await readFile('dist/share.jpg'), await readFile('share.jpg'));
assert((await readFile('dist/robots.txt', 'utf8')).includes('https://frametricks.com/sitemap.xml'));

const offline = await readFile('dist/playground.html', 'utf8');
const demos = JSON.parse(await readFile('dist/motion.json', 'utf8'));
assert.equal(new Set(demos.map(d => d.id)).size, 200);
assert.equal(demos.filter(d=>d.fresh).length,100);
const families=new Set(demos.map(d=>d.family));
assert.equal(families.size,20);
for(const family of families)assert.equal(demos.filter(d=>d.family===family).length,10);

for (const html of [home, offline]) {
  assert.equal(html.match(/<canvas\b/g)?.length, 1);
  assert(!/<video\b|<iframe\b|<script\s+src=|@@\w+@@/.test(html));
  assert(!html.includes('shipscenes.com/api/proxy') && !html.includes('.m3u8'));
  for (const d of demos) {
    assert(html.includes(JSON.stringify(d.title)));
    assert(d.beats.length === 3 && d.beats.every(([time, note]) => time > 0 && time < 1 && note));
    assert(d.prompt && d.label && d.links.length);
  }
}
assert(offline.includes('data:application/zip;base64,') && !offline.includes("url('/fonts/"));
assert((await readFile('dist/references/index.html', 'utf8')).includes(launches[0].title));
execFileSync('python3', ['-c', `
import pathlib,zipfile
with zipfile.ZipFile('dist/motion-studies.zip') as z:
 assert z.testzip() is None
 assert z.read('motion-studies/studies.json') == pathlib.Path('dist/motion.json').read_bytes()
 assert z.read('motion-studies/SKILL.md') == pathlib.Path('../skills/motion-studies/SKILL.md').read_bytes()
 assert z.read('motion-studies/assets/explorer.html') == pathlib.Path('dist/agent.html').read_bytes()
 for name in z.namelist():
  assert z.read(name) == pathlib.Path('../skills',name).read_bytes(), 'stale skill file '+name
`]);
console.log('Verified 200 interactive studies, 600 cues, the offline player and the motion skill.');
