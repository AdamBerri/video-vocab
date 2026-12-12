import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { loadLibrary, renderPreview } from '../../skills/motion-studies/scripts/motion.mjs';

const lib = loadLibrary(),
  all = lib.search();
const cli = fileURLToPath(new URL('../../skills/motion-studies/scripts/motion.mjs', import.meta.url));
function invoke(args, ok = true) {
  const r = spawnSync(process.execPath, [cli, ...args, '--json'], {
    cwd: tmpdir(),
    encoding: 'utf8',
    timeout: 15000,
  });
  assert.equal(r.status, ok ? 0 : 1, r.stderr + ' ' + args.join(' '));
  return JSON.parse(ok ? r.stdout : r.stderr);
}

test('every stable ID and display title resolves to its own study', () => {
  assert.equal(all.length, 200);
  const groups = [...new Set(all.map((s) => s.family))];
  assert.equal(groups.length, 20);
  for (const name of groups) assert.equal(lib.search('', { family: name }).length, 10);
  for (const s of all) {
    assert.equal(lib.search(s.id)[0]?.id, s.id, s.id);
    assert.equal(lib.search(s.title)[0]?.id, s.id, s.title);
    assert.ok(s.aliases && s.description && s.prompt);
    assert.equal(new URL(s.page).protocol, 'https:');
    assert.match(s.links.at(-1)[1], /\.js#L[0-9]+$/);
    const related = lib.related(s.id, 5);
    assert.equal(new Set([s.id, ...related.map((t) => t.id)]).size, 6);
    assert(related.every((r) => r.reason && lib.requireId(r.id)));
  }
});

test('all goal lists are ordered, valid and portable', () => {
  assert.equal(lib.paths.length, 31);
  const reel = lib.path('highlights').ids;
  assert.equal(reel.length, 12);
  assert.deepEqual(
    lib.search('', { limit: 12 }).map((s) => s.id),
    reel,
  );
  assert.equal(new Set(all.map((s) => s.id)).size, 200);
  for (const p of lib.paths) {
    const choice = lib.selection(p.ids.join(','));
    assert.deepEqual(choice.ids, p.ids);
    assert.deepEqual(lib.selection('https://example.invalid/#' + choice.fragment.slice(1)), choice);
    const player = renderPreview(choice);
    assert(player.includes(JSON.stringify(choice.fragment)));
    assert(!player.includes('/* MOTION_START */ null'));
    assert(!/<script[^>]* src=|<iframe|<video\b/.test(player));
  }
});

test('all cues remain ordered, within the loop and in range at multiple frame rates', () => {
  for (const s of all)
    for (const seconds of [1, 2.7, 3.6, 7])
      for (const fps of [1, 24, 25, 30, 60, 120, 240]) {
        const result = lib.brief(s.id, { seconds, level: 0 }, fps);
        assert.equal(result.cues.length, 3);
        let last = -1;
        for (const [i, c] of result.cues.entries()) {
          assert.equal(c.beat, i + 1);
          assert(c.note && c.time > last && c.time < seconds);
          assert(c.frame >= 0 && Number.isInteger(c.frame) && c.frame < Math.round(fps * seconds));
          last = c.time;
        }
      }
  const change = lib.brief('dolly-zoom', { seconds: 3 }, 24).cues[1];
  assert.equal(change.frame, 35);
  assert.equal(change.time, 1.44);
});

test('preserve a nonfirst choice, per-study settings, pause and explicit overrides', () => {
  const link =
    'file:///tmp/options.html#line-chase?level=88&seconds=2.4&set=bar-race,line-chase&tune=40x5.5,88x2.4&beat=2';
  const selected = lib.selection(link);
  assert.deepEqual(lib.selection(selected.fragment), selected);
  assert.equal(selected.id, 'line-chase');
  assert.equal(selected.tuning['bar-race'].seconds, 5.5);
  const result = invoke(['show', link, '--fps', '24']);
  assert.equal(result.items[1].seconds, 2.4);
  assert.equal(result.items[0].level, 40);
  assert.equal(result.selection.beat, 2);
  const scrub = lib.selection(link, { at: 1.4 });
  assert.equal(scrub.beat, 0);
  assert.equal(scrub.at, 1.4);
  assert.equal(lib.selection(scrub.fragment, { beat: 1 }).at, null);
  assert.equal(lib.selection(link, { seconds: '2' }).tuning['bar-race'].seconds, 2);
});

test('selection input cannot select unknown code or inject markup', () => {
  for (const bad of [
    '',
    'unknown',
    'constructor',
    '<script>',
    'stagger,<img>',
    'stagger,stagger',
    '#stagger?level=101',
    'stagger?level=1.5',
    'stagger?seconds=2.43',
    'stagger?seconds=9',
    'stagger?level=',
    'stagger?set=dolly-zoom,parallax',
    'stagger?beat=4',
    'stagger?at=7.9',
    'stagger?at=2&beat=1',
    'stagger?tune=45x4,60x3',
    'stagger?set=stagger,parallax&tune=45x4,60x8',
    'stagger?seconds=NaN',
    all
      .slice(0, 13)
      .map((s) => s.id)
      .join(','),
  ]) {
    assert.throws(() => lib.selection(bad), undefined, bad);
  }
  const injected = lib.selection('not-a-real-address#stagger?suggest=%3Cscript%3E');
  assert.equal(injected.fragment, '#stagger?level=60&seconds=3.6');
  assert.throws(() => lib.brief('stagger', {}, 0));
  assert.throws(() => lib.path('bad-path'));
  assert.throws(() => lib.requireId('__proto__'));
});

test('CLI works away from the checkout, writes one portable file and never overwrites', () => {
  const dir = mkdtempSync(join(tmpdir(), 'motion-test-'));
  try {
    assert.equal(invoke(['list', '--new']).count, 100);
    assert.equal(invoke(['map', '--family', 'Type']).Type.length, 10);
    assert.equal(
      invoke(['find', 'keep a speaker still while the room stretches']).results[0].id,
      'dolly-zoom',
    );
    assert.equal(invoke(['find', 'qqxxyyzz']).count, 0);
    assert.equal(invoke(['related', 'pleated-halo']).results.length, 3);
    const out = join(dir, 'some options.html');
    const r = invoke([
      'preview',
      '--path',
      'logo-entrance',
      '--seconds',
      '4',
      '--level',
      '45',
      '--beat',
      '3',
      '--out',
      out,
    ]);
    assert.equal(r.items.length, 5);
    assert.equal(r.selection.id, 'grid-lockup');
    assert(readFileSync(out, 'utf8').includes('grid-lockup?level=45&seconds=4'));
    const second = invoke(['preview', '--like', 'pleated-halo', '--out', join(dir, 'related.html')]);
    assert(!second.selection.ids.includes('pleated-halo'));
    const query = invoke([
      'preview',
      '--query',
      'angular needle on a speedometer',
      '--out',
      join(dir, 'query.html'),
    ]);
    assert.equal(query.selection.id, 'speed-gauge');
    const trap = join(dir, 'input.html');
    writeFileSync(trap, 'untouched');
    for (const args of [
      ['preview', 'stagger', '--out', trap],
      ['preview', 'missing', '--out', out],
      ['preview', 'stagger', '--out', join(dir, 'bad.txt')],
      ['preview', 'stagger', '--query', 'jump', '--out', out],
      ['find', 'test', '--limit', '14'],
      ['find', 'test', '--family', 'no-such-family'],
      ['gif', 'parallax,stagger', '--out', join(dir, 'no.gif')],
      ['show', 'stagger', '--fps', '0'],
    ]) {
      assert(invoke(args, false).error);
    }
    assert.equal(readFileSync(trap, 'utf8'), 'untouched');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a linked skill directory runs the CLI exactly like its real path', () => {
  const folder = mkdtempSync(join(tmpdir(), 'motion-link-'));
  try {
    const alias = join(folder, 'Linked Skill');
    const skill = fileURLToPath(new URL('../../skills/motion-studies/', import.meta.url));
    symlinkSync(skill, alias, process.platform === 'win32' ? 'junction' : 'dir');
    const args = ['show', '#dolly-zoom?level=51&seconds=3&beat=2', '--fps', '24'];
    const res = spawnSync(process.execPath, [join(alias, 'scripts', 'motion.mjs'), ...args, '--json'], {
      cwd: folder,
      encoding: 'utf8',
      timeout: 15000,
    });
    assert.equal(res.status, 0, res.stderr);
    assert.deepEqual(JSON.parse(res.stdout), invoke(args));
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

test('search regression suite and unrelated queries', () => {
  const queries = JSON.parse(readFileSync(new URL('./requests.json', import.meta.url), 'utf8'));
  for (const r of queries) {
    const ids = lib.search(r.query, { limit: 3 }).map((s) => s.id);
    if (r.accept.length)
      assert(
        ids.some((id) => r.accept.includes(id)),
        r.query,
      );
    else assert.deepEqual(ids, [], r.query);
  }
  const saved = new Set(['rack-focus', 'parallax']);
  assert.deepEqual(
    lib
      .search('', { ids: saved })
      .map((s) => s.id)
      .sort(),
    ['parallax', 'rack-focus'],
  );
});
