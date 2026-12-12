// The website and the offline skill use this exact same, local index.
export function makeFinder(cuts, techniques, concepts) {
  const words = (s) =>
    s
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[’']/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const stop = new Set(
    (
      'a an the me want i im my we were our it its they that those of with in using at than by as more how much would like ' +
      'should all do does get give can to for and or into where be from this these their about when then while so have what need ' +
      'add create make making let see show showing find give put take keep feel look go use some just example examples bunch really please help each itself visually every individual any also thing something onto feels nicer come bring whats everything'
    ).split(' '),
  );
  const groups = [
    'actual real live',
    'after finished final polished',
    'animated animation animating animate motion movement moving moves move shift travel',
    'arrangement arrange arranged layout organize organised organized',
    'assemble assembly assembling form forming',
    'background backdrop scenery environment location setting',
    'beat beats rhythm rhythmic tempo',
    'before original initial',
    'blur blurry blurred defocus defocused',
    'build builds building buildup',
    'chart graph diagram plot',
    'chat conversation thread messaging',
    'code coding developer programming',
    'collection gallery wall',
    'cursor pointer mouse',
    'curve curved arc',
    'cut cuts cutting edits splice',
    'cycle rotate rotation rotating spin spins turning turn',
    'dashboard workspace',
    'desktop computer laptop notebook',
    'drawing draw draws drawn sketch sketched',
    'end finish ending closeout closing outro',
    'expand expanding unfold extend',
    'explode exploding exploded disassemble disassembly',
    'export download savefile',
    'fast rapid fastpaced snappier rush speed quick quickly faster energetic snappy swift accelerate fastest quickest',
    'fastforward ramp ramping',
    'favorite favourite',
    'feature features capability capabilities function functions',
    'fly flying tunnel',
    'fonts font typefaces typeface',
    'gestures gesture swipe swipeable',
    'glide slide slides sliding',
    'glow glowing luminous neon',
    'graphic graphics',
    'grid spreadsheet table rows cells sheets excel',
    'handwriting write writing handwritten writes written',
    'headline heading title',
    'hide disappear conceal seamless invisible hides hidden maskcut',
    'highlight highlighting highlighted highlights accent emphasize emphasise',
    'large enlarge bigger magnify magnifier magnification',
    'letter lettering letters',
    'line lines',
    'logo logos wordmark mark',
    'message textmessage',
    'mobile phone smartphone handset',
    'multiple many several lots bunch various different',
    'music musical song soundtrack',
    'now new',
    'number numbers numeric digits digit',
    'outdated old previous vintage retro',
    'output outcome result results',
    'person character performer actor',
    'pieces parts component components',
    'press clicking click clicks tap tapping',
    'preview thumbnail',
    'problem pain mess messy chaos chaotic clutter overwhelming overwhelmed frustration busy',
    'reveal reveals revealing unveil uncover expose appear appears appearing enter enters arrive arrives',
    'roll rolling scroll scrolling',
    'same repeating repeat repeated',
    'saved save saves saving savings reduced reduction reduce less eliminating eliminate',
    'separate remove splitapart detach',
    'shake shaking vibrate',
    'shape shapes silhouette',
    'showcase demonstrate demonstrating explain demo walkthrough demonstration explainer',
    'sits sit placement position placed',
    'software app apps application applications',
    'speaker presenter interview',
    'stick fixed stays stay stationary static locked anchored pinned still steady',
    'stuff things options choices',
    'swells swelling swell crescendo',
    'switch swap replacing replace changing change changes changed',
    'sync synced synchronise synchronize synchronizing timing',
    'ticket receipt invoice',
    'time hours seconds minutes',
    'transcript transcription transcribing transcribe captions subtitles',
    'two dual double pair',
    'typewriter typing typed type',
    'ui interface',
    'visible clearly readable legible visibility read readability obvious clearer noticeable better',
    'voice audio sound voices speech speaking spoken dictation',
    'watch watching attention curiosity hook opener opening intro introduction grabbing introducing',
    'wide wider widen widening surroundings',
    'wipe wipes wiping',
    'words wording word',
    'zoom zooming zooms closer closeup punchin',
    'zoomout pullback',
  ];
  const aliases = new Map();
  for (const group of groups) {
    const parts = group.split(' ');
    for (const part of parts) aliases.set(part, parts[0]);
  }
  const tokens = (s) => [
    ...new Set(
      words(s)
        .replace(/\bturn (.+?) into\b/g, '$1')
        .replace(/\bbring (.+?) to life\b/g, 'animate $1')
        .replace(
          /\b(?:words? (?:one (?:at a time|by one)|by word)|one word at a time)\b/g,
          'sequential wholeword word',
        )
        .replace(
          /\b(?:letters? (?:one (?:at a time|by one)|by letter)|one letter at a time)\b/g,
          'sequential letter',
        )
        .replace(/\b(?:come|coming|fall|falling|pull) apart\b/g, 'explode')
        .replace(/\b(?:one (?:at a time|by one)|individually)\b/g, 'sequential')
        .replace(/\bzoom out\b|\bpull (?:back|out)\b/g, 'pullback')
        .replace(/\b(?:zoom in|push in|punch in)\b/g, 'punchin')
        .replace(/\b(?:full screen|fullscreen)\b/g, 'fullscreen')
        .replace(/\b(?:side by side|split screen)\b/g, 'splitscreen')
        .replace(/\b(?:talking head|talking heads)\b/g, 'presenter')
        .replace(/\b(?:sound wave|audio wave|voice wave|wave form)\b/g, 'waveform')
        .replace(/\b(?:use cases?|scenarios?)\b/g, 'usecase')
        .replace(
          /\b(?:attention grabbing|scroll stopping|stop scrolling|stop the scroll|pattern interrupt)\b/g,
          'hook',
        )
        .replace(/\b(?:a lot of|lots of|a bunch of)\b/g, 'many')
        .split(' ')
        .filter((w) => w && !stop.has(w))
        .map((w) => aliases.get(w) ?? (w.length > 4 ? w.replace(/s$/, '') : w)),
    ),
  ];
  const frequency = new Map();
  const docs = cuts.map((c, i) => {
    const fields = new Map();
    const add = (s, v) => {
      for (const word of tokens(s || '')) fields.set(word, Math.max(fields.get(word) || 0, v));
    };
    const labels = [c.title, c.company, c.product, ...(c.tags || []).map((k) => techniques[k].name)].filter(
      Boolean,
    );
    // Descriptions of the technique can supplement the shot. Props from reusable prompts cannot.
    for (const k of c.tags || []) add(techniques[k].searchTerms, 0.69);
    add(c.notice, 0.68);
    add(c.description, 0.77);
    add(c.goal, 0.85);
    add(c.category, 0.75);
    add(concepts[c.id], 1.12);
    add(c.product, 0.84);
    add((c.tags || []).map((k) => techniques[k].name).join(' '), 1.12);
    add(c.title, 1.16);
    add(c.company, 0.85);
    for (const w of fields.keys()) frequency.set(w, (frequency.get(w) || 0) + 1);
    return { c, i, fields, labels: labels.map(words), intent: tokens(concepts[c.id] || '') };
  });
  const weight = (w) => Math.log(1 + cuts.length / (1 + (frequency.get(w) || 0)));
  return (query = '', { tab = 'all', filter = '', saved = new Set() } = {}) => {
    const plain = words(query),
      parts = tokens(query);
    const matches = [];
    const sum = parts.reduce((n, w) => n + weight(w), 0) || 1;
    const company = docs.find((d) => d.c.company && words(d.c.company) === plain)?.c.company;
    for (const { c, i, fields, labels, intent } of docs) {
      const launch = !!c.video;
      if ((tab === 'studio' && launch) || (tab === 'saved' && !saved.has(c.id))) continue;
      if (filter && !(c.tags || [c.id]).includes(filter)) continue;
      if (tab === 'all' && !launch && (!plain || filter)) continue;
      if (!plain) {
        matches.push({ i, score: 0 });
        continue;
      }
      if (company && c.company !== company) continue;
      const exact = labels.includes(plain);
      if (!parts.length && !exact) continue;
      let raw = 0,
        hits = 0,
        coverage = 0;
      for (const w of parts) {
        let v = fields.get(w) || 0;
        if (!v && w.length >= 3 && w === parts.at(-1)) {
          for (const [term, value] of fields) if (term.startsWith(w)) v = Math.max(v, value * 0.7);
        }
        if (v) {
          hits++;
          coverage += weight(w);
          raw += weight(w) * v;
        }
      }
      if (!exact && (hits < Math.min(2, parts.length) || coverage / sum < 0.52)) continue;
      const linked = parts
        .slice(1)
        .filter(
          (w, j) =>
            intent.includes(w) &&
            intent.indexOf(w) === intent.indexOf(parts[j]) + 1 &&
            intent.includes(parts[j]),
        ).length;
      const brand = c.company && (' ' + plain + ' ').includes(' ' + words(c.company) + ' ');
      const score =
        (exact ? 4 : 0) +
        (brand ? 0.32 : 0) +
        0.18 * linked +
        raw / sum +
        (hits === parts.length ? 0.3 : 0) +
        (launch ? 0.06 : 0);
      matches.push({ i, score });
    }
    matches.sort((a, b) => b.score - a.score || a.i - b.i);
    if (tab === 'all' && plain && matches.some((m) => cuts[m.i].video)) {
      // Keep real films first when they fit. A much stronger original example can still surface.
      const first = matches.find((m) => cuts[m.i].video);
      return matches.filter((m) => cuts[m.i].video || m.score > first.score + 0.1).map((m) => m.i);
    }
    return matches.map((m) => m.i);
  };
}
