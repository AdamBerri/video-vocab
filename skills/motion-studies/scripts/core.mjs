// Shared by the agent CLI, the browser and the local MCP tool. No network or model required.
export function motionLibrary(studies, paths = []) {
  const byId = new Map(studies.map((s) => [s.id, s]));
  const byPath = new Map(paths.map((p) => [p.id, p]));
  const highlights = byPath.get('highlights')?.ids ?? [];
  const opening = [...highlights.map(requireId), ...studies.filter((s) => !highlights.includes(s.id))];
  const base = { level: 60, seconds: 3.6 };
  const clean = (x) =>
    String(x)
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[’']/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const stop = new Set(
    'a about across after am an and any are as at be been but by can choose coming could did do does each edit edits effect effects example examples feels feel find first for from get give goes going have help here how i id idea if in instead into is it its just let lets like look looks made make me motion move moving my need next of on one only or our out please says see shot should show showing someone something than that the their them then there these this to try until use video visualize want was we what while when where which who with would you your animation animations animate animated'.split(
      ' ',
    ),
  );
  const variants = [
    'type typography lettering letters letter characters fonts font words text title headline copy',
    'reveal revealing unveil appear appearance entrance introduce shows emerge',
    'camera lens framing',
    'brand logo logos branding identity wordmark emblem',
    'zoom magnify magnified closer enlarge focusin',
    'spinner spinning spin turn turns rotate rotating rotation',
    'charts chart graphs graph plot',
    'spark sparks dust glitter particles particle dots points specks swarm flecks grains',
    'load loading progress loader',
    'button cta click tap press',
    'cards card tiles tileset tile',
    'flip flipping flips flipped flap flaps',
    'switch swap swapping change replace exchange changing turnsinto',
    'transform morph transforms morphing reshape',
    'depth 3d spatial dimensional perspective',
    'pop snap spring bounce springy overshoot bouncy',
    'transition cut wipe scene',
    'numbers number digits digit metric metrics count counter counting figures',
    'speed quick faster fast rapid accelerate',
    'slow slower slowly decelerate slowdown',
    'glow glowing luminous light lights bright',
    'circle round circular disc disk ring',
    'flowing flow stream streams',
    'liquid fluid water',
    'path route trail line lines trace',
    'distortion distort warped warp bend bending',
    'overlap overlay layered layers layer',
    'interface ui app software dashboard',
    'scroll scrolling scrolls',
    'ripple ripples wave waves',
    'bars bar columns column',
    'together simultaneous synchronize sync',
    'color colors colour colours paint finish',
    'still lock locked fixed stationary static anchored',
    'background backdrop room surroundings behind',
    'image images picture pictures photo photos artwork',
    'vanish disappear fade exit dissolve',
    'data analytics statistic stats',
    'sequence successive cascade delay stagger staggered',
    'code snippet script terminal console',
    'glitch error broken break tear signal',
    'loop looping seamless',
    'shape shapes geometry geometric',
    'slides slide sliding push',
    'transparent glass translucent',
    'explode explosion burst scatter breakup disintegrate shatters shatter disintegration',
    'shimmer shiny metal silver metallic chrome reflection reflective',
    'edge edges rim border outline outlines',
    'orbit orbiting around',
    'fly flying travel through tunnel',
    'speaker presenter subject person',
    'timeline time timing beat rhythm',
    'pin pins marker markers',
    'select selected selection highlight highlights',
    'pan panning track tracking',
    'textile fabric cloth silk',
    'behind back rear',
    'thread threads strand strands filament filaments string strings ribbons ribbon rope',
    'rigid firm hard',
    'climb ascend climbs ascends rises rising lifts',
    'jerk handheld shake rumble vibration tremble wobble jiggle',
    'shimmering glint highlight sparkle glimmer gleam sheen shines shine sweep sweeps gleaming',
    'sudden smash crash abrupt rapidly instantly instant',
    'hidden hide mask obscure conceal occlude cover',
    'arrival landing land lands settle settles settling settled',
    'winning winner winners fastest leads leaderboard leader',
    'coalesce coalesces combine combines form forms converge converges gather gathers collect assemble builds build fuse merge',
    'disassembly disassemble apart separate separate separating disintegrate pieces teardown takeapart explode layers',
    'stages tiers levels stacked layer layerstack',
    'jump jumps bounce bounces hops hopping',
    'changing shifts shifting switches swap switches swaps replaced replaces changes',
    'falling falls falling fallen descend descends downward drops drop tumble tumbles gravity sink',
    'sequential successive successively order domino cascade staggered timeoffset delay',
    'paper print printed poster printout sheet',
    'headset headphones earphones',
    'colored colourful colorful coloured color colour rainbow multicolored colors',
    'wave waves undulation undulates pulse pulsing',
    'complicated complex intricate elaborate',
    'element elements items object objects piece pieces shape shapes parts',
    'switch cut change switches replace transition transition wipe scene',
    'disks circles rounds discs rings circular loop disk disc ring circle hoop',
    'dissolve fade fades disappear disappears vanish dissolves vanishes melting erode consume',
    'glasses transparent clear refraction refract glass crystal prism translucent lens',
    'mountain mountains hills dunes ridges landscape terrain',
    'corrugated fluted grooves reeded flutes ribs ribbed ribbing',
    'vintage analog retro old aged film reel',
    'swatch sample paint colourway colorway finish options',
    'loops looping repeating repeated repeats recursive recurring endless infinite',
    'thick width wide broad chunky',
    'narrow thin fine skinny slim',
    'slack sag sagging droop stretched stretch tension elastic',
    'launch rise start takeoff jump lift',
    'splash liquid splashing droplets drops water fluid',
    'grid gridlines lattice lines mesh wireframe wire',
    'clear reveal uncover unveil appear',
    'side sideways left right horizontal lateral',
    'electric bright neon light glow glowing luminous lit',
    'drawing draw paint trace write draw sketch reveal',
    'point pointer cursor mouse',
    'travel traveling following along trajectory path route line track curve curve',
    'thin sharp fine',
    'push pushes pushed slides slide sliding',
    'closeup zoom closer punch macro magnify close magnified detail',
    'streak smear blur streaks motionblur traces trails trail tracer',
    'photo still flat illustration picture picture frame image',
    'upper above top high',
    'bottom lower below low',
    'snap clicking click clicks flip detents detent',
    'falling tilt knock knockdown collapse tipping',
    'pie donut doughnut total percentage percent',
    'percent percentage percentages',
    'rank ranking ranked rankedlist standings leaderboard race leader leading',
    'ahead surpass overtake pass overtakes',
    'rip tear torn ripped tearing',
    'wire wireframe mesh',
    'traffic visitors audience people users',
    'split splits splitting branch branches branching divide dividing',
    'underlining underline underlined',
    'hot hotspot hotspots heat heatmap',
    'large giant huge big oversized',
    'sideways lateral horizontal',
    'rise upward up rising',
    'fall drop down falling',
  ];
  const classes = new Map();
  variants.forEach((s, i) =>
    s.split(' ').forEach((w) => {
      if (!classes.has(w)) classes.set(w, new Set());
      classes.get(w).add(i);
    }),
  );
  // Retain the literal term as the strongest signal. Single-word inflections can
  // then match without making every member of a broad concept equivalent.
  const root = (word) => {
    if (word.length < 5 || /(?:ss|us|is|ics)$/.test(word)) return word;
    if (/ies$/.test(word)) return word.slice(0, -3) + 'y';
    if (/(?:tch|sh|x|ss)es$/.test(word)) return word.slice(0, -2);
    if (word.endsWith('s')) word = word.slice(0, -1);
    if (word.length > 5) word = word.replace(/(?:ing|ed)$/, '').replace(/([nbpgt])\1$/, '$1');
    return word.length >= 4 ? word.replace(/e$/, '') : word;
  };
  const tokenize = (v) => {
    const text = clean(v)
      .replace(/\b(close|blow) up\b/g, '$1up')
      .replace(/\bsplit second\b/g, 'instant')
      .replace(/\b(a|the|soda|drink|our|my) can\b/g, '$1 beverage')
      .replace(/\b(?:2 d|3 d)\b/g, (m) => m.replace(' ', ''));
    return [...new Set(text.split(' ').filter((x) => x && !stop.has(x)))];
  };
  const docs = studies.map((study, index) => {
    const fields = new Map(),
      concepts = new Map(),
      roots = new Map();
    for (const [v, w] of [
      [study.title, 4.5],
      [study.id, 3.7],
      [study.family, 2.8],
      [study.aliases || '', 2.9],
      [study.label, 2.1],
      [study.description, 1.9],
      [study.key, 1.4],
      [study.prompt, 0.75],
      [study.beats.map((b) => b[1]).join(' '), 0.85],
    ]) {
      for (const word of tokenize(v)) {
        fields.set(word, Math.max(fields.get(word) || 0, w));
        const stem = root(word);
        roots.set(stem, Math.max(roots.get(stem) || 0, w));
        for (const group of classes.get(word) || [])
          concepts.set(group, Math.max(concepts.get(group) || 0, w));
      }
    }
    return {
      study,
      index,
      fields,
      roots,
      concepts,
      title: clean(study.title),
      id: clean(study.id),
      alias: clean(study.aliases || ''),
    };
  });
  const freq = new Map();
  for (const d of docs) for (const word of d.fields.keys()) freq.set(word, (freq.get(word) || 0) + 1);
  function search(input = '', { family = '', fresh = false, limit = studies.length, ids = null } = {}) {
    const q = clean(input),
      parts = tokenize(q),
      key = parts.join(' ');
    // The unfiltered library leads with the reel. Search relevance, category
    // sheets and the order of an agent's shortlist stay independent of it.
    if (!q && !family && !fresh && !ids) return opening.slice(0, limit);
    // Calendar and location lookups are outside this local creative catalog.
    if (
      /^(?:when (?:is|was|will)|what (?:time|date)|where (?:is|was)|how much (?:does|is))\b/.test(q) &&
      !/(?:motion|animation|video|animate|timing|frame|beat|effect)\b/.test(q)
    )
      return [];
    const pool = docs.filter(
      (d) =>
        (!family || clean(d.study.family) === clean(family)) &&
        (!fresh || d.study.fresh) &&
        (!ids || ids.has(d.study.id)),
    );
    if (!q) return pool.slice(0, limit).map((d) => d.study);
    const hits = [];
    for (const d of pool) {
      let score = 0,
        exact = 0,
        matches = 0,
        strong = 0;
      if (q === d.title || q === d.id) score = 10000;
      else if (q === clean(d.study.family)) score = 500;
      else {
        if (!parts.length) continue;
        for (const [i, word] of parts.entries()) {
          let points = d.fields.get(word) || 0;
          const stemPoints = d.roots.get(root(word)) || 0;
          points = Math.max(points, stemPoints * 0.88);
          if (points) {
            exact++;
            if (points >= 2.35 && (freq.get(word) || 0) <= 8) strong++;
          } else if (word.length >= 3 && i === parts.length - 1) {
            for (const [v, w] of d.fields) if (v.startsWith(word)) points = Math.max(points, w * 0.64);
          }
          if (!points)
            for (const group of classes.get(word) || [])
              points = Math.max(points, (d.concepts.get(group) || 0) * 0.43);
          if (points) {
            matches++;
            score += points * (1 + Math.log(1 + studies.length / (1 + (freq.get(word) || 5))) * 0.45);
          }
        }
        if (!matches) continue;
        score += strong * 1.5;
        const phrase = ' ' + key + ' ';
        const titleHit = key.length >= 4 && (' ' + key + ' ').includes(' ' + d.title + ' ');
        const fullTitle = titleHit && (parts.length <= 2 || d.title.includes(' '));
        const needed = parts.length > 2 ? Math.min(3, Math.max(2, Math.ceil(parts.length * 0.32))) : 1;
        if (
          !fullTitle &&
          ((!exact && parts.length > 1) ||
            (matches < needed &&
              (strong === 0 || (matches === 1 && !parts.some((w) => d.title.split(' ').includes(w))))))
        )
          continue;
        if (fullTitle) score += parts.length <= 3 ? 23 : 5;
        if (key.length > 2 && (' ' + d.alias + ' ').includes(phrase)) score += 6;
        if (d.title.startsWith(q)) score += 10;
        score *= 0.39 + (0.61 * (matches + exact * 0.42)) / parts.length;
      }
      hits.push({ d, score });
    }
    hits.sort((a, b) => b.score - a.score || a.d.index - b.d.index);
    if (!hits.length) return [];
    // Exact ID, title or category takes priority. A longer brief can match
    // dozens of minor details. Exclude candidates far below the strongest one.
    const top = hits[0].score;
    const threshold = top >= 500 ? top : parts.length > 2 ? top * 0.39 : parts.length > 1 ? top * 0.25 : 0;
    return hits
      .filter((r) => r.score >= threshold)
      .slice(0, limit)
      .map((h) => h.d.study);
  }
  function settings(o = {}) {
    const level = Number(o.level ?? base.level),
      seconds = Number(o.seconds ?? base.seconds);
    if (!Number.isInteger(level) || level < 0 || level > 100)
      throw Error('Level must be a whole number from 0 to 100.');
    if (
      !Number.isFinite(seconds) ||
      seconds < 1 ||
      seconds > 7 ||
      Math.abs(seconds * 10 - Math.round(seconds * 10)) > 1e-6
    )
      throw Error('Duration must be 1 to 7 seconds, in tenths.');
    return { level, seconds };
  }
  function requireId(id) {
    if (!byId.has(id)) throw Error('Unknown study ID. Use find or list.');
    return byId.get(id);
  }
  function path(id) {
    const choice = byPath.get(id);
    if (!choice) throw Error('Unknown path. Use paths.');
    return choice;
  }
  function selection(value, overrides = {}) {
    if (typeof value !== 'string' || !value || value.length > 4096)
      throw Error('Provide an ID, selection or player fragment.');
    const hash = value.includes('#') ? value.slice(value.indexOf('#') + 1) : value;
    const [id, raw] = hash.split('?'),
      params = new URLSearchParams(raw);
    const primary = id.split(',')[0];
    requireId(primary);
    const requested = params.get('set')?.split(',') || id.split(',');
    if (!requested.includes(primary) || new Set(requested).size !== requested.length || requested.length > 12)
      throw Error('Choose 1 to 12 distinct study IDs, including the active example.');
    requested.forEach(requireId);
    for (const k of ['level', 'seconds']) if (params.get(k) === '') throw Error('Empty setting ' + k);
    const prefs = settings({
      level: overrides.level ?? params.get('level') ?? base.level,
      seconds: overrides.seconds ?? params.get('seconds') ?? base.seconds,
    });
    const tuning = {};
    if (params.has('tune')) {
      const tracks = params.get('tune').split(',');
      if (tracks.length !== requested.length) throw Error('Every selected study needs one setting.');
      tracks.forEach((value, i) => {
        const m = /^(\d{1,3})x(\d(?:\.\d)?)$/.exec(value);
        if (!m) throw Error('Invalid study settings.');
        tuning[requested[i]] = settings({
          level: overrides.level ?? m[1],
          seconds: overrides.seconds ?? m[2],
        });
      });
    }
    for (const id of requested) tuning[id] = tuning[id] || { ...prefs };
    tuning[primary] = prefs;
    const beat = Number(overrides.beat ?? (overrides.at !== undefined ? 0 : params.get('beat')) ?? 0);
    const atValue = overrides.at ?? (overrides.beat !== undefined ? null : params.get('at'));
    const at = atValue === null ? null : Number(atValue);
    if (at !== null && (atValue === '' || !Number.isFinite(at) || at < 0 || at > prefs.seconds || beat !== 0))
      throw Error('Use one beat or a time in seconds within the loop.');
    if (!Number.isInteger(beat) || beat < 0 || beat > 3)
      throw Error('Choose beat 1, 2 or 3. Use 0 for normal playback.');
    const query = new URLSearchParams({ level: prefs.level, seconds: prefs.seconds });
    if (requested.length > 1) query.set('set', requested.join(','));
    if (requested.some((id) => tuning[id].level !== prefs.level || tuning[id].seconds !== prefs.seconds)) {
      query.set('tune', requested.map((id) => tuning[id].level + 'x' + tuning[id].seconds).join(','));
    }
    if (beat) query.set('beat', beat);
    if (at !== null) query.set('at', at);
    return {
      id: primary,
      ids: requested,
      tuning,
      ...prefs,
      beat,
      at,
      fragment: '#' + primary + '?' + query.toString().replaceAll('%2C', ','),
    };
  }
  function brief(id, prefs = {}, fps = 60) {
    const s = requireId(id),
      { level, seconds } = settings(prefs);
    if (!Number.isInteger(fps) || fps < 1 || fps > 240)
      throw Error('Choose an integer frame rate from 1 to 240.');
    const cues = s.beats.map(([portion, note], i) => ({
      beat: i + 1,
      time: Number((seconds * portion).toFixed(3)),
      frame: Math.min(Math.round(seconds * fps) - 1, Math.round(seconds * portion * fps)),
      note,
    }));
    return {
      id,
      title: s.title,
      family: s.family,
      description: s.description,
      control: s.label,
      level,
      seconds,
      fps,
      cues,
      prompt: s.prompt,
      links: s.links,
      page: s.page,
      fragment: selection(id, prefs).fragment,
    };
  }
  // Adjacent options follow the order set by an editor. Prefer the same
  // creative goal, then nearby studies in the current category.
  function related(id, limit = 4) {
    const source = requireId(id),
      seen = new Set([id]),
      neighbors = [];
    const add = (candidate, reason) => {
      if (!seen.has(candidate)) {
        seen.add(candidate);
        const { title, description, family } = requireId(candidate);
        neighbors.push({ id: candidate, title, description, family, reason });
      }
    };
    const goals = paths.filter((p) => p.id !== 'highlights' && p.ids.includes(id));
    const group = studies.filter((s) => s.family === source.family);
    for (let i = 1; i < group.length; i++) {
      for (const g of goals)
        if (i < g.ids.length) add(g.ids[(g.ids.indexOf(id) + i) % g.ids.length], g.title);
      add(group[(group.indexOf(source) + i) % group.length].id, 'More in ' + source.family);
    }
    return neighbors.slice(0, limit);
  }
  return { search, selection, brief, settings, requireId, path, paths, related };
}
