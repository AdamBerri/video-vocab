import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { loadLibrary } from '../../skills/motion-studies/scripts/motion.mjs';

const repo = fileURLToPath(new URL('../../', import.meta.url));
process.chdir(repo);
const lib = loadLibrary();
const studies = lib.search();
const groups = [...new Set(studies.map((s) => s.family))].sort();
const release = 'https://github.com/AdamBerri/video-vocab/releases/latest/download/';
const blob = 'https://github.com/AdamBerri/video-vocab/blob/main/';
const generated = new Map();
const num = (n) => String(n).padStart(3, '0');
const link = (name, url) =>
  '[' + name.replaceAll('[', '(').replaceAll(']', ')') + '](' + url.replaceAll(' ', '%20') + ')';
const mark = (id, dir = 'studies/') => link(lib.requireId(id).title, dir + id + '.md');
const titleLink = (group) => link(group, '#' + group.toLowerCase());
const code = (value) => '`' + value + '`';
const command = (cmd) => '~~~sh\nnode skills/motion-studies/scripts/motion.mjs ' + cmd + '\n~~~';
const familyLabel = (group) => group.toLowerCase();
const groupsInRows = [0, 1, 2, 3]
  .map((j) =>
    groups
      .slice(j * 5, j * 5 + 5)
      .map(titleLink)
      .join('  ·  '),
  )
  .join('<br>\n');
