import { readFile, writeFile, mkdir, readdir, copyFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { strict as assert } from 'node:assert';
import vm from 'node:vm';

const skill = '../skills/motion-studies';
const safeJs = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const sourceURL = 'https://github.com/AdamBerri/video-vocab/blob/main/hype/motion/';
const releaseURL = 'https://github.com/AdamBerri/video-vocab/releases/latest/download/motion-studies.zip';
const readFolder = async (dir) =>
  Promise.all(
    (await readdir(dir))
      .filter((n) => !n.startsWith('.'))
      .sort()
      .map(async (name) => ({
        file: 'motion/' + dir.split('/').pop() + '/' + name,
        body: await readFile(dir + '/' + name, 'utf8'),
      })),
  );

export async function buildMotion({ text, launches, studio, techniques, output }) {
  const main = await text('motion/studies.txt'),
    older = await text('motion/more.js');
  const added = await readFolder('motion/sets'),
    sceneFiles = await readFolder('motion/scenes');
  const aliases = JSON.parse(await text('motion/aliases.json'));
  const drawing = await text('motion/draw.js');
  const parse = (line, fresh, source) => {
    const [id, title, family, label, description, a, b, d, prompt, terms] = line.split('|');
    const beats = [a, b, d].map((k) => [Number(k.slice(0, 2)) / 100, k.slice(3)]);
    assert(
      /^[a-z][a-z0-9-]+$/.test(id) && title && label && family && description && prompt,
      'Invalid study ' + id,
    );
    assert(beats[0][0] > 0 && beats[0][0] < beats[1][0] && beats[1][0] < beats[2][0] && beats[2][0] < 1, id);
    const tag = techniques[id],
      example = studio.find((c) => c.id === id);
    const links = [];
    if (tag?.source || example?.source) links.push(['Technique source', tag?.source || example.source]);
    for (const cut of launches.filter((l) => l.tags.includes(id)).slice(0, 2))
      links.push([cut.company + ' · ' + cut.title, cut.release]);
    const file = fresh ? 'scenes/' + source + '.js' : older.includes("'" + id + "'") ? 'more.js' : 'draw.js';
    const src = fresh
      ? sceneFiles.find((f) => f.file === 'motion/' + file)?.body
      : file === 'more.js'
        ? older
        : drawing;
    const lineNo = src.split('\n').findIndex((l) => l.includes("case '" + id + "'")) + 1;
    links.push(['View animation code', sourceURL + file + (lineNo ? '#L' + lineNo : '')]);
    const page = 'https://github.com/AdamBerri/video-vocab/blob/main/docs/studies/' + id + '.md';
    assert(links.every(([, url]) => new URL(url).protocol === 'https:'));
    const key = [title, id.replaceAll('-', ' '), family, label, description, tag?.searchTerms]
      .join(' ')
      .toLowerCase();
    return {
      id,
      title,
      family,
      label,
      description,
      beats,
      prompt,
      links,
      page,
      key,
      aliases: terms || aliases[id] || '',
      fresh,
    };
  };
  const old = main
      .trim()
      .split('\n')
      .map((l) => parse(l, false)),
    sets = new Map();
  const sceneMap = {};
  for (const { file, body } of added) {
    const slug = file.split('/').pop().replace('.txt', '');
    const code = sceneFiles.find((src) => src.file === 'motion/scenes/' + slug + '.js')?.body;
    const group = body
      .trim()
      .split('\n')
      .map((l) => parse(l, true, slug));
    assert.equal(group.length, 10, slug);
    for (const s of group) {
      assert(code?.includes("'" + s.id + "'"), 'No drawing for ' + s.id);
      assert.equal(s.family.toLowerCase(), slug);
      sceneMap[s.id] = slug;
    }
    sets.set(slug, group);
  }
  const order = [
    'materials',
    'logos',
    'generative',
    'data',
    'product',
    'workflows',
    'optics',
    'mechanics',
    'physics',
    'cuts',
  ];
  const fresh = Array.from({ length: 10 }, (_, i) =>
    order.map((k) => sets.get(k)?.[i]).filter(Boolean),
  ).flat();
  const studies = [...fresh, ...old];
  assert.deepEqual(Object.keys(aliases).sort(), old.map((s) => s.id).sort(), 'Keep search metadata in sync');
  assert(studies.every((s) => s.aliases && s.page.endsWith('/' + s.id + '.md')));
  assert.equal(sceneFiles.length, sets.size, 'Unpaired motion renderer');
  assert.equal(new Set(studies.map((s) => s.id)).size, studies.length);
  assert.equal(fresh.length, sets.size * 10);
  const paths = JSON.parse(await text(skill + '/paths.json'));
  assert.equal(new Set(paths.map((p) => p.id)).size, paths.length);
  for (const p of paths) {
    assert(p.title && /^[a-z0-9-]+$/.test(p.id) && p.ids.length >= 2 && p.ids.length <= 12);
    assert.equal(new Set(p.ids).size, p.ids.length);
    assert(
      p.ids.every((id) => studies.some((s) => s.id === id)),
      p.id,
    );
  }
  for (const s of old) assert((drawing + older).includes("'" + s.id + "'"), 'Missing drawing ' + s.id);
  const core = (await text(skill + '/scripts/core.mjs')).replace(
    'export function motionLibrary',
    'function motionLibrary',
  );
  const js = [
    "'use strict';",
    'const studies=' + safeJs(studies) + ';',
    'const paths=' + safeJs(paths) + ';',
    'const startSelection=/* MOTION_START */ null;',
    'const sceneMap=' + safeJs(sceneMap) + ', scenes=Object.create(null);',
    core,
    await text('icons.js'),
    drawing,
    older,
    await text('motion/primitives.js'),
    ...sceneFiles.map((f) => f.body),
    await text('motion/gif.js'),
    await text('motion/explore.js'),
    await text('motion/play.js'),
  ].join('\n');
  new vm.Script(js);
  const template = await text('motion/view.html'),
    style = await text('motion/style.css');
  const html = ({ css = style, icon = '/icon.svg', zip = '/motion-studies.zip' } = {}) =>
    template.replace(
      /@@(\w+)@@/g,
      (_, k) =>
        ({ COUNT: studies.length, NEW: fresh.length, STYLE: css, ICON: icon, ZIP: zip, SCRIPT: js })[k],
    );
  const uri = async (file, type) => 'data:' + type + ';base64,' + (await readFile(file)).toString('base64');
  let css = style;
  for (const font of ['dm', 'plex'])
    css = css.replace('/fonts/' + font + '.woff2', await uri('fonts/' + font + '.woff2', 'font/woff2'));
  const icon = await uri('icon.svg', 'image/svg+xml');
  await writeFile(output + '/index.html', html());
  await writeFile(output + '/motion.json', JSON.stringify(studies, null, 2) + '\n');
  await writeFile(output + '/agent.html', html({ css, icon, zip: releaseURL }));
  if (process.argv.includes('--sync-skill')) {
    await mkdir(skill + '/assets', { recursive: true });
    await copyFile(output + '/agent.html', skill + '/assets/explorer.html');
    await copyFile(output + '/motion.json', skill + '/studies.json');
  }
  execFileSync('python3', ['motion/package.py', output]);
  await writeFile(
    output + '/playground.html',
    html({ css, icon, zip: await uri(output + '/motion-studies.zip', 'application/zip') }),
  );
  console.log('Built', studies.length, 'interactive studies, offline viewer and agent skill');
}
