#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { motionLibrary } from './core.mjs';

const read = (rel) => readFileSync(new URL('../' + rel, import.meta.url), 'utf8');
const help = `Frame Tricks · Motion Studies

node scripts/motion.mjs find "bring the product forward without resizing it"
node scripts/motion.mjs list [--family Camera] [--new]
node scripts/motion.mjs map [--family Camera]
node scripts/motion.mjs paths
node scripts/motion.mjs related dolly-zoom
node scripts/motion.mjs show dolly-zoom --seconds 3.2 --level 80 --fps 24
node scripts/motion.mjs preview dolly-zoom,rack-focus --out choices.html
node scripts/motion.mjs preview --path logo-entrance --out logo.html
node scripts/motion.mjs gif pleated-halo --level 70 --seconds 3 --out halo.gif
node scripts/motion.mjs preview --like harmonic-orb --out more-options.html
node scripts/motion.mjs preview --query "turn particles into type" --out title.html
node scripts/motion.mjs show '#stagger?level=85&seconds=2.5&beat=2' --json

Options: --limit 1..12 for search, --level 0..100, --seconds 1..7 (tenths),
--beat 1..3 to pause at a cue or --at for a time in seconds. --fps 1..240 sets
the cue frame numbers. GIFs use 480 × 270 at 15 fps and require a local Chrome or Chromium.
Add --json for agents.
Works offline. Previews use a new .html file. They never overwrite an existing file.`;

