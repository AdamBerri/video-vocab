import { readFile } from 'node:fs/promises';

const fromHere = (p) => new URL(p, import.meta.url);

let cachedCorpus = null;

export async function loadHypeCorpus() {
  if (cachedCorpus) return cachedCorpus;
  const [launches, techniques, research, games] = await Promise.all([
    readFile(fromHere('../skills/hype-cuts/launches.json'), 'utf8').then(JSON.parse),
    readFile(fromHere('../skills/hype-cuts/techniques.json'), 'utf8').then(JSON.parse),
    readFile(fromHere('../skills/hype-cuts/research.json'), 'utf8').then(JSON.parse),
    readFile(fromHere('../skills/hype-cuts/game-openings.json'), 'utf8').then(JSON.parse),
  ]);
  const lessons = (research.lessons || []).map((lesson) => {
    const src = launches.find((l) => l.id === lesson.shot) || {};
    return { ...src, ...lesson, kind: 'research' };
  });
  const gameItems = (games.lessons || []).map((g) => ({
    ...g,
    company: g.game,
    product: 'Launch trailer',
    tags: g.tags || [],
    kind: 'game',
  }));
  const launchItems = launches.map((l) => ({ ...l, kind: 'launch' }));
  cachedCorpus = {
    launches: launchItems,
    research: lessons,
    games: gameItems,
    techniques,
    all: [...launchItems, ...gameItems, ...lessons],
  };
  return cachedCorpus;
}

export async function searchHypeCuts({ query = '', tag = '', kind = 'all', limit = 8 } = {}) {
  const corpus = await loadHypeCorpus();
  const pool = kind === 'launch' ? corpus.launches
    : kind === 'game' ? corpus.games
    : kind === 'research' ? corpus.research
    : corpus.all;
  const q = String(query || '').trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];
  const t = String(tag || '').trim().toLowerCase();
  const max = Math.max(1, Math.min(25, Number(limit) || 8));

  const scored = [];
  for (const item of pool) {
    const itemTags = (item.tags || []).map((x) => String(x).toLowerCase());
    if (t && !itemTags.includes(t)) continue;
    const hay = [
      item.id, item.title, item.company, item.product, item.category,
      item.technique, item.description, item.prompt, item.finding, ...itemTags,
    ].filter(Boolean).join(' ').toLowerCase();
    let score = 0;
    if (!terms.length) {
      score = 1;
    } else {
      for (const term of terms) {
        if (hay.includes(term)) score += 2;
        if ((item.title || '').toLowerCase().includes(term)) score += 3;
        if ((item.company || '').toLowerCase().includes(term)) score += 3;
        if (itemTags.includes(term)) score += 4;
      }
      if (score === 0) continue;
    }
    scored.push({ score, item });
  }
  scored.sort((a, b) => b.score - a.score);
  return {
    total_corpus: { launches: corpus.launches.length, games: corpus.games.length, research: corpus.research.length },
    matches: scored.slice(0, max).map(({ item }) => ({
      id: item.id,
      kind: item.kind,
      title: item.title,
      company: item.company,
      product: item.product || '',
      start: item.start,
      end: item.end,
      inspect: item.inspect,
      tags: item.tags || [],
      prompt: item.prompt,
      source: item.source,
    })),
  };
}

export async function getHypeShot(id) {
  const corpus = await loadHypeCorpus();
  const needle = String(id || '').trim();
  return corpus.all.find((item) => item.id === needle) || null;
}
