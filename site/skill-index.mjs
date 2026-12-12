import { readFile, writeFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
const { pairs } = JSON.parse(await readFile(new URL('./dist/library.json', import.meta.url)));
const index = pairs.map(({ id, category, question, cue, options }) => ({
  id,
  category,
  question,
  cue,
  url: 'http://127.0.0.1:8080/comparisons/' + id + '/',
  options: options.map(({ name, label, prompt }, i) => ({
    key: i ? 'B' : 'A',
    name,
    label: label || name,
    prompt,
  })),
}));
const output = new URL('../skills/video-vocab/references/web-comparisons.json', import.meta.url);
const contents = JSON.stringify(index, null, 2) + '\n';
if (process.argv.includes('--check'))
  assert.equal(
    await readFile(output, 'utf8'),
    contents,
    'Rebuild the skill index with node site/skill-index.mjs',
  );
else await writeFile(output, contents);
