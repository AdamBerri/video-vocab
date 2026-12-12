import { resources } from './resources.mjs';
import { readFile, writeFile, mkdir, copyFile, cp } from 'node:fs/promises';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = dirname(fileURLToPath(import.meta.url));
const repo = resolve(site, '..');
const references = join(repo, 'skills', 'video-vocab', 'references');
const output = resolve(process.argv[2] || join(site, 'dist'));
const publicURL = (process.argv[3] || 'http://127.0.0.1:8080').replace(/\/$/, '');
const json = async (path) => JSON.parse(await readFile(path, 'utf8'));
const slug = (value) =>
  value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const catalog = await json(join(references, 'catalog.json'));
const earlier = await json(join(references, 'marketing-animation-vocabulary.json'));
const later = await json(join(references, 'video-production-vocabulary.json'));
const studio = await json(join(references, 'studio-vocabulary.json'));
const reading = await json(join(references, 'further-reading.json'));
const scenes = new Map(
  (await readFile(join(site, 'scenes.tsv'), 'utf8'))
    .trim()
    .split('\n')
    .map((line) => {
      const [name, scene, cue] = line.split('|');
      return [name, { scene, cue }];
    }),
);
const categories = {
  'Animation looks': 'Animation',
  'Animation and timing': 'Animation',
  'Motion accents and transitions': 'Animation',
  'Shape animation and compositing': 'Animation',
  'Hooks and ad structure': 'Ads & social',
  'Proof and product storytelling': 'Ads & social',
  'Software demos and UI motion': 'UI & demos',
  'Typography, overlays, and branding': 'Type & branding',
  'Product animation and packshots': 'Product & lighting',
  'Product lighting and materials': 'Product & lighting',
  'Compositing and finishing': 'Finishing',
  'Preproduction and review': 'Production',
  'Ad versions and delivery': 'Production',
  'Designing sound accents': 'Sound',
  'AI video diagnosis': 'AI video fixes',
  'AI video direction': 'AI video fixes',
};
const featured = [
  'Exploded view',
  'Visual hook',
  'Kinetic typography',
  '2.5D parallax',
  'Container transform',
  'Foreground wipe',
  'Logo drift',
  'Colorway swap',
  'Speed ramp',
  'Contact shadow',
  'Animated collage',
  'Split-screen proof',
];
const terms = [...earlier.terms, ...later.entries]
  .filter((row) => row.included)
  .map((row) => {
    const scene = scenes.get(row.term),
      category = categories[row.section];
    if (!scene || !category) throw Error('Missing preview or category for ' + row.term);
    return {
      id: slug(row.term),
      name: row.term,
      section: row.section,
      category,
      definition: row.definition,
      prompt: row.prompt_example,
      source: row.source.url,
      ...scene,
    };
  });
const order = (category) =>
  category === 'Animation'
    ? 0
    : category === 'Ads & social'
      ? 1
      : category === 'Product & lighting'
        ? 2
        : 3;
terms.sort((a, b) => {
  const ai = featured.indexOf(a.name),
    bi = featured.indexOf(b.name);
  if (ai >= 0 || bi >= 0) return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
  return order(a.category) - order(b.category) || a.name.localeCompare(b.name);
});
if (new Set(terms.map((term) => term.id)).size !== terms.length || terms.length !== scenes.size)
  throw Error('Preview count or URL conflict.');

