'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const two = (n) => String(n).padStart(2, '0');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const movie = $('#movie'),
  player = $('#player'),
  promptBox = $('#prompt'),
  range = $('#scrub');
const indexBox = $('#index'),
  skillBox = $('#skill');
const list = $('#entries');
const key = 'video-vocab.hype-v1';
const state = { n: 0, playing: !reduce.matches, speed: 1, tab: 'all', muted: true, resume: false };
const edits = new Map();
let favorites = new Set();
try {
  favorites = new Set(
    JSON.parse(localStorage.getItem(key) || '[]').filter((id) => cuts.some((c) => c.id === id)),
  );
} catch {}
const row = () => cuts[state.n];
const launchCount = cuts.findIndex((c) => !c.video);
const researchStart = cuts.findIndex((c) => c.paper);
const gameStart = cuts.findIndex(c => c.game);
const studies = cuts.slice(researchStart, gameStart);
const gameCuts = cuts.slice(gameStart);
const section = (c) => (c.game ? 'games' : c.paper ? 'studies' : c.video ? 'all' : 'studio');
const studyTerms = Object.fromEntries(
  studies.map((c) => [c.id, [c.terms, c.paper.authors, c.paper.title, c.paper.year, c.finding].join(' ')]),
);
const originTime = () => row().start ?? 0;
const units = () => (row().video ? 100 : 60);
const length = () => (row().video ? Math.round((row().end - row().start) * 100) : row().frames);
const highlight = () => (row().video ? Math.round((row().inspect - row().start) * 100) : row().cue);
const frame = () =>
  Math.max(0, Math.min(length() - 1, Math.floor((movie.currentTime - originTime()) * units() + 0.001)));
const clock = (t) => Math.floor(t / 60) + ':' + (t % 60).toFixed(2).padStart(5, '0');
const groupStart = () => (row().game ? gameStart : row().paper ? researchStart : row().video ? 0 : launchCount);
const groupSize = () =>
  row().game ? gameCuts.length : row().paper ? studies.length : row().video ? launchCount : researchStart - launchCount;
const nearby = (delta) => groupStart() + ((state.n - groupStart() + groupSize() + delta) % groupSize());
const step = (by) => seek(frame() + by * (row().video ? 10 : 1));
const address = (c) => (bundle ? '#' + c.id : (c.game ? '/games/' : c.paper ? '/research/' : '/cuts/') + c.id + '/');
function indexAtURL() {
  const id = bundle ? location.hash.slice(1) : location.pathname.split('/')[2];
  const n = cuts.findIndex((c) => c.id === id);
  if (n >= 0) return n;
  if (bundle) return cuts.findIndex(x => x.id === bundle.home);
  if (location.pathname.startsWith('/games')) return gameStart;
  return location.pathname.startsWith('/research') ? researchStart : 0;
}
const locationFor = (c) =>
  bundle
    ? c.release || 'https://github.com/AdamBerri/video-vocab/blob/main/hype/media/' + c.id + '.mp4'
    : location.origin + address(c);
function notify(message) {
  const toast = $('#toast');
  (document.querySelector('dialog[open]') || document.body).append(toast);
  toast.textContent = message;
  toast.classList.add('on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove('on'), 1900);
}
async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    (document.querySelector('dialog[open]') || document.body).append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) {
      notify('Select the text to copy');
      return false;
    }
  }
  notify(message);
  return true;
}
function resize() {
  promptBox.style.height = 'auto';
  promptBox.style.height = promptBox.scrollHeight + 2 + 'px';
}
function setEditor(editing) {
  promptBox.readOnly = !editing;
  $('#edit').replaceChildren(icon(editing ? 'check' : 'pencil'), editing ? 'Done' : 'Edit');
  $('#reset').hidden = !edits.has(promptKey());
  if (editing) {
    promptBox.focus();
    promptBox.setSelectionRange(0, 0);
  }
  resize();
}
function refreshSaved() {
  const on = favorites.has(row().id);
  const b = $('#save');
  b.setAttribute('aria-pressed', String(on));
  b.title = on ? 'Remove from saved' : 'Save technique';
  b.setAttribute('aria-label', b.title);
  $('#count').textContent = favorites.size;
}
const tagsFor = (c) => c.tags || (Object.hasOwn(techniques, c.id) ? [c.id] : []);
const countFor = (tag) => cuts.filter((c) => c.video && !c.paper && c.tags.includes(tag)).length;
const promptKey = () => [row().id, state.tag || 'shot', state.variant ? 'studio' : 'main'].join('/');
function defaultPrompt() {
  if (!state.tag) return row().prompt;
  const ref = techniques[state.tag];
  return state.variant ? ref.studio : ref.prompt;
}
function showPrompt() {
  const tag = state.tag,
    ref = techniques[tag];
  for (const b of $$('#choices button')) b.setAttribute('aria-pressed', String(b.dataset.tag === tag));
  $('#reference').hidden = !ref;
  if (ref) {
    $('#origin').textContent = state.variant ? 'Studio' : ref.origin;
    $('#meaning').textContent = ref.definition;
    $('#variation').hidden = !ref.studio;
    $('#variation').textContent = state.variant ? 'Use library prompt' : 'Use Studio prompt';
    const count = countFor(tag);
    $('#related').hidden = count < 2;
    $('#related').textContent = 'See ' + count + ' examples ↗';
  }
  promptBox.value = edits.get(promptKey()) ?? defaultPrompt();
  setEditor(false);
}
function promptOptions(c) {
  state.tag = '';
  state.variant = false;
  const box = $('#choices');
  box.replaceChildren();
  box.hidden = !c.video || !!c.paper;
  $('#promptTitle').textContent = c.game ? 'SaaS prompt' : c.paper ? 'Editing prompt' : c.video ? 'Prompts' : 'Prompt';
  if (c.video && !c.paper)
    for (const tag of ['', ...c.tags]) {
      const b = document.createElement('button');
      b.dataset.tag = tag;
      b.textContent = tag ? techniques[tag].name : 'This shot';
      b.title = tag ? techniques[tag].definition : 'Use the prompt for this launch';
      b.onclick = () => {
        state.tag = tag;
        state.variant = false;
        showPrompt();
      };
      box.append(b);
    }
  showPrompt();
}
const findLibrary = makeFinder(cuts.slice(0, researchStart), techniques, concepts);
const findGames = makeFinder(gameCuts, techniques, Object.fromEntries(
  gameCuts.map(c => [c.id, ['AAA', c.trailer, c.category, c.technique, c.paper.title, c.paper.authors].join(' ')])));
