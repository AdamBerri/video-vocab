import { buildMotion } from './motion/build.mjs';
import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const text = (path) => readFile(path, 'utf8');
const studio = JSON.parse(await text('../skills/hype-cuts/effects.json'));
const launches = JSON.parse(await text('../skills/hype-cuts/launches.json'));
const research = JSON.parse(await text('../skills/hype-cuts/research.json'));
const motion = JSON.parse(await text('motion-review.json'));
const review = JSON.parse(await text('research-review.json'));
const studies = research.lessons.map((lesson) => {
  const source = launches.find((c) => c.id === lesson.shot);
  if (!source || !research.papers[lesson.paper]) throw Error('Missing reference for ' + lesson.id);
  const result = motion.accepted[lesson.id];
  const check = result
    ? { visible: result.visible, ...review.results[lesson.id], window: result.window }
    : null;
  return { ...source, ...lesson, paper: research.papers[lesson.paper], check };
});
const intros = JSON.parse(await text('../skills/hype-cuts/game-openings.json'));
const gameAudit = JSON.parse(await text('game-review.json'));
const games = intros.lessons.map((clip) => {
  const grade = gameAudit.candidates[clip.trailerId].scores;
  const paper = intros.papers[clip.paper] ?? research.papers[clip.paper];
  if (!paper || !studies.some(l => l.id === clip.saas)) throw Error('Missing game pairing ' + clip.id);
  return { ...clip, tags: [], company: clip.game, product: 'Launch trailer', release: clip.source,
    paper, check: {visible: grade.visible, ...gameAudit.results[clip.id]} };
});
const cuts = [...launches, ...studio, ...studies, ...games];
const data = JSON.stringify(cuts).replaceAll('<', '\\u003c');
const output = 'dist';
const origin = 'https://frametricks.com';
const files = [
  'fonts/dm.woff2',
  'fonts/plex.woff2',
  'fonts/DM-Sans-OFL.txt',
  'fonts/Plex-Mono-OFL.txt',
  'icon.svg',
  'share.jpg',
  'player.css',
];
const encode = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const techniques = JSON.parse(await text('../skills/hype-cuts/techniques.json'));
const tagsJS = 'const techniques=' + JSON.stringify(techniques).replaceAll('<', '\\u003c') + ';\n';
const concepts = JSON.parse(await text('../skills/hype-cuts/search-terms.json'));
const searchSource = (await text('search.mjs')).replace(
  'export function makeFinder',
  'function makeFinder',
);
const searchJS =
  'const concepts=' + JSON.stringify(concepts).replaceAll('<', '\\u003c') + ';\n' + searchSource + '\n';
const storyboardSource = (await text('storyboard.mjs')).replaceAll('export function ', 'function ');
const player = tagsJS + searchJS + storyboardSource + '\n' + (await text('icons.js')) + '\n' + (await text('player.js'));
const shell = await text('shell.html');
const url = (c) => (c.game ? '/games/' : c.paper ? '/research/' : '/cuts/') + c.id + '/';
const html = (c, link, extra = {}) => {
  const variables = {
    TITLE: c.title + ' · Frame Tricks',
    NAME: c.title,
    PROMPT: c.prompt,
    DESCRIPTION: c.description,
    LINK: origin + link,
    COVER: origin + (c.video ? '/icon.svg' : '/media/' + c.id + '.webp'),
    FULL: c.release || c.source,
    TOTAL: String(launches.length),
    STUDIES: String(studies.length),
    GAMES: String(games.length),
    SOURCE: c.source,
    HOME: '/',
    ZIP: '/hype-cuts.zip',
    ICON: '/icon.svg',
    STYLES: '<link rel="stylesheet" href="/player.css">',
    APP: '<script defer src="/player.js"></script>',
    ...extra,
  };
  return shell.replace(/@@(\w+)@@/g, (_, key) =>
    ['APP', 'STYLES'].includes(key) ? variables[key] : encode(variables[key]),
  );
};
await mkdir(output + '/media', { recursive: true });
await mkdir(output + '/fonts', { recursive: true });
for (const file of files) await copyFile(file, output + '/' + file);
await writeFile(output + '/player.js', 'const cuts=' + data + ';const bundle=null;\n' + player);
await buildMotion({text,launches,studio,techniques,output});
await mkdir(output + '/references', {recursive:true});
await writeFile(output + '/references/index.html',html(cuts[0], '/references/', {
  TITLE:'Launch references · Frame Tricks'
}));
await mkdir(output + '/research', { recursive: true });
await writeFile(
  output + '/research/index.html',
  html(studies[0], '/research/', {
    TITLE: 'Research · Frame Tricks',
    DESCRIPTION:
      studies.length +
      ' research-based editing techniques with real software launches, timecodes and publication links.',
  }),
);
// Retired selections must also disappear on incremental builds.
await rm(output + '/games', {recursive:true, force:true});
await mkdir(output + '/games', {recursive:true});
await writeFile(output + '/games/index.html', html(games[0], '/games/', {
  TITLE: 'AAA game intros · Frame Tricks',
  DESCRIPTION: games.length + ' AAA game trailer openings paired with software launches and adaptable editing prompts.'
}));
for (const c of cuts) {
  await mkdir(output + url(c), { recursive: true });
  await writeFile(output + url(c) + 'index.html', html(c, url(c)));
  if (c.video) continue;
  for (const ext of ['mp4', 'webp'])
    await copyFile('media/' + c.id + '.' + ext, output + '/media/' + c.id + '.' + ext);
}