for (const line of (await readFile(join(site, 'camera.tsv'), 'utf8')).trim().split('\n')) {
  const [name, mode, definition, prompt, cue] = line.split('|');
  terms.push({
    id: slug(name),
    name,
    section: 'Camera and framing',
    category: 'Camera',
    definition,
    prompt,
    cue,
    scene: 'paired:' + mode,
    source: 'https://www.studiobinder.com/blog/types-of-camera-shots-angles-in-film/',
  });
}
for (const { jev, editorialReason, ...row } of studio.terms) {
  if (!jev.pass) throw Error('Unreviewed prompt: ' + row.name);
  terms.push({ ...row, id: slug(row.name) });
}
const pan = catalog.comparisons.find((x) => x.id === 'flat-pan-parallax').terms[0];
terms.push({
  id: pan.id,
  name: pan.name,
  category: 'Camera',
  section: 'Camera and framing',
  scene: 'studio:flat',
  definition: pan.meaning,
  cue: 'Watch the gap between the fern and the bottle.',
  prompt:
    'Slide the whole still 52 px to the left, keeping the fern, bottle and backdrop locked together. Ease to a stop without zooming.',
  source: catalog.sources[pan.source].url,
});
for (const term of terms) {
  term.reading = reading[term.name] || [];
  if (
    term.category === 'Camera' &&
    term.reading.length &&
    term.source.endsWith('/types-of-camera-shots-angles-in-film/')
  ) {
    term.source = term.reading[0].url;
    term.reading = term.reading.slice(1);
  }
  if (term.name === '2.5D parallax') {
    term.scene = 'studio:parallax';
    term.prompt =
      'Split the still into three layers. Slide the fern left 104 px, the bottle 52 px and the backdrop 15 px over the same interval. Keep the label sharp and the shadow attached.';
  }
}
if (new Set(terms.map((term) => term.id)).size !== terms.length) throw Error('Duplicate term URL.');

await mkdir(join(output, 'media'), { recursive: true });
const existingPairs = await Promise.all(
  catalog.comparisons.map(async (row) => {
    const { id, category, question, cue } = row;
    const preview = '/media/' + id + '.mp4',
      poster = '/media/' + id + '.jpg';
    for (const file of [preview, poster])
      await copyFile(join(repo, 'mcp', file.slice(1)), join(output, file.slice(1)));
    const pair = {
      id,
      category,
      question,
      cue,
      preview,
      poster,
      options: row.terms.map(({ name, prompt }) => ({ name, prompt })),
    };
    if (row.listen) {
      const name = id + '-audio.mp4';
      await copyFile(join(repo, 'skills', 'video-vocab', row.listen), join(output, 'media', name));
      pair.listen = '/media/' + name;
    }
    return pair;
  }),
);
const prompts = new Map([
  ...catalog.comparisons.flatMap((row) => row.terms.map((term) => [term.name, term.prompt])),
  ...terms.map((term) => [term.name, term.prompt]),
  ['Hard cut', 'Switch directly from the opening shot to the product shot on the next frame.'],
  [
    'Timing',
    'Let the stamp land once and keep the surrounding frame steady so the contact reads clearly.',
  ],
  [
    'Scale transform',
    'Scale the whole label and its type together while holding the anchor at the center.',
  ],
]);
const newPairs = (await readFile(join(site, 'comparisons.tsv'), 'utf8'))
  .trim()
  .split('\n')
  .map((line) => {
    const [id, category, question, cue, ...variants] = line.split('|');
    const options = variants.map((variant) => {
      const [name, label, scene] = variant.split('~'),
        prompt = prompts.get(name);
      if (!prompt || !scene || !label) throw Error('Invalid comparison option: ' + variant);
      return { name, label, scene, prompt };
    });
    if (options.length !== 2) throw Error('A comparison needs two options: ' + id);
    return { id, category, question, cue, options };
  });
const comparisonIds = new Set(newPairs.map((pair) => pair.id));
if (comparisonIds.size !== newPairs.length) throw Error('Duplicate comparison URL.');
const ordered = [
  ...newPairs,
  ...studio.pairs,
  ...existingPairs.filter((pair) => !comparisonIds.has(pair.id)),
];
const first = [
  'flat-pan-parallax',
  'temperature',
  'orbit',
  'circle',
  'placement',
  'spring',
  'glow',
  'hidden-cut',
  'stereo',
  'space',
  'tone',
  'easing',
  'tiles',
  'guides',
  'key',
  'swing',
];
const pairs = [
  ...first.map((id) => ordered.find((p) => p.id === id)),
  ...ordered.filter((p) => !first.includes(p.id)),
];
if (new Set(pairs.map((pair) => pair.id)).size !== pairs.length) throw Error('Duplicate comparison URL');
for (const pair of pairs) {
  for (const option of pair.options) {
    if (option.scene === 'paired:parallax' || option.scene === 'paired:flat')
      option.scene = option.scene.replace('paired:', 'studio:');
  }
}
Object.assign(pairs[0], {
  question: 'Give this still some depth.',
  cue: 'Watch the gap between the fern and the bottle.',
});
Object.assign(pairs[0].options[0], {
  label: 'Move the image as one.',
  prompt: terms.find((t) => t.id === pan.id).prompt,
});
Object.assign(pairs[0].options[1], {
  label: 'Move near layers faster.',
  prompt: terms.find((t) => t.name === '2.5D parallax').prompt,
});
for (const pair of pairs) {
  if (
    !pair.id ||
    pair.options.length !== 2 ||
    !pair.options.every((v) => v.prompt && (v.scene || pair.preview))
  )
    throw Error('Incomplete comparison: ' + pair.id);
}
const notes = await json(join(site, 'edit-notes.json'));
const canonical = new Map(catalog.comparisons.map((entry) => [entry.id, entry]));
for (const pair of pairs) {
  const entry = canonical.get(pair.id);
  pair.example = entry?.example || pair.question;
  if (pair.preview) {
    pair.options.forEach((option, i) => (option.label = entry.terms[i].label));
  }
}
pairs[0].example = 'Make this photo feel deeper';
const ids = new Set(pairs.map((row) => row.id));
if (notes.some((n) => !ids.has(n.id))) throw Error('Unmapped editing note');
await cp(join(site, 'studio'), join(output, 'studio'), { recursive: true });