const findResearch = makeFinder(studies, techniques, studyTerms);
function findShots(query, options) {
  const { tab, saved } = options;
  if (tab === 'studio' || tab === 'all') return findLibrary(query, options);
  const results = findGames(query, {tab: tab === 'saved' ? 'saved' : 'all', saved}).map(i=>i+gameStart);
  if (tab === 'games') return results;
  const topic = $('#by-topic').value;
  const papers = findResearch(query, { tab: tab === 'saved' ? 'saved' : 'all', saved }).map(
    (i) => i + researchStart,
  );
  if (tab === 'studies') {
    if (topic === 'deep') return papers.filter((i) => cuts[i].check);
    return papers.filter((i) => !topic || cuts[i].category === topic);
  }
  return [
    ...findLibrary(query, options),
    ...(!options.filter ? results : []),
    ...papers.filter((i) => !options.filter || cuts[i].tags.includes(options.filter)),
  ];
}
const lastGame = new Map();
function studyInfo(c) {
  const p = c.paper;
  document.body.classList.toggle('reading', !!p);
  document.body.classList.toggle('game', !!c.game);
  $('#game-mode').textContent = c.game ? 'Research' : 'Games';
  $('#game-mode').onclick = () => go(c.game ? researchStart : gameStart);
  if (c.game) lastGame.set(c.saas, c.id);
  const related = cuts.findIndex(x => c.game ? x.id === c.saas :
    (lastGame.has(c.id) ? lastGame.get(c.id) === x.id : x.saas === c.id));
  const compare = $('#compare-film');
  compare.hidden = related < 0;
  if (related >= 0) {
    const dest = cuts[related];
    const label = document.createElement('span');
    label.textContent = c.game ? 'SaaS example' : 'AAA intro';
    compare.replaceChildren(label, document.createTextNode(dest.company + ' · ' + dest.title), icon('next'));
    compare.onclick = () => go(related);
  }
  $('#review-note a').href = 'https://github.com/AdamBerri/video-vocab/blob/main/hype/' + (c.game?'GAMES':'COVERAGE')+'.md';
  $('#study').hidden = !p;
  $('#collection').setAttribute('aria-label', p ? 'Browse launch examples' : 'Browse research techniques');
  $('#collection span').textContent = p ? 'Launches' : 'Research';
  $('#paper-count').textContent = p ? launchCount : studies.length;
  $('#collection').onclick = () => go(p ? 0 : researchStart);
  $('#total').textContent = c.game ? gameCuts.length : p ? studies.length : launchCount;
  const cues = $('#film-cues');
  cues.replaceChildren();
  const movieID = c.shot || c.id;
  const siblings = cuts
    .map((cut, index) => ({cut,index}))
    .filter(({cut}) => (cut.shot || cut.id) === movieID)
    .sort((a, b) => a.cut.inspect - b.cut.inspect);
  $('#paired-shots').hidden = siblings.length < 2;
  for (const {cut,index} of siblings) {
    const button = document.createElement('button');
    button.className = 'paired-shot';
    button.setAttribute('aria-current', String(cut === c));
    const stamp = document.createElement('span');
    stamp.textContent = clock(cut.inspect);
    const label = document.createElement('span');
    label.textContent = cut.title;
    button.append(stamp, label);
    button.title = stamp.textContent + ' · ' + cut.title;
    button.setAttribute('aria-label', button.title);
    button.onclick = () => {
      if (cut === c) { seek(highlight(), true); return; }
      go(index);
      if ($('#player').getBoundingClientRect().top < 0)
        $('#player').scrollIntoView({block:'start'});
    };
    cues.append(button);
  }
  const active = cues.querySelector('[aria-current=true]');
  if (active) {
    cues.scrollLeft = active.offsetLeft - (cues.clientWidth - active.offsetWidth) / 2;
  }
  if (!p) return;
  $('#bibliography').open = false;
  $('#paper-type').textContent = p.type;
  $('#paper-title').href = $('#read-paper').href = p.url;
  $('#paper-title').textContent = p.title;
  $('#read-paper').title = p.title;
  $('#locator').textContent = c.locator;
  $('#review-note').hidden = !c.check;
  if (c.check) {
    $('#review-text').textContent = 'Gemini Decision 1 compared the description with a sequence of video frames (' +
      c.check.visible.toFixed(2) + '). Jev checked the paper summary (' + c.check.support.toFixed(2) +
      ') and the editing prompt (' + c.check.usable.toFixed(2) +
      '). These checks do not measure audience response.';
  }
  $('#finding').textContent = c.finding;
  $('#citation').textContent = p.authors + ' · ' + p.year;
}
function briefText() {
  const c = row(),
    lines = [c.title + ' · ' + (c.company ? c.company + ' / ' + c.product : 'Frame Tricks Studio')];
  if (c.video) {
    lines.push('Watch ' + clock(c.start) + ' – ' + clock(c.end) + ' · Inspect ' + clock(c.inspect));
    if (c.tags.length) lines.push(c.tags.map((k) => techniques[k].name).join(' · '));
  } else lines.push('Inspect frame ' + c.cue + ' at 60 fps');
  lines.push(
    c.notice,
    '',
    c.paper ? 'Editing prompt' : state.tag ? techniques[state.tag].name + ' prompt' : 'Shot prompt',
    promptBox.value,
    '',
    c.source,
  );
  if (c.release && c.release !== c.source) lines.push(c.release);
  if (c.game) {
    const paired = studies.find(l => l.id === c.saas);
    lines.push(c.technique + ' · Setup ' + clock(c.setup) + ' → Payoff ' + clock(c.inspect),
      'Steam · ' + c.trailer, 'SaaS example · ' + paired.company + ' · ' + paired.title, paired.release);
  }
  if (c.productUrl) lines.push(c.productUrl);
  if (c.paper)
    lines.push(
      '',
      c.finding,
      c.paper.authors + ' (' + c.paper.year + ') · ' + c.paper.title,
      c.locator,
      c.paper.url,
    );
  return lines.join('\n');
}
function filters() {
  $('#by-topic').add(new Option('Deep cuts (' + studies.filter(c => c.check).length + ')', 'deep'));
  for (const topic of [...new Set(studies.map((c) => c.category))].sort()) {
    $('#by-topic').add(
      new Option(topic + ' (' + studies.filter((c) => c.category === topic).length + ')', topic),
    );
  }
  $('#by-topic').onchange = () => {
    gallery();
    list.scrollTop = 0;
  };
  for (const k of Object.keys(techniques).sort((a, b) =>
    techniques[a].name.localeCompare(techniques[b].name),
  )) {
    const opt = new Option(techniques[k].name + ' (' + countFor(k) + ')', k);
    $('#by-technique').add(opt);
  }
  $('#by-technique').onchange = () => {
    gallery();
    list.scrollTop = 0;
  };
  $('#variation').onclick = () => {
    state.variant = !state.variant;
    showPrompt();
  };
  $('#related').onclick = () => dialog(indexBox, state.tag);
  $('#copy-brief').onclick = () => {
    if (!promptBox.value.trim()) {
      notify('Write a prompt or select Reset');
      setEditor(true);
      return;
    }
    copy(briefText(), 'Brief copied');
  };
}
function gallery() {
  list.replaceChildren();
  const query = $('#search').value.trim();
  const filter = $('#by-technique').value;
  $('#by-technique').hidden = ['studio','studies','games'].includes(state.tab);
  $('#by-topic').hidden = state.tab !== 'studies';
  $('#search').placeholder =
    state.tab === 'games' ? 'Search AAA games or techniques' : state.tab === 'studies' ? 'Search moves, brands or authors' : 'Describe the edit you want';
  for (const b of $$('.tabs button')) b.setAttribute('aria-pressed', String(state.tab === b.id));
  const result = findShots(query, { tab: state.tab, filter, saved: favorites });
  $('#result-count').textContent =
    query || filter || state.tab === 'studies' || state.tab === 'games'
      ? result.length + (result.length === 1 ? ' match' : ' matches')
      : '';
  const hints = state.tab === 'games' ? gameCuts.slice(0, 3).map(c => c.technique) : state.tab === 'studies'
    ? ['Billboard pullback', 'One gallop', 'Turn a command into neon']
    : ['Hide a cut', 'Make the UI feel fast', 'Sync to music'];
  $$('#try-search button').forEach((button, i) => { button.textContent = hints[i]; });
  $('#try-search').hidden = !!query || !!filter || !!$('#by-topic').value || !['all','studies','games'].includes(state.tab);
  result.forEach((i) => {
    const c = cuts[i];
    const b = document.createElement('button');
    b.className = 'entry';
    if (!c.video && state.tab === 'all') b.classList.add('from-studio');
    b.dataset.id = c.id;
    b.setAttribute('aria-current', String(i === state.n));
    const num = document.createElement('span'),
      tag = document.createElement('span');
    num.textContent = two(i + 1 - (c.game ? gameStart : c.paper ? researchStart : c.video ? 0 : launchCount));
    const name = document.createElement('b'),
      details = document.createElement('small');
    details.textContent = c.video ? c.company + ' · ' + c.product : 'Frame Tricks Studio';
    name.append(c.title, details);
    if (c.video) {
      const line = document.createElement('small');
      line.className = 'tag-line';
      line.textContent = c.game
        ? c.technique + ' · ' + clock(c.setup) + ' → ' + clock(c.inspect)
        : c.paper
        ? clock(c.inspect) + ' · ' + c.paper.authors + ' · ' + c.paper.year
        : c.tags.map((k) => techniques[k].name).join(' · ');
      name.append(line);
    }
    tag.textContent = c.video || state.tab === 'studio' ? c.category : 'Studio';
    b.append(num, name, tag);
    b.onclick = () => {
      state.resume = false;
      indexBox.close();
      go(i);
    };
    list.append(b);
  });
  if (!list.childElementCount) {
    const empty = document.createElement('p');
    empty.textContent =
      favorites.size || state.tab !== 'saved'
        ? 'No match yet. Try a brand, a camera move or a shorter request.'
        : 'Use the bookmark beside a technique to save it on this device.';
    list.append(empty);
  }
}
function dialog(el, filter = '') {
  state.resume = !movie.paused;
  movie.pause();
  if (el === indexBox) {
    state.tab = filter ? 'all' : section(row());
    $('#by-topic').value = '';
    $('#search').value = '';
    $('#by-technique').value = filter;
    gallery();
  }
  el.showModal();
  if (el === indexBox) {
    list.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'center' });
    if (matchMedia('(pointer:fine)').matches) $('#search').focus();
  }
}
function sound() {
  movie.muted = state.muted;
  $('#sound').setAttribute('aria-label', state.muted ? 'Unmute' : 'Mute');
  $('#sound').replaceChildren(icon(state.muted ? 'muted' : 'sound'));
}
function drawTime() {
  const k = frame(),
    seconds = k / units();
  range.value = k;
  $('#elapsed').style.width = (100 * k) / (length() - 1) + '%';
  $('#position').textContent = seconds.toFixed(2);
  const label = row().video
    ? 'Source time ' + clock(originTime() + seconds)
    : 'Frame ' + k + ' at ' + seconds.toFixed(2) + ' seconds';
  $('#position').title = label;
  range.setAttribute('aria-valuetext', label);
}
let raf, loadTimer;
function boundary() {
  if (!row().video || movie.seeking || !state.playing || (movie.paused && !movie.ended)) return;
  if (movie.currentTime < row().end && !movie.ended) return;
  if (reduce.matches) {
    pause();
    movie.currentTime = row().end - 0.05;
    return;
  }
  movie.currentTime = originTime();
  if (movie.paused) run();
}
function tick() {
  boundary();
  drawTime();
  if (!movie.paused && !movie.ended) raf = requestAnimationFrame(tick);
}
function sync() {
  const paused = movie.paused || movie.ended;
  $('#play').replaceChildren(icon(paused ? 'play' : 'pause'));
  for (const b of [$('#surface'), $('#play')]) b.setAttribute('aria-label', paused ? 'Play' : 'Pause');
  player.classList.toggle('paused', paused);
  cancelAnimationFrame(raf);
  tick();
}
function clearInspection() {
  player.classList.remove('inspect');
  $('#cue').hidden = true;
}
function run() {
  clearInspection();
  state.playing = true;
  if (
    movie.readyState &&
    (movie.ended ||
      movie.currentTime < originTime() ||
      movie.currentTime >= originTime() + (length() - 0.55) / units())
  )
    movie.currentTime = originTime();
  movie.play().catch((e) => {
    if (e.name !== 'AbortError') {
      state.playing = false;
      sync();
    }
  });
}
function pause() {
  state.playing = false;
  movie.pause();
  sync();
}
function toggle() {
  if (movie.paused) run();
  else pause();
}
let fallbackURL;
async function seek(k, inspect = false) {
  pause();
  player.classList.add('inspect');
  $('#cue').hidden = !inspect;
  const f = Math.max(0, Math.min(k, length() - 1));
  const expected = movie.src;
  // Static servers without byte ranges may expose only a zero-length seekable range.
  if (
    !row().video &&
    !bundle &&
    movie.readyState >= 2 &&
    movie.seekable.length &&
    movie.seekable.end(0) === 0 &&
    expected.startsWith('http')
  ) {
    try {
      const res = await fetch(expected);
      if (!res.ok) throw Error();
      const file = await res.blob();
      if (movie.src !== expected) return;
      fallbackURL = URL.createObjectURL(file);
      movie.src = fallbackURL;
      movie.playbackRate = state.speed;
    } catch {
      notify('Could not load that frame');
      return;
    }
  }
  const target = originTime() + (f + (row().video ? 0 : 0.12)) / units();
  if (!movie.readyState) state.pending = target;
  else movie.currentTime = target;
  drawTime();
}
function progress() {
  const size = groupSize(),
    pos = state.n - groupStart();
  $('#end').textContent = two(size);
  $('#ord').textContent = two(pos + 1);
  $('#previous').title = 'Previous · ' + cuts[nearby(-1)].title + ' (←)';
  $('#next').title = 'Next · ' + cuts[nearby(1)].title + ' (→)';
  const bar = $('#progress');
  bar.replaceChildren();
  const count = Math.min(9, size);
  const start = Math.max(0, Math.min(pos - Math.floor(count / 2), size - count));
  for (let j = start; j < start + count; j++) {
    const index = j + groupStart(),
      b = document.createElement('button');
    b.title = two(j + 1) + ' · ' + cuts[index].title;
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-current', String(index === state.n));
    b.onclick = () => go(index);
    bar.append(b);
  }
}
function attribution(c) {
  const real = Boolean(c.video);
  $('#credit').href = $('#source').href = $('#alternate').href = c.source;
  $('#credit strong').textContent = c.company || 'Frame Tricks';
  $('#credit span').textContent = c.product || 'Studio';
  $('#window').textContent = real ? clock(c.start) + ' – ' + clock(c.end) : '1080p · 60 fps';
  $('#source').hidden = !!c.game;
  $('#source').replaceChildren(real ? 'Original post' : 'Technique source', icon('external'));
  range.setAttribute('aria-label', real ? 'Time in excerpt' : 'Frame');
  for (const [id, action] of [
    ['left', 'Previous'],
    ['right', 'Next'],
  ]) {
    const button = $('#step-' + id);
    button.title = action + (real ? ' 0.1 second' : ' frame');
    button.setAttribute('aria-label', button.title);
  }
}
function loaded() {
  if (movie.readyState < 2 || movie.seeking || movie.currentTime + 0.04 < originTime()) return;
  clearTimeout(loadTimer);
  $('#loading').hidden = true;
  $('#retry').hidden = true;
  drawTime();
}
let stream, hlsLoader, change = 0;
function loadHls() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (hlsLoader) return hlsLoader;
  hlsLoader = new Promise((resolve,reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.6.13/dist/hls.min.js';
    script.integrity = 'sha384-z+tuLqMWl1/cPv7O+39RO0EURSNvorimpcCaMgeNwU+qFBx+AlUIl7jaAwg0cYil';
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve(window.Hls);
    script.onerror = () => { hlsLoader = null; reject(new Error('Unable to load HLS player')); };
    document.head.append(script);
  });
  return hlsLoader;
}
async function gameStream(c, version) {
  try {
    const Hls = await loadHls();
    if (version !== change) return;
    if (!Hls.isSupported()) throw new Error('Unsupported stream');
    const dataSaver = navigator.connection?.saveData;
    const hls = new Hls({
      autoStartLoad: false, maxBufferLength: 21, backBufferLength: 21,
      ...(!dataSaver && { abrEwmaDefaultEstimate: 8_000_000 }),
    });
    stream = hls;
    hls.on(Hls.Events.ERROR, (_,data) => {
      if (version === change && data.fatal) movie.onerror();
    });
    hls.on(Hls.Events.MANIFEST_PARSED, (_, { levels }) => {
      if (version !== change) return;
      // Short loops can end before adaptive playback has climbed out of the lowest rendition.
      // Set just the opening level and let the stream adapt from there.
      if (!dataSaver) {
        const height = movie.clientWidth * devicePixelRatio <= 600 ? 720 : 1080;
        const first = levels.reduce((best, level, i) =>
          level.height > 0 && level.height <= height && level.height > (levels[best]?.height ?? 0) ? i : best, -1);
        if (first >= 0) hls.startLevel = first;
      }
      hls.startLoad(c.start);
      if (state.playing && !document.hidden && !document.querySelector('dialog[open]')) run();
    });
    hls.loadSource(c.video);
    hls.attachMedia(movie);
  } catch {
    if (version === change) movie.onerror();
  }
}
function go(n, push = true) {
  change++;
  if (stream) { stream.destroy(); stream = null; }
  const i = (n + cuts.length) % cuts.length;
  state.n = i;
  const c = row();
  if (push) {
    if (bundle) {
      if (location.hash !== address(c)) location.hash = c.id;
    } else if (location.pathname !== address(c)) history.pushState({}, '', address(c));
  }
  movie.pause();
  state.playing = false;
  state.pending = null;
  clearTimeout(loadTimer);
  clearInspection();
  $('#retry').hidden = true;
  $('#name').textContent = c.title;
  $('#name').classList.toggle('tight', c.title.length > 12);
  $('#name').classList.toggle('long', c.title.length > 22);
  studyInfo(c);
  $('#category').textContent = c.game ? 'AAA · ' + c.technique : c.check ? 'Deep cut · ' + c.category : c.paper ? 'Research · ' + c.category : c.category;
  $('#explainer').textContent = c.description;
  attribution(c);
  progress();
  $('#duration').textContent = (length() / units()).toFixed(2) + 's';
  $('#cue').textContent = c.notice;
  $('#setup').hidden = $('#replay').hidden = !c.game;
  if (c.game) {
    $('#setup span').textContent = clock(c.setup);
    $('#moment span').textContent = clock(c.inspect);
  } else {
    $('#moment span').textContent = c.video
      ? 'Inspect at ' + clock(c.inspect)
      : 'Inspect frame ' + c.cue + ' · ' + (c.cue / 60).toFixed(2) + 's';
  }
  $('#agent-example').textContent =
    'Use Hype Cuts. ' +
    (c.game ? 'Read game-openings.json, then find its SaaS pairing in research.json. ' : c.paper ? 'Read research.json for this technique. ' : '') +
    (c.video ? 'Use ' + c.title + ' from ' + c.company + ' at ' + clock(c.inspect) + '.' : c.goal) +
    (c.tags?.length ? ' Use ' + c.tags.map((k) => techniques[k].name).join(' and ') + '.' : '') +
    ' Show me one move and adapt the prompt to my shot.';
  $('#product').hidden = !c.productUrl;
  $('#product').href = c.productUrl || c.source;
  promptOptions(c);
  refreshSaved();
  document.title = c.title + (c.company ? ' · ' + c.company : '') + ' · Frame Tricks';
  range.max = length() - 1;
  $('#timeline').style.setProperty('--cue', (highlight() / (length() - 1)) * 100 + '%');
  const studioIndex = i - launchCount;
  const src = c.video
    ? c.video + '#t=' + c.start
    : bundle
      ? bundle.videos[studioIndex]
      : '/media/' + c.id + '.mp4';
  if (fallbackURL) {
    URL.revokeObjectURL(fallbackURL);
    fallbackURL = null;
  }
  if (c.video) movie.removeAttribute('poster');
  else movie.poster = bundle ? bundle.posters[studioIndex] : '/media/' + c.id + '.webp';
  $('#loading').textContent = 'Loading ' + (c.company || 'Studio') + '…';
  $('#loading').hidden = !c.video;
  loadTimer = setTimeout(() => {
    if (movie.readyState < 2) $('#retry').hidden = false;
  }, 16000);
  movie.setAttribute('aria-label', c.title + '. ' + c.description);
  const useHls = c.game && !movie.canPlayType('application/vnd.apple.mpegurl');
  if (useHls) {
    movie.removeAttribute('src');
    movie.load();
    gameStream(c, change);
  } else {
    movie.src = c.game ? c.video : src;
    movie.load();
  }
  movie.loop = !row().video && !reduce.matches;
  movie.playbackRate = state.speed;
  sound();
  const link = $('#download');
  if (c.video) {
    link.removeAttribute('download');
    link.href = c.release;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.replaceChildren(c.game ? 'View on Steam' : 'Watch on ShipScenes', icon('external'));
  } else {
    link.removeAttribute('target');
    link.href = src;
    link.download = c.id + '.mp4';
    link.replaceChildren('Download clip', icon('download'));
  }
  sync();
  if (!reduce.matches && !document.hidden && !document.querySelector('dialog[open]')) {
    if (useHls) state.playing = true;
    else run();
  }
  if (push && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
}
function expand() {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (player.requestFullscreen)
    player.requestFullscreen().catch(() => notify('Fullscreen unavailable'));
  else if (movie.webkitEnterFullscreen) movie.webkitEnterFullscreen();
}
function start() {
  if (bundle) {
    const bytes = Uint8Array.from(atob(bundle.bytes), (s) => s.charCodeAt(0));
    const zip = new Blob([bytes], { type: 'application/zip' });
    $('#zip').href = URL.createObjectURL(zip);
    bundle.videos = bundle.positions.map(([a, b]) => URL.createObjectURL(zip.slice(a, b, 'video/mp4')));
    bundle.bytes = null;
  }
  for (const placeholder of $$('[data-icon]')) placeholder.replaceWith(icon(placeholder.dataset.icon));
  filters();
  $('#total').textContent = launchCount;
  $('#play').onclick = $('#surface').onclick = toggle;
  $('#sound').onclick = () => {
    state.muted = !state.muted;
    sound();
    if (movie.paused && !state.muted) run();
  };
  $('#expand').onclick = expand;
  $('#rate').onchange = (e) => {
    movie.playbackRate = state.speed = Number(e.target.value);
  };
  $('#previous').onclick = () => go(nearby(-1));
  $('#next').onclick = () => go(nearby(1));
  $('#setup').onclick = () => seek(Math.round((row().setup - row().start) * units()));
  $('#replay').onclick = () => {
    if (movie.readyState) movie.currentTime = originTime();
    else state.pending = originTime();
    run();
  };
  $('#moment').onclick = () => seek(highlight(), true);
  $('#step-left').onclick = () => step(-1);
  $('#step-right').onclick = () => step(1);
  range.oninput = () => seek(+range.value);
  $('#edit').onclick = () => setEditor(promptBox.readOnly);
  $('#reset').onclick = () => {
    edits.delete(promptKey());
    promptBox.value = defaultPrompt();
    setEditor(false);
  };
  promptBox.oninput = () => {
    edits.set(promptKey(), promptBox.value);
    $('#reset').hidden = false;
    resize();
  };
  $('#copy').onclick = () => {
    if (!promptBox.value.trim()) {
      notify('Write a prompt or select Reset');
      setEditor(true);
      return;
    }
    copy(promptBox.value, 'Prompt copied');
  };
  $('#agent').onclick = () => copy($('#agent-example').textContent, 'Request copied');
  $('#save').onclick = () => {
    const id = row().id;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    try {
      localStorage.setItem(key, JSON.stringify([...favorites]));
      notify(favorites.has(id) ? 'Saved to index' : 'Removed from saved');
    } catch {
      notify('Saved for this session');
    }
    refreshSaved();
  };
  $('#share').onclick = () => copy(locationFor(row()), bundle ? 'Source link copied' : 'Link copied');
  $('#open-index').onclick = () => dialog(indexBox);
  $('#open-skill').onclick = () => dialog(skillBox);
  for (const button of $$('.tabs button'))
    button.onclick = () => {
      state.tab = button.id;
      $('#by-topic').value = '';
      $('#by-technique').value = '';
      $('#search').value = '';
      gallery();
      list.scrollTop = 0;
    };
  for (const b of $$('#try-search button'))
    b.onclick = () => {
      $('#search').value = b.textContent;
      $('#search').oninput();
      $('#search').focus();
    };
  $('#search').onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      list.querySelector('button')?.click();
    }
  };
  $('#search').oninput = () => {
    gallery();
    list.scrollTop = 0;
  };
  for (const d of $$('dialog')) {
    d.querySelector('.close').onclick = () => d.close();
    d.onclick = (e) => {
      if (
        e.target === d &&
        !(
          e.clientX >= d.getBoundingClientRect().left &&
          e.clientX <= d.getBoundingClientRect().right &&
          e.clientY >= d.getBoundingClientRect().top &&
          e.clientY <= d.getBoundingClientRect().bottom
        )
      )
        d.close();
    };
    d.onclose = () => {
      document.body.append($('#toast'));
      if (state.resume && movie.paused && !document.hidden) run();
    };
  }
  $('#retry button').onclick = () => go(state.n, false);
  movie.onerror = () => {
    $('#loading').hidden = true;
    clearTimeout(loadTimer);
    $('#retry').hidden = false;
  };
  movie.onloadedmetadata = () => {
    const start = state.pending ?? originTime();
    if (Math.abs(start - movie.currentTime) > 0.005) movie.currentTime = start;
    state.pending = null;
    sync();
  };
  movie.onplay = movie.onpause = sync;
  movie.onended = () => {
    boundary();
    sync();
  };
  movie.ontimeupdate = boundary;
  movie.oncanplay = movie.onseeked = movie.onloadeddata = loaded;
  window.onresize = resize;
  window.onpopstate = () => {
    const n = indexAtURL();
    if (n !== state.n) go(n, false);
  };
  window.onhashchange = window.onpopstate;
  let swipe;
  $('#surface').addEventListener(
    'touchstart',
    (e) => {
      swipe = e.touches[0];
    },
    { passive: true },
  );
  $('#surface').addEventListener(
    'touchend',
    (e) => {
      if (!swipe) return;
      const dx = e.changedTouches[0].clientX - swipe.clientX,
        dy = e.changedTouches[0].clientY - swipe.clientY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        go(nearby(dx < 0 ? 1 : -1));
      }
      swipe = null;
    },
    { passive: false },
  );
  document.addEventListener('keydown', (e) => {
    if (
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      document.querySelector('dialog[open]') ||
      /select|input|textarea/i.test(e.target.tagName)
    )
      return;
    const actions = {
      ArrowLeft: () => go(nearby(-1)),
      ArrowRight: () => go(nearby(1)),
      ',': () => step(-1),
      '.': () => step(1),
      m: () => $('#sound').click(),
      f: expand,
      i: () => dialog(indexBox),
      '/': () => dialog(indexBox),
    };
    if (e.key === ' ' && e.target.tagName !== 'BUTTON') actions[' '] = toggle;
    if (Object.hasOwn(actions, e.key)) {
      e.preventDefault();
      actions[e.key]();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) movie.pause();
    else if (state.playing && !document.querySelector('dialog[open]') && !reduce.matches) run();
  });
  reduce.addEventListener('change', () => {
    movie.loop = !row().video && !reduce.matches;
    if (reduce.matches) pause();
  });
  go(indexAtURL(), false);
  document.fonts.ready.then(resize);
}
start();


