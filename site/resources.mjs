import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

export async function resources({
  site,
  output,
  references,
  catalog,
  terms,
  page,
  publicURL,
  sitemap,
  encode,
}) {
  const read = (name) => readFile(join(references, name + '.md'), 'utf8');
  const marketing = (await read('marketing-animation-vocabulary')).split('## Example briefs')[1];
  const production = (await read('video-production-vocabulary')).split('## Briefs you can adapt')[1];
  const fixes = (await read('ai-video-troubleshooting'))
    .split('### Turn vague feedback into a revision')[1]
    .split('## AI video diagnosis')[0];
  const briefs = [
    ...[...marketing.matchAll(/^\*\*([^\n*]+)\.\*\* (.+)$/gm)].map((m) => [m[1], m[2]]),
    ...[...production.matchAll(/^### (.+)\n\n> (.+)$/gm)].map((m) => [m[1], m[2]]),
  ];
  const repairs = [...fixes.matchAll(/^\| “(.+?)” \| (.+?) \|$/gm)].map((m) => [m[1], m[2]]);
  if (briefs.length !== 8 || repairs.length !== 6) throw Error('Review source guide structure');
  const tags = [
    ['visual-hook', 'product-in-use-shot', 'overhead-shot', 'end-card'],
    ['result-first-demo', 'cursor-follow-zoom', 'click-highlight', 'container-transform'],
    ['trim-paths', 'stagger', 'animated-wordmark'],
    ['macro-material-shot', 'exploded-view', 'hero-shot'],
    ['animated-collage', 'cutout-animation', 'line-boil', 'impact-frame'],
    ['style-frame', 'diffusion', 'negative-fill', 'contact-shadow'],
    ['planar-tracking', 'corner-pin', 'holdout-matte', 'screen-replacement'],
    ['hook-variant', 'cutdown', 'textless-master', 'audio-stems'],
  ];
  const symptoms = [
    'logo-drift',
    'background-breathing',
    'ui-morphing',
    'foot-sliding',
    'sliding-contact-shadow',
    'texture-shimmer',
  ];
  const termLink = (id) => {
    const term = terms.find((x) => x.id === id);
    if (!term) throw Error('Unknown guide term ' + id);
    return '<a href="/terms/' + id + '/">' + encode(term.name) + ' ↗</a>';
  };
  const copy = (id, caption) =>
    '<button class="btn primary" data-copy="' +
    id +
    '"><span data-icon="copy"></span>' +
    caption +
    '</button>';
  const buttons = briefs
    .map(
      ([name], i) =>
        '<button data-brief="' +
        i +
        '" aria-pressed="' +
        (i === 0) +
        '"><span>0' +
        (i + 1) +
        '</span>' +
        encode(name) +
        '</button>',
    )
    .join('');
  const panels = briefs
    .map(
      ([title, body], i) =>
        '<article data-panel="' +
        i +
        '" ' +
        (i ? 'hidden' : '') +
        '><span class="cat">Brief 0' +
        (i + 1) +
        '</span><h3>' +
        encode(title) +
        '</h3><p id="brief-body-' +
        i +
        '">' +
        encode(body) +
        '</p><div class="term-index">' +
        tags[i].map(termLink).join('') +
        '</div>' +
        copy('brief-body-' + i, 'Copy brief') +
        '</article>',
    )
    .join('');
  const repairList = repairs
    .map(
      ([note, body], i) =>
        '<details' +
        (i === 0 ? ' open' : '') +
        '><summary>“' +
        encode(note) +
        '”</summary><p id="repair-' +
        i +
        '">' +
        encode(body) +
        '</p><div class="fix-footer">' +
        termLink(symptoms[i]) +
        copy('repair-' + i, 'Copy revision') +
        '</div></details>',
    )
    .join('');
  const inline = catalog.comparisons.map(({ id, example, question, cue, terms, listen }) => ({
    id,
    example,
    question,
    cue,
    terms,
    listen: !!listen,
  }));
  await writeFile(join(output, 'inline.json'), JSON.stringify(inline));
  execFileSync('python3', [join(site, 'package-skill.py'), join(output, 'video-vocab-skill.zip')]);
  const ref = 'https://github.com/AdamBerri/video-vocab/blob/main/skills/video-vocab/references';
  for (const [slug, heading, description] of [
    [
      'skill',
      'Get the agent skill',
      'Download the skill for Codex or Claude Code. Try an inline A/B card and set up the MCP server.',
    ],
    [
      'guides',
      'Briefs and fixes',
      'Eight video briefs, six example revisions and 26 playable AI video diagnosis and direction terms.',
    ],
  ]) {
    const main = (await readFile(join(site, slug + '.html'), 'utf8'))
      .replace(
        '__CHAT_OPTIONS__',
        inline.map((c) => '<option value="' + c.id + '">' + encode(c.example) + '</option>').join(''),
      )
      .replace('__BRIEF_BUTTONS__', buttons)
      .replace('__BRIEFS__', panels)
      .replace('__REPAIRS__', repairList)
      .replace(
        '__FIX_LINKS__',
        terms
          .filter((t) => t.category === 'AI video fixes')
          .map((t) => termLink(t.id))
          .join(''),
      )
      .replaceAll('__REF__', ref);
    const link = publicURL + '/' + slug + '/';
    sitemap.push(link);
    const html = page
      .replace(/<main>[\s\S]*?<\/main>/, () => main)
      .replace(/<dialog[\s\S]*?<\/dialog>/, '')
      .replace('src="/app.js"', 'src="/resources.js"')
      .replace('href="#explore">Skip to the library', 'href="#resources">Skip to content')
      .replace('href="#explore">Library', 'href="/#terms">Library')
      .replace('href="#explore"><span data-icon="save"', 'href="/#saved"><span data-icon="save"')
      .replace('href="#comparisons">Compare', 'href="/">Compare')
      .replace('href="#comparisons">Back', 'href="#resources">Back')
      .replace(/<title>.*?<\/title>/, '<title>' + heading + ' · Video Vocab</title>')
      .replace(
        /(<meta property="og:title" content=")[^"]+/,
        (_, start) => start + heading + ' · Video Vocab',
      )
      .replace(
        /(<meta (?:property="og:description"|name="description") content=")[^"]+/g,
        (_, start) => start + description,
      )
      .replace(/(<meta property="og:url" content=")[^"]+/, (_, start) => start + encode(link))
      .replace('</head>', '<link rel="canonical" href="' + encode(link) + '"></head>');
    await mkdir(join(output, slug), { recursive: true });
    await writeFile(join(output, slug, 'index.html'), html);
  }
}