const add = (path, lines) => generated.set(path, lines.join('\n').trimEnd() + '\n');
const toc = [
  '# The motion catalog',
  '',
  'Open a study to see its loop, pause points, editing prompt and source code. The numbers follow the order in the player. [See the animated galleries](../examples/README.md).',
  '',
  '[Browse by goal](paths.md) · [Download the player](' +
    release +
    'Motion-Explorer.html) · [Use the agent skill](agents.md) · [Back to Frame Tricks](../README.md)',
  '',
  groupsInRows,
  '',
];
for (const family of groups) {
  const group = lib.search('', { family });
  // The catalog uses still contact sheets. Give each family a small, animated GitHub page too.
  const gallery = [
    '[All demos](../README.md) · [Motion catalog](../../docs/catalog.md#' + familyLabel(family) + ')',
    '',
    '# ' + family,
    '',
    'Select a loop to see its prompt, three cues and drawing code. Use **Play** to adjust it in Frame Tricks.',
    '',
    '<table>',
  ];
  for (const [i, study] of group.entries()) {
    const note = '../../docs/studies/' + study.id + '.md';
    const name = study.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    const alt = study.description.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
    if (i % 2 === 0) gallery.push('<tr>');
    gallery.push(
      '<td width="50%" valign="top">',
      '<a href="' + note + '"><picture>',
      '<source media="(prefers-reduced-motion: reduce)" srcset="../../docs/art/posters/' + study.id + '.webp">',
      '<img src="../../docs/art/loops/' + study.id + '.webp" width="480" alt="' + alt + '">',
      '</picture></a><br>',
      '<strong><a href="' + note + '">' + name + '</a></strong>',
      ' · <a href="https://frametricks.com/#' + study.id + '">Play ↗</a><br>',
      alt,
      '</td>',
    );
    if (i % 2 === 1 || i === group.length - 1) gallery.push('</tr>');
  }
  const nextGroup = groups[(groups.indexOf(family) + 1) % groups.length];
  gallery.push('</table>', '', '[All demos](../README.md) · ' + link('Next → ' + nextGroup, familyLabel(nextGroup) + '.md'));
  add('examples/gallery/' + familyLabel(family) + '.md', gallery);
  toc.push(
    '## ' + family,
    '',
    '[See these ten loops in motion](../examples/gallery/' + familyLabel(family) + '.md)',
    '',
    '![Ten ' + family.toLowerCase() + ' motion studies](art/sheets/' + familyLabel(family) + '.webp)',
    '',
    '| No. | Study | Look for |',
    '| --- | --- | --- |',
  );
  for (const s of group) {
    const item = lib.brief(s.id, {}, 24);
    const index = studies.indexOf(s) + 1;
    const prev = group[(group.indexOf(s) + group.length - 1) % group.length],
      next = group[(group.indexOf(s) + 1) % group.length];
    const related = lib.related(s.id, 4);
    const goals = lib.paths.filter((p) => p.ids.includes(s.id));
    const [rendererLabel, renderer] = s.links.at(-1);
    const source = renderer.replace(blob, '../../');
    const appendix = s.links.slice(0, -1).map(([label, url]) => link(label, url));
    toc.push('| ' + num(index) + ' | **' + mark(s.id) + '** | ' + s.description + ' |');
    const head =
      '[Frame Tricks](../../README.md) &nbsp; / &nbsp; ' +
      link(s.family, '../catalog.md#' + familyLabel(s.family)) +
      ' &nbsp; / &nbsp; ' +
      num(index);
    const lines = [
      head,
      '',
      '# ' + s.title,
      '',
      s.description,
      '',
      '<picture>',
      '  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/' + s.id + '.webp">',
      '  <img src="../art/loops/' +
        s.id +
        '.webp" width="640" alt="' +
        s.description.replaceAll('&', '&amp;').replaceAll('"', '&quot;') +
        '">',
      '</picture>',
      '',
      '**' + s.label + '** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; ' + code(s.id),
      '',
      link('← ' + prev.title, prev.id + '.md') +
        ' &nbsp; · &nbsp; ' +
        link('All ' + family.toLowerCase() + ' studies', '../catalog.md#' + familyLabel(family)) +
        ' &nbsp; · &nbsp; ' +
        link(next.title + ' →', next.id + '.md'),
      '',
      '## Where to pause',
      '',
      '| Time | Frame at 24 fps | What changes |',
      '| --- | --- | --- |',
      ...item.cues.map((b) => '| ' + b.time.toFixed(3) + ' s | ' + b.frame + ' | ' + b.note + ' |'),
      '',
      '## Try this direction',
      '',
      '> ' + s.prompt,
      '',
      '## Open the study',
      '',
      'In the [downloadable player](' +
        release +
        'Motion-Explorer.html), paste ' +
        code(item.fragment) +
        ' into search. With the [agent skill](../agents.md), try this request.',
      '',
      '~~~text',
      'Use $motion-studies to show ' +
        s.id +
        ' and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at ' +
        item.cues[1].time.toFixed(3) +
        ' seconds.',
      '~~~',
      '',
      '<details><summary>Generate a tuned player from a checkout</summary>',
      '',
      command('preview ' + s.id + ' --seconds 3.6 --level 60 --beat 2 --out ' + s.id + '.html'),
      '',
      '</details>',
      '',
      '**Related studies** &nbsp; ' + related.map((r) => mark(r.id, '')).join(' · '),
      '',
    ];
    if (goals.length)
      lines.push(
        '**Guided sets** &nbsp; ' + goals.map((p) => link(p.title, '../paths.md#' + p.id)).join(' · '),
        '',
      );
    lines.push(
      link(rendererLabel, source) +
        ' · ' +
        link('Study data', '../../skills/motion-studies/studies.json') +
        (appendix.length ? ' · ' + appendix.join(' · ') : ''),
    );
    add('docs/studies/' + s.id + '.md', lines);
  }
  toc.push('', '[Back to categories ↑](#the-motion-catalog)', '');
}
add('docs/catalog.md', toc);
const goals = [
  '# Browse by goal',
  '',
  'Choose a shot, then open examples one at a time. The same sets appear under **By goal** in the player and in the agent’s ' +
    code('paths') +
    ' command.',
  '',
  '[All 200 studies](catalog.md) · [Get the player](' +
    release +
    'Motion-Explorer.html) · [Install the skill](agents.md) · [Back to Frame Tricks](../README.md)',
  '',
  '| Goal | Start with | Choices |',
  '| --- | --- | --- |',
];
for (const p of lib.paths)
  goals.push('| ' + link(p.title, '#' + p.id) + ' | ' + mark(p.ids[0]) + ' | ' + p.ids.length + ' |');