await mkdir(output + '/skill', { recursive: true });
await writeFile(
  output + '/skill/index.html',
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>Agent Skill &amp; MCP · Video Vocab</title><link rel="stylesheet" href="/player.css"><link rel="icon" href="/icon.svg"></head>' +
  '<body><main class="wrap" style="max-width:740px;padding:48px 20px">' +
  '<p><a href="/" class="plain">← Back to Hype cuts</a></p>' +
  '<h1 style="margin:12px 0">Video Vocab · Hype Cuts Agent Skill &amp; MCP</h1>' +
  '<p>' + launches.length + ' SaaS launches · ' + games.length + ' AAA game intros · ' + studies.length + ' research lessons · ' + Object.keys(techniques).length + ' technique tags.</p>' +
  '<p style="margin:20px 0"><a class="button hot" href="/hype-cuts.zip" download="hype-cuts.zip">Download hype-cuts.zip</a></p>' +
  '<h2>Install for Coding Agents</h2><p>Unzip <code>hype-cuts.zip</code> into <code>.agents/skills/</code> (Codex) or <code>.claude/skills/</code> (Claude Code).</p>' +
  '<h2>MCP Tools (mcp/server.mjs)</h2><ul><li><code>search_hype_cuts(query, tag, kind, limit)</code> — search all 110+ launches, game intros &amp; research lessons.</li>' +
  '<li><code>get_hype_shot(id)</code> — retrieve timecodes, editing brief, and Remotion / Premiere / After Effects marker exports.</li>' +
  '<li><code>show_video_comparison(note, comparison_id)</code> — side-by-side A/B technique selector.</li></ul>' +
  '</main></body></html>'
);

await writeFile(
  output + '/sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    ['/', '/references/', '/research/', '/games/', '/skill/', ...cuts.map(url)].map((u) => '<url><loc>' + origin + u + '</loc></url>').join('') +
    '</urlset>',
);
await writeFile(output + '/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
execFileSync('python3', ['pack.py', output + '/hype-cuts.zip']);
console.log('Built', cuts.length, 'single-clip pages and the agent skill');
if (process.argv[2] && process.argv[2]!=='--sync-skill') {
  const media = resolve(process.argv[2]);
  const uri = async (path, type) => 'data:' + type + ';base64,' + (await readFile(path)).toString('base64');
  const posters = [];
  const temp = resolve(process.argv[3]) + '.zip';
  const positions = JSON.parse(execFileSync('python3', ['pack.py', temp, media], { encoding: 'utf8' }));
  const bytes = (await readFile(temp)).toString('base64');
  await rm(temp);
  for (const c of studio) {
    posters.push(await uri('media/' + c.id + '.webp', 'image/webp'));
  }
  let css = await text('player.css');
  for (const font of files.slice(0, 2)) css = css.replace('/' + font, await uri(font, 'font/woff2'));
  const code =
    'const cuts=' +
    data +
    ';const bundle=' +
    JSON.stringify({ bytes, positions, posters, home: games[0].id }) +
    ';\n' +
    player;
  const standalone = html(games[0], '/games/', {
    HOME: '#' + cuts[0].id,
    ICON: await uri('icon.svg', 'image/svg+xml'),
    STYLES: '<style>' + css + '</style>',
    APP: '<script>' + code + '</script>',
    ZIP: './hype-cuts.zip',
  });
  await writeFile(resolve(process.argv[3]), standalone);
}

// Keep the review tool self-contained, including the model scores. Films stream from the source.
const leads = { 'isolated-component-demo':38, 'notification-to-conversation':63, 'expanding-canvas':47,
  'reveal-the-editor':13, 'alert-pileup':13, 'feedback-whip':33, 'receipt-to-sign-off':8 };
// Only films with full window-by-window reviews belong in the scored audit.
const filmData = launches.filter(c => Object.hasOwn(motion.films, c.id)).map(c => {
  const { windows, miss, fusionGap, note } = motion.films[c.id];
  const cues = [c, ...studies.filter(x=>x.shot===c.id)].map(({title,start,end,inspect})=>({title,start,end,inspect})).sort((a,b)=>a.inspect-b.inspect);
  return {id:c.id,company:c.company,product:c.product,video:c.video,release:c.release,cues,miss,fusionGap,windows,note,lead:leads[c.id]??0};
});
await mkdir('dist/audit',{recursive:true});
const auditPage = (await text('audit.html'))
  .replace('@@AUDITED@@', String(filmData.length))
  .replace('@@TOTAL@@', String(launches.length))
  .replace('@@FLAGGED@@', String(filmData.filter((film) => film.miss >= 0.65).length))
  .replace('@@FILMS@@', () => JSON.stringify(filmData).replaceAll('<', '\\u003c'));
await writeFile('dist/audit/index.html', auditPage);