for (const name of [
  'app.js',
  'resources.js',
  'finder.mjs',
  'workbench.css',
  'studio.js',
  'sound.js',
  'icons.js',
  'art.js',
  'moves.js',
  'stories.js',
  'finish.js',
  'diagnose.js',
  'paired.js',
  'style.css',
  'share.png',
  'favicon.png',
]) {
  await copyFile(join(site, name), join(output, name));
}
await cp(join(site, 'fonts'), join(output, 'fonts'), { recursive: true });
const page = (await readFile(join(site, 'index.html'), 'utf8')).replaceAll('__SITE_URL__', publicURL);
const encode = (value) =>
  value.replace(
    /[&<>"']/g,
    (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s],
  );
const sitemap = [publicURL + '/'];
await resources({ site, output, references, catalog, terms, page, publicURL, sitemap, encode });
await writeFile(
  join(output, 'index.html'),
  page.replace('</head>', '<link rel="canonical" href="' + publicURL + '/"></head>'),
);

for (const [base, entries] of [
  ['terms', terms],
  ['comparisons', pairs],
]) {
  for (const entry of entries) {
    const path = join(output, base, entry.id);
    const title =
      (entry.name || entry.options.map((option) => option.name).join(' vs. ')) + ' · Video Vocab';
    const description = entry.definition || entry.question;
    const link = publicURL + '/' + base + '/' + entry.id + '/';
    sitemap.push(link);
    const accessible =
      '<article><h1>' +
      encode(title) +
      '</h1><p>' +
      encode(description) +
      '</p>' +
      (entry.options || [entry])
        .map((v) => '<h2>' + encode(v.name) + '</h2><p>' + encode(v.prompt) + '</p>')
        .join('') +
      '<a href="/">Video Vocab</a></article>';
    const html = page
      .replace('<noscript>', '<noscript>' + accessible)
      .replace(/<title>[^<]+<\/title>/, '<title>' + encode(title) + '</title>')
      .replace(
        /(<meta (?:property="og:title"|name="twitter:title") content=")[^"]+/,
        (_, start) => start + encode(title),
      )
      .replace(
        /(<meta (?:property="og:description"|name="description") content=")[^"]+/g,
        (_, start) => start + encode(description),
      )
      .replace(/(<meta property="og:url" content=")[^"]+/, (_, start) => start + encode(link))
      .replace('</head>', '<link rel="canonical" href="' + encode(link) + '">\n</head>');
    await mkdir(path, { recursive: true });
    await writeFile(join(path, 'index.html'), html);
  }
}
await writeFile(join(output, 'library.json'), JSON.stringify({ terms, pairs, notes }) + '\n');
console.log('Built ' + terms.length + ' terms and ' + pairs.length + ' comparisons in ' + output);
await writeFile(
  join(output, 'sitemap.xml'),
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    sitemap.map((u) => '<url><loc>' + encode(u) + '</loc></url>').join('') +
    '</urlset>',
);
await writeFile(
  join(output, 'robots.txt'),
  'User-agent: *\nAllow: /\nSitemap: ' + publicURL + '/sitemap.xml\n',
);