for (const p of lib.paths) {
  goals.push('', '<a name="' + p.id + '"></a>', '', '## ' + p.title, '');
  for (const id of p.ids) goals.push('- **' + mark(id) + '** &nbsp; ' + lib.requireId(id).description);
  goals.push(
    '',
    command('preview --path ' + p.id + ' --out ' + p.id + '.html'),
    '',
    '[Back to goals ↑](#browse-by-goal)',
  );
}
add('docs/paths.md', goals);
const check = process.argv.includes('--check');
for (const [name, text] of generated) {
  if (check) assert.equal(readFileSync(name, 'utf8'), text, 'Regenerate ' + name);
  else {
    mkdirSync(dirname(name), { recursive: true });
    writeFileSync(name, text);
  }
}
if (check) {
  const expected = studies.map((s) => s.id).sort();
  for (const [path, ext] of [
    ['docs/art/loops', '.webp'],
    ['docs/art/posters', '.webp'],
    ['docs/studies', '.md'],
  ]) {
    const keys = readdirSync(path)
      .filter((f) => f.endsWith(ext))
      .map((f) => f.slice(0, -ext.length))
      .sort();
    assert.deepEqual(keys, expected, path);
  }
  for (const id of expected) {
    const file = readFileSync('docs/art/loops/' + id + '.webp');
    assert.equal(file.toString('ascii', 0, 4), 'RIFF');
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    assert.equal(file.readUInt32LE(4), file.length - 8);
    let duration = 0,
      count = 0;
    for (let offset = 12; offset + 8 <= file.length; ) {
      const n = file.readUInt32LE(offset + 4);
      if (file.toString('ascii', offset, offset + 4) === 'ANMF') {
        duration += file.readUIntLE(offset + 20, 3);
        count++;
      }
      offset += 8 + n + (n % 2);
    }
    assert.equal(duration, 3600, id);
    assert(count >= 3, id);
  }
  // Every code link must still jump to the actual case after the renderer is edited.
  for (const s of studies) {
    const [file, line] = s.links.at(-1)[1].replace(blob, '').split('#L');
    const target = readFileSync(file, 'utf8').split('\n')[Number(line) - 1];
    assert(target?.includes("case '" + s.id + "'"), 'Stale source link ' + s.id);
    assert.equal(s.page, blob + 'docs/studies/' + s.id + '.md');
  }
  for (const name of [
    'README.md',
    'CONTRIBUTING.md',
    'AGENTS.md',
    'docs/agents.md',
    'docs/quality.md',
    'docs/film-library.md',
    'examples/README.md',
    'examples/launch/README.md',
    'hype/LAUNCHES.md',
    'hype/SHOT-PROMPTS.md',
    'hype/TECHNIQUES.md',
  ]) {
    generated.set(name, readFileSync(name, 'utf8'));
  }
  for (const [name, md] of generated) {
    for (const m of md.matchAll(/(?:\]\(|\b(?:href|src|srcset)=")([^"\s)]+)/g)) {
      const raw = m[1];
      if (raw.startsWith('https:') || raw.startsWith('http:')) continue;
      const [file, section] = raw.split('#');
      const target = file ? resolve(dirname(name), decodeURIComponent(file)) : resolve(name);
      assert(!relative(repo, target).startsWith('..') && existsSync(target), name + ' → ' + raw);
      if (section && target.endsWith('.md')) {
        const text = readFileSync(target, 'utf8');
        const headings = [...text.matchAll(/^#+ (.*)$/gm)].map((v) =>
          v[1]
            .toLowerCase()
            .replace(/[^a-z0-9 -]/g, '')
            .replaceAll(' ', '-'),
        );
        assert(headings.includes(section) || text.includes('name="' + section + '"') || text.includes('id="' + section + '"'), name + ' → ' + raw);
      }
    }
  }
}
console.log(
  check ? 'Verified' : 'Wrote',
  studies.length,
  'study pages,',
  groups.length,
  'categories and',
  lib.paths.length,
  'guided sets.',
);
