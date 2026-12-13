import { readFile, writeFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const data = async (f) => JSON.parse(await readFile('../skills/hype-cuts/' + f + '.json', 'utf8'));
const rows = await data('launches'),
  tags = await data('techniques');
const sections = [...new Set(rows.map((c) => c.category))].sort();
const time = (n) => n.toFixed(2);
const film = (c) => '[' + c.company + ' · ' + c.product + '](' + c.release + ')';
const save = async (name, lines) => {
  const content = lines.join('\n').trimEnd() + '\n';
  if (process.argv.includes('--check'))
    assert.equal(
      content,
      await readFile(name, 'utf8'),
      'Refresh the indexes with node hype/index-launches.mjs',
    );
  else await writeFile(name, content);
};
const list = [
  '# Launch index',
  '',
  '**' + rows.length + ' software launches** · [Shot prompts](SHOT-PROMPTS.md) · [Animation examples](../examples/README.md)',
  '',
  'Select a move for its shot prompt or open the film to see it in context. The bold number marks the detail to inspect. All times are seconds from the beginning of the film. Follow a tag to get its prompt and other examples.',
  '',
  '[Research](RESEARCH.md) · [Technique prompts](TECHNIQUES.md) · [Player setup](../README.md#play-it) · [Machine-readable data](../skills/hype-cuts/launches.json) · [Selection method](../docs/film-library.md#how-the-launches-were-selected)',
  '',
  sections.map((s) => '[' + s + '](#' + s.toLowerCase() + ')').join(' · '),
];
for (const s of sections) {
  list.push(
    '',
    '## ' + s,
    '',
    'Move and tags | Film | In · inspect · out | What to watch',
    '---|---|---|---',
  );
  for (const c of rows.filter((c) => c.category === s)) {
    const labels = c.tags.map((id) => '[' + tags[id].name + '](TECHNIQUES.md#' + id + ')').join(' · ');
    const product = c.productUrl ? ' · [Product](' + c.productUrl + ')' : '';
    list.push(
      '[' + c.title + '](SHOT-PROMPTS.md#' + c.id + ')' +
        '<br>' +
        labels +
        ' | ' +
        film(c) +
        ' · [Post](' +
        c.source +
        ')' +
        product +
        ' | ' +
        time(c.start) +
        ' · **' +
        time(c.inspect) +
        '** · ' +
        time(c.end) +
        ' | ' +
        c.notice,
    );
  }
}
await save('LAUNCHES.md', list);

const prompts = [
  '# Launch shot prompts',
  '',
  'Choose a move, open its source film and pause at the marked second. Each block ends with a direction you can adapt to your product.',
  '',
  '[Browse launches](LAUNCHES.md) · [Technique prompts](TECHNIQUES.md) · [All demos](../examples/README.md)',
  '',
  sections.map((s) => '[' + s + '](#' + s.toLowerCase() + ')').join(' · '),
];
for (const section of sections) {
  prompts.push('', '## ' + section);
  for (const c of rows.filter((c) => c.category === section)) {
    prompts.push(
      '',
      '<a id="' + c.id + '"></a>',
      '',
      '### ' + c.title,
      '',
      film(c) + ' · ' + time(c.start) + '–' + time(c.end) + 's · [Original post](' + c.source + ')',
      '',
      c.description,
      '',
      '**At ' + time(c.inspect) + 's** ' + c.notice,
      '',
      '> ' + c.prompt,
      '',
      c.tags.map((id) => '[' + tags[id].name + '](TECHNIQUES.md#' + id + ')').join(' · '),
    );
  }
}
await save('SHOT-PROMPTS.md', prompts);
const index = [
  '# Technique prompts',
  '',
  'Each tag connects a reusable direction to a specific moment in a launch. Times are seconds into the film. Replace the sample subject and wording with your own.',
  '',
  '[Research](RESEARCH.md) · [All launches](LAUNCHES.md) · [Prompt data](../skills/hype-cuts/techniques.json) · [Tag review](tag-review.json)',
];
for (const [id, tag] of Object.entries(tags).sort(([, a], [, b]) => a.name.localeCompare(b.name))) {
  index.push(
    '',
    '<a id="' + id + '"></a>',
    '',
    '## ' + tag.name,
    '',
    tag.definition,
    '',
    '> ' + tag.prompt,
    '',
  );
  if (tag.studio) index.push('**Studio variation**', '', '> ' + tag.studio, '');
  const refs = rows
    .filter((c) => c.tags.includes(id))
    .map((c) => '[' + c.company + ' · ' + c.title + ' · ' + time(c.inspect) + 's](' + c.release + ')');
  index.push(refs.join(' · '));
}
await save('TECHNIQUES.md', index);

const { papers, lessons } = await data('research');
const films = new Map(rows.map((c) => [c.id, c]));
const topics = [...new Set(lessons.map((l) => l.category))].sort();
const research = [
  '# Research for launch edits',
  '',
  '**' +
    lessons.length +
    ' techniques · ' +
    new Set(lessons.map((l) => l.shot)).size +
    ' launch films · ' +
    Object.keys(papers).length +
    ' academic sources**',
  '',
  'Choose a topic, open the film and pause at the bold time. All times are seconds from the start of the source film. Each block separates the visible action, the research finding and a direction to try in your own edit.',
  '',
  '[Coverage audit](COVERAGE.md) · [Player setup](../README.md#play-it) · [Launch index](LAUNCHES.md) · [Research data](../skills/hype-cuts/research.json) · [How we checked the sources](#source-review)',
  '',
  topics.map((t) => '[' + t + '](#' + t.toLowerCase() + ')').join(' · '),
];
for (const topic of topics) {
  const group = lessons.filter((l) => l.category === topic);
  research.push('', '## ' + topic, '', group.map((l) => '[' + l.title + '](#' + l.id + ')').join(' · '));
  for (const l of group) {
    const c = films.get(l.shot),
      p = papers[l.paper];
    research.push(
      '',
      '### ' + l.title,
      '',
      film(c) + ' · ' + time(l.start ?? c.start) + '–' + time(l.end ?? c.end) + 's · [Original post](' + c.source + ')',
      '',
      l.description,
      '',
      '**At ' + time(l.inspect) + 's** ' + l.notice,
      '',
      '**Research**  ' + l.finding,
      '',
      '[' +
        p.title +
        '](' +
        p.url +
        ') · ' +
        p.authors +
        ' (' +
        p.year +
        ') · ' +
        p.type +
        ' · ' +
        l.locator,
      '',
      '> ' + l.prompt,
    );
  }
}
research.push(
  '',
  '## Source review',
  '',
  'The first pass through Context.dev Scholar returned 516 distinct index records across 44 initial searches. A record can be a different version of the same paper. Jev 1.14.0 shortlisted 147 records from titles and snippets. We followed up with focused searches for original texts and related studies. A second pass added 65 separately timed examples. Each has a six-frame-per-second visual review and independent checks for source support and prompt specificity. The reading list includes design taxonomies, reviews, experiments and instructional accounts. The leader-line example uses the indexed abstract of Griffin and Robinson. The remaining lessons draw on passages in the paper texts.',
  '',
  'For each lesson Jev checked the finding against a source passage and rated the editing prompt for specificity. Both scores must reach 0.75. [Questions and scores](research-review.json). These checks assess the written material. The launch examples, titles, timing and prompts are editorial interpretations. The papers do not establish a benefit for a particular launch or an effect on sales.',
);
await save('RESEARCH.md', research);

const gameData = await data('game-openings');
const titles = [
  '# AAA game trailer openings',
  '',
  'Each opening has a cue in the publisher’s launch or release trailer, a related software example and a prompt for adapting the move. Open the game’s Steam page and select the trailer named below. The player starts at the relevant beat, which can follow a rating or studio card.',
  '',
  '[Build the player](../README.md#play-it) · [Source records](../skills/hype-cuts/game-openings.json) · [Review scores](game-review.json) · [Method](#how-we-selected-openings)',
  '',
  gameData.lessons.map(g=>'['+g.game+'](#'+g.id+')').join(' · ')
];
for (const g of gameData.lessons) {
  const related = lessons.find(l=>l.id===g.saas);
  const p=gameData.papers[g.paper]??papers[g.paper];
  titles.push('', '<a id="'+g.id+'"></a>', '', '## '+g.game+' · '+g.title, '',
    '['+g.game+']('+g.source+') · '+g.trailer+' · '+time(g.start)+'–'+time(g.end)+'s',
    '','**'+g.technique+'** · Setup '+time(g.setup)+'s → Payoff '+time(g.inspect)+'s','',g.description,'',g.notice,'',
    'Try it in software with ['+related.title+'](RESEARCH.md#'+related.id+'), '+film(films.get(related.shot))+' at '+time(related.inspect)+'s.',
    '', '> '+g.prompt,'',g.finding+' ['+p.title+']('+p.url+') · '+p.authors+' ('+p.year+') · '+g.locator);
}
titles.push('','## How we selected openings','',
  'We use AAA as an editorial label for major studio releases. We did not estimate production budgets. We used Context.dev to find launch and release trailers on Steam and sampled the first 24 seconds of 34 new candidates at three frames per second. Some Steam titles are internal filenames. Gemini Decision 1 scored 33 openings for composition, visual progression, movement and routine footage. One opening went unscored.',
  '',
  'We inspected 12 short sequences separately. For each one, Gemini Decision 1 had to score the visible action at least 0.75, the cinematic composition at least 0.80 and the usefulness of the technique for a software launch at least 0.55. Jev 1.14.0 had to score both the academic summary and the specificity of the software prompt at least 0.75. Four passed. The pairings are editorial comparisons. These scores do not measure audience response.',
  '',
  'Game footage streams from Steam. Audio can be enabled in the player. This review used silent frame samples. The prompts describe original software shots. The skill and site contain no copies of the trailers.');
await save('GAMES.md',titles);