export function loadLibrary() {
  return motionLibrary(JSON.parse(read('studies.json')), JSON.parse(read('paths.json')));
}
export function renderPreview(selection) {
  const marker = '/* MOTION_START */ null';
  const html = read('assets/explorer.html');
  if (!html.includes(marker)) throw Error('This player needs a matching skill version.');
  return html.replace(marker, () => JSON.stringify(selection.fragment).replaceAll('<', '\\u003c'));
}
function gifFile(selection) {
  const binary = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    ...(process.platform === 'win32' && process.env.ProgramFiles
      ? [resolve(process.env.ProgramFiles, 'Google/Chrome/Application/chrome.exe')]
      : []),
  ].find((candidate) => existsSync(candidate));
  if (!binary)
    throw Error('GIF export needs a local Chrome or Chromium. Use preview for the standalone player.');
  const folder = mkdtempSync(resolve(tmpdir(), 'motion-export-'));
  try {
    const file = resolve(folder, 'loop.html');
    const html = renderPreview(selection).replace(
      '</body>',
      `<script>
   playingState(false);
   document.fonts.ready.then(async()=>{
    const choice=catalog.selection(startSelection);
    const blob=await renderMotionGIF(choice.id,choice.level,choice.seconds);
    const reader=new FileReader();
    reader.onload=()=>{
     const result=document.createElement("pre");
     result.id="render-result";
     result.textContent=reader.result.split(',')[1];
     document.body.replaceChildren(result);
    };
    reader.readAsDataURL(blob)
   })
  </script></body>`,
    );
    writeFileSync(file, html, { flag: 'wx' });
    const dom = execFileSync(
      binary,
      [
        '--headless',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--disable-background-networking',
        '--disable-component-update',
        '--disable-sync',
        '--disable-gpu',
        '--user-data-dir=' + resolve(folder, 'profile'),
        '--dump-dom',
        '--virtual-time-budget=15000',
        pathToFileURL(file).href,
      ],
      { timeout: 120000, encoding: 'utf8', maxBuffer: 48 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    const encoded = dom.match(/<pre id="render-result">([a-zA-Z0-9+/=]+)<\/pre>/)?.[1];
    const gif = Buffer.from(encoded || '', 'base64');
    if (gif.subarray(0, 6).toString() !== 'GIF89a' || gif.at(-1) !== 59) throw Error('Incomplete animation.');
    return gif;
  } catch {
    throw Error('The local browser could not render this GIF. Use preview to save an interactive HTML file.');
  } finally {
    rmSync(folder, { recursive: true, force: true, maxRetries: 3 });
  }
}
function positive(v, max, flag) {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 1 || n > max) throw Error('Invalid ' + flag + ' (1–' + max + ').');
  return n;
}
function summary(s) {
  return {
    id: s.id,
    title: s.title,
    family: s.family,
    description: s.description,
    control: s.label,
    change: s.beats[1][1],
    page: s.page,
    fresh: s.fresh,
  };
}
function description(r) {
  return [
    r.title + ' · ' + r.id + ' · ' + r.family,
    r.description,
    r.control + ' ' + r.level + '%   /   ' + r.seconds + 's   /   ' + r.fps + ' fps',
    ...r.cues.map((x) => x.time.toFixed(3) + 's   f' + x.frame + '   ' + x.note),
    '',
    r.prompt,
    '',
    r.fragment,
  ].join('\n');
}
function run(args) {
  const { positionals, values } = parseArgs({
    args,
    allowPositionals: true,
    options: Object.fromEntries(
      [
        'json',
        'new',
        'help',
        'level',
        'fps',
        'beat',
        'seconds',
        'path',
        'out',
        'family',
        'limit',
        'query',
        'at',
        'like',
      ].map((k, i) => [k, { type: i < 3 ? 'boolean' : 'string' }]),
    ),
  });
  const [verb, ...rest] = positionals;
  if (values.help || !verb || verb === 'help') {
    console.log(help);
    return;
  }
  const lib = loadLibrary(),
    text = rest.join(' ').trim(),
    family = values.family || '';
  const filter = { family, fresh: !!values.new };
  if (family && !lib.search('', { family }).length) throw Error('Unknown family. Use list.');
  const limit = positive(values.limit ?? 3, 12, '--limit'),
    fps = positive(values.fps ?? 60, 240, '--fps');
  const print = (data, display) => console.log(values.json ? JSON.stringify(data, null, 2) : display);
  if (verb === 'map') {
    const choices = lib.search('', filter);
    const categories = [...new Set(choices.map((s) => s.family))];
    const groups = Object.fromEntries(
      categories.map((name) => [name, choices.filter((s) => s.family === name).map((s) => [s.id, s.title])]),
    );
    print(
      groups,
      categories
        .map((name) => name + '\n' + groups[name].map(([id, title]) => '  ' + id + ' · ' + title).join('\n'))
        .join('\n\n'),
    );
    return;
  }
  if (verb === 'related') {
    const anchor = lib.selection(text).id;
    const related = lib.related(anchor, limit);
    print(
      { anchor, results: related },
      related.map((r) => r.id + '  ·  ' + r.title + '  ·  ' + r.reason + '\n  ' + r.description).join('\n'),
    );
    return;
  }
  if (verb === 'paths') {
    print(lib.paths, lib.paths.map((p) => p.id + ' · ' + p.title + '\n  ' + p.ids.join(' → ')).join('\n'));
    return;
  }
  if (verb === 'find' || verb === 'list') {
    if (verb === 'find' && !text) throw Error('Describe an action or use list.');
    const hits = lib.search(text, { ...filter, ...(verb === 'find' || values.limit ? { limit } : {}) });
    const results = hits.map(summary);
    print(
      { count: hits.length, results },
      results.length
        ? results
            .map((r) => r.id + '  ·  ' + r.title + '  ·  ' + r.family + '\n  ' + r.description)
            .join('\n')
        : 'No match. Try the action you want to see.',
    );
    return;
  }
  if (!['show', 'preview', 'gif'].includes(verb)) throw Error('Unknown command. Run motion.mjs help.');
  if ([text, values.path, values.query, values.like].filter(Boolean).length !== 1)
    throw Error('Supply one ID, selection, --path, --query or --like.');
  const pick = values.like
    ? lib
        .related(lib.selection(values.like).id, limit)
        .map((s) => s.id)
        .join(',')
    : values.path
      ? lib.path(values.path).ids.join(',')
      : values.query
        ? lib
            .search(values.query, { ...filter, limit })
            .map((s) => s.id)
            .join(',')
        : text;
  if (!pick) throw Error('No matching study. Use find with a different action.');
  const options = lib.selection(pick, values);
  const items = options.ids.map((id) => lib.brief(id, options.tuning[id], fps));
  const response = { selection: options, items };
  if (verb === 'gif') {
    if (!values.out || !values.out.toLowerCase().endsWith('.gif'))
      throw Error('Provide --out with a new .gif file name.');
    if (options.ids.length > 1 && !text.includes('#'))
      throw Error('Specify one study ID or a player fragment to render the active study.');
    const path = resolve(values.out);
    if (existsSync(path)) throw Error('Output already exists. Choose another filename.');
    const gif = gifFile(options);
    writeFileSync(path, gif, { flag: 'wx' });
    response.preview = path;
    response.url = pathToFileURL(path).href;
    response.gif = { width: 480, height: 270, fps: 15, id: options.id, bytes: gif.length };
  } else if (verb === 'preview') {
    if (!values.out || !values.out.toLowerCase().endsWith('.html'))
      throw Error('Provide --out with a new .html file name.');
    const path = resolve(values.out);
    writeFileSync(path, renderPreview(options), { flag: 'wx' });
    response.preview = path;
    response.url = pathToFileURL(path).href;
  } else if (values.out) throw Error('Use preview to write a file.');
  print(
    response,
    [response.preview && 'Wrote ' + response.preview, options.fragment, items.map(description).join('\n\n')]
      .filter(Boolean)
      .join('\n\n'),
  );
}
// Installers may share one skill across clients by linking the entire folder.
// The module URL follows that link, while argv[1] can still name the link.
const entry = process.argv[1];
if (entry && existsSync(entry) && realpathSync(entry) === realpathSync(fileURLToPath(import.meta.url))) {
  try {
    run(process.argv.slice(2));
  } catch (e) {
    const error = e.code === 'EEXIST' ? 'Output already exists. Choose another filename.' : e.message;
    console.error(process.argv.includes('--json') ? JSON.stringify({ error }) : error);
    process.exitCode = 1;
  }
}