/* Launch Storyboard Builder (4-6 shots, shareable ?list= URL, Remotion/Premiere/AE export) */
(function initStoryboardBuilder() {
  const dlg = document.getElementById('storyboard');
  const openBtn = document.getElementById('open-storyboard');
  const addBtn = document.getElementById('add-storyboard');
  const countEl = document.getElementById('sb-count');
  const listEl = document.getElementById('sb-list');
  const emptyEl = document.getElementById('sb-empty');
  if (!dlg || !openBtn || !addBtn || !listEl) return;

  const cutMap = new Map(cuts.map((c) => [c.id, c]));
  const storageKey = 'video-vocab/storyboard/v1';
  let sbIds = [];

  const fromUrl = parseStoryboardParam(location.search, cutMap, 6);
  if (fromUrl.length) {
    sbIds = fromUrl;
  } else {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved)) sbIds = saved.filter((id) => cutMap.has(id)).slice(0, 6);
    } catch {}
  }

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(sbIds)); } catch {}
    if (countEl) countEl.textContent = sbIds.length + '/6';
    syncAddButton();
  }

  function currentCut() {
    try { return row(); } catch { return cuts[0]; }
  }

  function syncAddButton() {
    const cur = currentCut();
    if (!cur) return;
    const inList = sbIds.includes(cur.id);
    addBtn.textContent = inList ? 'In storyboard ✓' : '+ Storyboard';
  }

  function selectedShots() {
    return sbIds.map((id) => cutMap.get(id)).filter(Boolean);
  }

  function renderDialog() {
    const shots = selectedShots();
    const timeline = computeShotTimeline(shots);
    emptyEl.hidden = shots.length > 0;
    listEl.innerHTML = '';
    timeline.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'sb-item';
      li.innerHTML =
        '<div class="sb-meta"><span class="sb-beat">' + item.beat + ' · ' + item.durationSec + 's</span>' +
        '<span class="sb-title">' + item.title + ' (' + item.company + ')</span></div>' +
        '<div class="sb-controls">' +
        '<button type="button" class="smallbtn" data-act="up" aria-label="Move up">↑</button>' +
        '<button type="button" class="smallbtn" data-act="down" aria-label="Move down">↓</button>' +
        '<button type="button" class="smallbtn" data-act="rm" aria-label="Remove">×</button></div>';
      li.querySelector('[data-act="up"]').onclick = () => {
        if (idx === 0) return;
        [sbIds[idx - 1], sbIds[idx]] = [sbIds[idx], sbIds[idx - 1]];
        persist(); renderDialog();
      };
      li.querySelector('[data-act="down"]').onclick = () => {
        if (idx >= sbIds.length - 1) return;
        [sbIds[idx + 1], sbIds[idx]] = [sbIds[idx], sbIds[idx + 1]];
        persist(); renderDialog();
      };
      li.querySelector('[data-act="rm"]').onclick = () => {
        sbIds.splice(idx, 1);
        persist(); renderDialog();
      };
      listEl.append(li);
    });
  }

  addBtn.onclick = () => {
    const cur = currentCut();
    if (!cur) return;
    const idx = sbIds.indexOf(cur.id);
    if (idx >= 0) {
      sbIds.splice(idx, 1);
      notify('Removed from storyboard');
    } else {
      if (sbIds.length >= 6) { notify('Storyboard is full (6 shots max)'); return; }
      sbIds.push(cur.id);
      notify('Added to storyboard (' + sbIds.length + '/6)');
    }
    persist();
  };

  openBtn.onclick = () => { renderDialog(); dlg.showModal(); };
  dlg.querySelector('.close').onclick = () => dlg.close();
  document.getElementById('sb-copy-link').onclick = () => {
    if (!sbIds.length) return notify('Add at least 1 shot first');
    copy(buildStoryboardUrl(location.origin, '/', sbIds), 'Storyboard link copied');
  };
  document.getElementById('sb-copy-remotion').onclick = () => {
    if (!sbIds.length) return notify('Add at least 1 shot first');
    copy(exportRemotionSpec(selectedShots()), 'Remotion JSON copied');
  };
  document.getElementById('sb-copy-premiere').onclick = () => {
    if (!sbIds.length) return notify('Add at least 1 shot first');
    copy(exportPremiereMarkersCsv(selectedShots()), 'Premiere CSV copied');
  };
  document.getElementById('sb-copy-ae').onclick = () => {
    if (!sbIds.length) return notify('Add at least 1 shot first');
    copy(exportAfterEffectsScript(selectedShots()), 'After Effects markers copied');
  };
  document.getElementById('sb-clear').onclick = () => {
    sbIds = [];
    persist();
    renderDialog();
    notify('Storyboard cleared');
  };

  window.addEventListener('popstate', syncAddButton);
  document.addEventListener('click', () => setTimeout(syncAddButton, 0));
  persist();
  if (fromUrl.length) {
    renderDialog();
  }
})();
