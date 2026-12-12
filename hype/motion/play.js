const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
Object.assign(drawings, {
  stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',
  library:
    '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  sliders:
    '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
  steps: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14M15 5v14"/>',
  compare:
    '<path d="M12 2v20M9 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4M15 5h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4"/>',
  more: '<path stroke-linecap="round" stroke-width="3" d="M5 12h.01M12 12h.01M19 12h.01"/>',
  keyboard:
    '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M9 15h6"/>',
  filter: '<path d="M2 6h20M5 12h14M9 18h6"/>',
  bookmark: '<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  shrink: '<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',
});
all('[data-icon]').forEach((e) => e.replaceWith(icon(e.dataset.icon)));
const catalog = motionLibrary(studies, paths),
  libraryOrder = catalog.search();
let shortlist = null,
  selectedCue = 0;
const storage = 'video-vocab/motion-v1',
  reduce = matchMedia('(prefers-reduced-motion: reduce)'),
  mobile = matchMedia('(max-width:920px)');
const stage = $('#stage'),
  list = $('#entries'),
  drawer = $('#drawer'),
  tabs = all('[role=tab]');
const base = { level: 60, seconds: 3.6 },
  thumbs = new Map(),
  prefs = new Map(),
  drafts = new Map();
let saved = new Set(),
  onlySaved = false,
  items = libraryOrder,
  reel = null,
  study,
  playing = false,
  t = 0,
  last = 0,
  raf,
  original = false,
  freeze = false;
try {
  saved = new Set(
    JSON.parse(localStorage.getItem(storage) || '[]').filter((id) => studies.some((s) => s.id === id)),
  );
  const settings = JSON.parse(localStorage.getItem(storage + '/settings') || '{}');
  for (const id of saved) {
    try {
      if (settings[id]) prefs.set(id, catalog.settings(settings[id]));
    } catch {}
  }
} catch {}
function storePreferences() {
  const settings = Object.fromEntries([...saved].map((id) => [id, prefs.get(id) || base]));
  try {
    localStorage.setItem(storage + '/settings', JSON.stringify(settings));
  } catch {}
}
const explorer = createExplorer();
const prefsNow = () => prefs.get(study.id) || base;
const sameAsBase = () => prefsNow().level === base.level && prefsNow().seconds === base.seconds;
const active = () => (original ? (sameAsBase() ? { level: 0, seconds: base.seconds } : base) : prefsNow());
const displayTime = (s) => s.toFixed(2);
function notify(message) {
  const e = $('#toast');
  ($('dialog[open]') || document.body).append(e);
  e.textContent = message;
  e.classList.add('on');
  clearTimeout(notify.id);
  notify.id = setTimeout(() => e.classList.remove('on'), 1800);
}
async function copy(value, success) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const e = document.createElement('textarea');
    e.value = value;
    ($('dialog[open]') || document.body).append(e);
    e.select();
    const ok = document.execCommand('copy');
    e.remove();
    if (!ok) {
      notify('Select the text and copy it manually');
      return;
    }
  }
  const targets = {
    'Prompt copied': '#copy',
    'Request copied': '#agent',
    'Request and settings copied': '#copy-intent',
    'Selection copied': '#copy-list',
    'Saved link copied': '#share-saved',
    'Selection fragment copied': '#share-saved',
    'Install command copied': '#install-copy',
    'Link copied with settings': '#share',
    'Settings fragment copied': '#share',
  };
  const b = targets[success] ? $(targets[success]) : null;
  if (!b) {
    notify(success);
    return;
  }
  if (!b.originalChildren) b.originalChildren = [...b.childNodes];
  b.style.minWidth = b.offsetWidth + 'px';
  b.classList.add('confirmed');
  const iconOnly = b.classList.contains('square');
  b.replaceChildren(icon('check'), ...(iconOnly ? [] : ['Copied']));
  const oldLabel = b.getAttribute('aria-label');
  if (iconOnly) {
    b.setAttribute('aria-label', success);
    notify(success);
  }
  clearTimeout(b.finish);
  b.finish = setTimeout(() => {
    b.replaceChildren(...b.originalChildren);
    b.originalChildren = null;
    b.classList.remove('confirmed');
    if (oldLabel) b.setAttribute('aria-label', oldLabel);
    b.style.minWidth = '';
  }, 1700);
}
function playingState(value) {
  if (value) {
    selectedCue = 0;
    $('#cue-label').hidden = true;
    all('#beats [aria-pressed=true]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  }
  playing = value;
  last = 0;
  cancelAnimationFrame(raf);
  $('#play').replaceChildren(icon(playing ? 'pause' : 'play'));
  for (const b of [$('#surface'), $('#play')])
    b.setAttribute('aria-label', (playing ? 'Pause' : 'Play') + ' animation');
  if (playing && !document.hidden && (!freeze || document.body.classList.contains('library')))
    raf = requestAnimationFrame(loop);
}
function paint() {
  const settings = active();
  draw(stage, study.id, t, settings.level / 100);
  $('#seek').value = t;
  $('.timeline').style.setProperty('--at', t * 100 + '%');
  $('#time').textContent = displayTime(t * settings.seconds);
  $('#seek').setAttribute('aria-valuetext', displayTime(t * settings.seconds) + ' seconds');
}
function loop(now) {
  if (!playing || document.hidden) return;
  if (freeze) {
    if (document.body.classList.contains('library')) {
      explorer.tick(now);
      raf = requestAnimationFrame(loop);
    }
    return;
  }
  if (last) {
    t += (Math.min(120, now - last) * Number($('#rate').value)) / 1000 / active().seconds;
    if (t >= 1 && advanceReel()) return;
    t %= 1;
  }
  last = now;
  paint();
  explorer.tick(now);
  raf = requestAnimationFrame(loop);
}
function size() {
  const box = stage.parentElement.getBoundingClientRect(),
    r = Math.min(devicePixelRatio, 2, 1950 / box.width);
  if (!box.width || !box.height) return;
  stage.width = Math.round(box.width * r);
  stage.height = Math.round(box.height * r);
  paint();
}
function cue(where, index = -1) {
  stopReel();
  playingState(false);
  t = clamp(where);
  selectedCue = index + 1;
  paint();
  $('#cue-label').hidden = index < 0;
  if (index >= 0) $('#cue-label').textContent = ['01   Start', '02   Change', '03   Finish'][index];
  all('#beats button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
}
function toggle() {
  stopReel();
  if (!playing) all('#beats button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  playingState(!playing);
}
function overlay() {
  freeze = !!$('dialog[open]') || document.body.classList.contains('library');
  playingState(playing);
}
function library(open) {
  open = open && mobile.matches;
  document.body.classList.toggle('library', open);
  $('#veil').hidden = !open;
  $('main').inert = open;
  $('header').inert = open;
  overlay();
  if (open) {
    $('#close-list').focus();
    list.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'nearest' });
  }
}
function menu(visible) {
  $('#links').classList.toggle('open', visible);
  $('#more').setAttribute('aria-expanded', visible);
}
function status() {
  $('#count').textContent = saved.size;
  $('#count').hidden = !saved.size;
  $('#saved').setAttribute('aria-label', 'Saved animations, ' + saved.size);
  $('#save span').textContent = saved.has(study.id) ? 'Saved' : 'Save';
  reelStatus();
  $('#save').setAttribute('aria-pressed', saved.has(study.id));
  $('#save').title = saved.has(study.id) ? 'Remove from saved' : 'Save animation';
  $('#save').setAttribute('aria-label', $('#save').title);
  $('#all').setAttribute('aria-pressed', !onlySaved);
  $('#saved').setAttribute('aria-pressed', onlySaved);
  const range = items.includes(study) ? items : libraryOrder;
  const num = (n) => String(n).padStart(2, '0');
  $('#position').textContent = num(range.indexOf(study) + 1) + ' / ' + num(range.length);
  $('#focus-count').textContent = $('#position').textContent;
  const path = $('#path-bar');
  path.hidden = !shortlist;
  if (shortlist) {
    const choices = shortlist.ids;
    $('#path-jump span').textContent = shortlist.title;
    $('#path-steps').replaceChildren(
      ...choices.map((id) => {
        const dot = document.createElement('i');
        dot.className = id === study.id ? 'active' : '';
        return dot;
      }),
    );
  }
  for (const [id, j] of [
    ['#previous', -1],
    ['#next', 1],
    ['#focus-next', 1],
    ['#focus-prev', -1],
  ]) {
    const b = $(id);
    b.disabled = range.length === 1;
    b.title =
      (j === 1 ? 'Next' : 'Previous') +
      ' · ' +
      range[(range.indexOf(study) + j + range.length) % range.length].title;
  }
}
function thumb(s) {
  if (thumbs.has(s.id)) return thumbs.get(s.id);
  const el = document.createElement('canvas');
  el.width = 244;
  el.height = 150;
  el.setAttribute('aria-hidden', 'true');
  const time =
    {
      stagger: 0.37,
      'kinetic-typography': 0.76,
      'per-character-animation': 0.62,
      'whip-pan-transition': 0.26,
      'light-sweep': 0.51,
      'per-line-reveal': 0.69,
      'particle-breakup': 0.35,
      'pixel-scatter': 0.31,
      'graphic-match-cut': 0.1,
      'polarity-switch': 0.5,
      'foreground-wipe': 0.44,
      'push-transition': 0.518,
      'card-stack': 0.39,
      odometer: 0.84,
    }[s.id] ?? 0.44;
  el.dataset.study = s.id;
  el.dataset.frame =
    s.fresh || s.links.some(([, link]) => link.includes('/more.js'))
      ? ({
          'impact-frame': 0.5,
          'zoom-cut': 0.67,
          'smash-cut': 0.64,
          'grid-lockup': 0.69,
          'stamp-mark': 0.72,
          'freeze-poster': 0.66,
          'loop-monogram': 0.77,
          'film-burn': 0.411,
          'negative-space': 0.71,
          'gear-mesh': 0.43,
          'search-filter': 0.38,
          'tile-logo': 0.71,
          'branch-growth': 0.78,
          'ink-plume': 0.735,
          'lens-stack': 0.765,
          'dot-to-word': 0.68,
          'upload-confirm': 0.55,
          'number-proof': 0.82,
          'signal-tear': 0.4,
          'type-portal': 0.22,
          starburst: 0.29,
          constellation: 0.3,
          shutters: 0.355,
          'button-morph': 0.74,
          'page-curl': 0.32,
          'fly-through': 0.24,
          'magnetic-type': 0.68,
          spectrum: 0.47,
          cradle: 0.48,
          'snow-globe': 0.23,
          eclipse: 0.485,
          'typewriter-reveal': 0.71,
          'annotation-pins': 0.7,
          'speech-to-transcript': 0.21,
          'shared-element': 0.7,
          'radial-color-wipe': 0.37,
          'lens-flare': 0.14,
          gimbal: 0.23,
        }[s.id] ?? s.beats[1][0])
      : time;
  thumbs.set(s.id, el);
  return el;
}
function results() {
  stopReel();
  const query = $('#search').value.trim(),
    family = $('#category').value;
  const scope = onlySaved ? saved : shortlist ? new Set(shortlist.ids) : null;
  items = catalog.search(query, {
    family,
    fresh: $('#fresh').getAttribute('aria-pressed') === 'true',
    ids: scope,
  });
  if (scope && !query) {
    const order = [...scope];
    items.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  }
  $('#collection').textContent = onlySaved ? 'Saved' : 'Animations';
  $('#setbar').hidden = !shortlist;
  $('#set-name').textContent = shortlist?.title || '';
  $('#favorites').hidden = !onlySaved || !items.length;
  $('#limit-note').hidden = items.length <= 12;
  $('#play-saved').disabled = items.length < 2;
  $('#share-saved').title =
    location.protocol === 'file:' ? 'Copy selection for another player' : 'Copy a link to these animations';
  $('#goals').disabled = onlySaved;
  $('#fresh').hidden = onlySaved || !!shortlist;
  $('#matches').textContent = items.length;
  $('#browse').setAttribute('aria-label', 'Browse ' + (onlySaved ? 'animations' : family || 'animations'));
  explorer.forget(list);
  list.replaceChildren();
  for (const s of items) {
    const b = document.createElement('button'),
      title = document.createElement('b'),
      family = document.createElement('span');
    b.className = 'entry';
    b.dataset.id = s.id;
    b.setAttribute('aria-current', s === study);
    title.textContent = s.title;
    family.textContent = s.family;
    title.append(family);
    const cv = thumb(s);
    b.append(cv, title);
    b.title = s.title;
    b.onclick = () => choose(s);
    list.append(explorer.tile(b, s));
    explorer.watch(cv);
  }
  if (!items.length) {
    const empty = document.createElement('div'),
      p = document.createElement('p'),
      clear = document.createElement('button');
    const none = onlySaved && !saved.size;
    empty.className = 'empty';
    empty.append(none ? 'No saved animations yet' : 'No matches');
    p.textContent = none
      ? 'Use the bookmark to keep an animation here.'
      : 'Try a shorter search or choose another category.';
    clear.textContent = none ? 'Explore animations' : 'Clear filters';
    clear.className = 'black';
    clear.onclick = () => browse(none ? false : onlySaved);
    empty.append(p, clear);
    list.append(empty);
  }
  list.scrollTop = 0;
  explorer.selectPicks(true);
  status();
}
function clearScope() {
  onlySaved = false;
  shortlist = null;
  $('#goals').value = '';
  $('#category').value = '';
  $('#search').value = '';
  $('#fresh').setAttribute('aria-pressed', 'false');
}
function setScope(ids) {
  clearScope();
  if (ids.length < 2) return;
  const goal = paths.find((p) => p.ids.join(',') === ids.join(','));
  shortlist = goal || { title: startSelection ? 'Agent selection' : 'Shared selection', ids };
  $('#goals').value = '';
}
function browse(savedOnly) {
  clearScope();
  urlForStudy(true);
  onlySaved = savedOnly;
  $('#fresh').setAttribute('aria-pressed', 'false');
  $('#fresh').hidden = onlySaved;
  $('#category').value = '';
  $('#search').value = '';
  results();
  menu(false);
  library(true);
}
function save(target = study) {
  const remove = saved.has(target.id);
  if (remove) saved.delete(target.id);
  else saved.add(target.id);
  try {
    localStorage.setItem(storage, JSON.stringify([...saved]));
    notify(remove ? 'Removed ' + target.title + ' from Saved' : target.title + ' added to Saved');
  } catch {
    notify(remove ? 'Removed for this session' : 'Saved for this session only');
  }
  storePreferences();
  for (const pin of all('[data-pin="' + target.id + '"]')) explorer.markPin(pin, target);
  if (onlySaved) {
    const y = list.scrollTop;
    const lost = list.contains(document.activeElement);
    results();
    list.scrollTop = y;
    if (lost) (list.querySelector('button') || $('#search')).focus({ preventScroll: true });
  } else status();
}
function selectTab(tab) {
  if (tab !== tabs[0]) stopReel();
  tabs.forEach((b) => {
    const selected = b === tab;
    b.setAttribute('aria-selected', selected);
    b.tabIndex = selected ? 0 : -1;
    document.getElementById(b.getAttribute('aria-controls')).hidden = !selected;
  });
  if (tab.id === 'prompt-tab') fitText();
  if (tab.id === 'source-tab') suggestions();
  if (tab.id !== 'beats-tab') $('#cue-label').hidden = true;
  document.body.dataset.tab = tab.id;
}
function writeBrief() {
  const p = prefsNow();
  return (
    study.prompt +
    '\n\nLoop over ' +
    p.seconds.toFixed(1) +
    ' seconds. ' +
    study.label +
    ' at ' +
    p.level +
    '% of the demo range.'
  );
}
function fitText() {
  const p = $('#prompt');
  if (!p.offsetWidth) return;
  p.style.height = 'auto';
  p.style.height = p.scrollHeight + 4 + 'px';
}
function edit(on) {
  const p = $('#prompt');
  p.readOnly = !on;
  $('#edit span').textContent = on ? 'Done' : 'Edit';
  $('#reset').hidden = !drafts.has(study.id);
  fitText();
  if (on) p.focus();
}
function sync() {
  const p = active(),
    chosen = prefsNow(),
    same = chosen.level === base.level && chosen.seconds === base.seconds;
  $('#knob').textContent = study.label;
  $('#intensity').setAttribute('aria-label', study.label);
  $('#intensity').value = p.level;
  $('#seconds').value = p.seconds;
  $('#level').textContent = p.level + '%';
  $('#duration').textContent = p.seconds.toFixed(1) + 's';
  $('#length').textContent = displayTime(p.seconds) + 's';
  for (const el of all('#tune input'))
    el.style.setProperty('--pct', ((el.value - el.min) / (el.max - el.min)) * 100 + '%');
  $('#restore').disabled = same;
  $('#compare').disabled = false;
  $('#compare').title = same
    ? 'Compare with the minimum ' + study.label.toLowerCase()
    : 'Switch between original and adjusted';
  $('#compare').setAttribute('aria-pressed', original);
  $('#compare span').textContent = original ? (same ? 'Show original' : 'Show mine') : 'Compare';
  $('#badge').hidden = !original;
  $('#badge').textContent = same
    ? study.id === 'stagger'
      ? 'All layers together'
      : study.label + ' · minimum'
    : 'Original settings';
  $('#restore').disabled = same && !original;
  $('#prompt').value = drafts.get(study.id) ?? writeBrief();
  edit(false);
  $('#beats').replaceChildren(
    ...study.beats.map(([at, line], i) => {
      const b = document.createElement('button'),
        stamp = document.createElement('time');
      stamp.textContent = displayTime(p.seconds * at) + 's';
      b.append(stamp, line);
      b.setAttribute('aria-pressed', i + 1 === selectedCue);
      b.onclick = () => cue(at, i);
      return b;
    }),
  );
  paint();
}
function fragment(ids = shortlist?.ids, includePause = true) {
  const set =
    ids?.includes(study.id) && ids.length > 1
      ? '&set=' +
        ids.join(',') +
        '&tune=' +
        ids
          .map((id) => {
            const { level, seconds } = prefs.get(id) || base;
            return level + 'x' + seconds;
          })
          .join(',')
      : '';
  const paused =
    includePause && !playing && !selectedCue ? { at: Number((t * prefsNow().seconds).toFixed(4)) } : {};
  const { level, seconds } = prefsNow();
  return catalog.selection(study.id + '?level=' + level + '&seconds=' + seconds + set, {
    beat: selectedCue,
    ...paused,
  }).fragment;
}
function requestForAgent() {
  const line =
    'Use $motion-studies to adapt ' +
    study.title +
    ' to my shot. Open ' +
    fragment() +
    ' and give me the key frames.';
  const edits = drafts.get(study.id);
  return line + (edits ? '\n\nMy direction\n' + edits : '');
}
function urlForStudy(replace = false, includePause = true) {
  if (!study) return;
  const hash = shortlist || !sameAsBase() ? fragment(shortlist?.ids, includePause) : '#' + study.id;
  if (location.hash === hash) return;
  try {
    history[replace ? 'replaceState' : 'pushState'](null, '', hash);
  } catch {
    /* Some embedded players disallow history. */
  }
}
function suggestions() {
  const choices = catalog.related(study.id, 3);
  const id = study.id;
  const root = $('#near');
  root.replaceChildren(
    ...choices.map((s) => {
      const b = document.createElement('button');
      const text = document.createElement('span'),
        label = document.createElement('b'),
        note = document.createElement('small');
      label.textContent = s.title;
      note.textContent = s.reason;
      text.append(label, note);
      const canvas = document.createElement('canvas');
      canvas.width = 172;
      canvas.height = 108;
      canvas.setAttribute('aria-hidden', 'true');
      b.append(canvas, text);
      b.onclick = () => {
        selectTab(tabs[0]);
        choose(catalog.requireId(s.id));
      };
      return b;
    }),
  );
  requestAnimationFrame(() => {
    if (study.id !== id || $('#source').hidden) return;
    root.querySelectorAll('canvas').forEach((canvas, i) => {
      const s = catalog.requireId(choices[i].id);
      draw(canvas, s.id, Number(thumb(s).dataset.frame), 0.6);
    });
  });
  $('#near-open').onclick = () => {
    openSelection([id, ...choices.map((s) => s.id)].join(','), true, true);
    selectTab(tabs[0]);
    shortlist.title = 'Related to ' + study.title;
    results();
  };
}
function refs() {
  const root = $('#examples');
  root.replaceChildren();
  const more = studies.filter((s) => s.family === study.family);
  const suggested = new Set(catalog.related(study.id, 3).map((s) => s.id));
  const other = more
    .slice(1)
    .map((_, i) => more[(more.indexOf(study) + 1 + i) % more.length])
    .find((s) => !suggested.has(s.id));
  const related = document.createElement('a');
  related.href = '#' + other.id;
  related.textContent = 'Try ' + other.title;
  related.append(icon('next'));
  related.onclick = (e) => {
    e.preventDefault();
    selectTab(tabs[0]);
    choose(other);
  };
  for (const [label, url] of [...study.links, ['Study on GitHub', study.page]]) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = url;
    a.rel = 'noopener noreferrer';
    a.target = '_blank';
    a.append(icon('external'));
    root.append(a);
  }
  root.append(related);
  if (!$('#source').hidden) suggestions();
}
function choose(s, push = true, fromReel = false) {
  if (!fromReel) stopReel();
  library(false);
  if (shortlist && !shortlist.ids.includes(s.id)) {
    clearScope();
    results();
  }
  study = s;
  selectedCue = 0;
  t = reduce.matches && !fromReel ? s.beats[1][0] : s.id === 'stagger' ? 0.16 : 0;
  original = false;
  $('#cue-label').hidden = true;
  $('#focus-name').textContent = s.title;
  $('#focus-note').textContent = s.description;
  $('#title').textContent = s.title;
  $('#description').textContent = s.description;
  $('#group').textContent = s.family;
  stage.setAttribute('aria-label', s.title);
  document.title = s.title + ' · Frame Tricks';
  if (push) urlForStudy(false, false);
  for (const el of list.querySelectorAll('.entry')) el.setAttribute('aria-current', el.dataset.id === s.id);
  const selected = list.querySelector('[aria-current=true]');
  if (selected && !mobile.matches) selected.scrollIntoView({ block: 'nearest' });
  explorer.selectPicks();
  status();
  refs();
  sync();
  playingState(fromReel || !reduce.matches);
  window.scrollTo(0, 0);
  if (!reduce.matches)
    stage.animate(
      [
        { opacity: 0.7, transform: 'scale(1.025)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 210, easing: 'ease-out' },
    );
}
function next(dir) {
  const range = items.includes(study) ? items : libraryOrder;
  if (range.length > 1) choose(range[(range.indexOf(study) + dir + range.length) % range.length]);
}
function openSelection(value, push = false, retain = false) {
  const chosen = catalog.selection(value);
  setScope(chosen.ids);
  if (!retain && value.includes('?')) for (const id of chosen.ids) prefs.set(id, chosen.tuning[id]);
  choose(catalog.requireId(chosen.id), false);
  results();
  if (chosen.beat) {
    selectTab($('#beats-tab'));
    cue(study.beats[chosen.beat - 1][0], chosen.beat - 1);
  }
  if (chosen.at !== null) cue(chosen.at / chosen.seconds);
  if (push) urlForStudy();
  if (!mobile.matches) list.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'nearest' });
}
function route() {
  try {
    openSelection(location.hash || startSelection || libraryOrder[0].id);
  } catch (e) {
    if (!/study ID|Duration|level|selection|beat|IDs|setting|time in seconds/i.test(e.message)) throw e;
    openSelection(libraryOrder[0].id);
    notify('Unknown selection. Showing the first animation.');
  }
}
function expand() {
  const on = document.body.classList.toggle('focus');
  $('#expand').setAttribute('aria-pressed', on);
  $('#expand').setAttribute('aria-label', on ? 'Exit expanded view' : 'Expand animation');
  $('#expand').replaceChildren(icon(on ? 'shrink' : 'maximize'));
  for (const node of [$('header'), drawer, ...all('.studio > :not(#player)')]) node.inert = on;
  size();
}
for (const cat of [...new Set(studies.map((s) => s.family))].sort()) $('#category').add(new Option(cat, cat));
$('#fresh').onclick = () => {
  const el = $('#fresh');
  el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true');
  results();
};
for (const p of paths) $('#goals').add(new Option(p.title, p.id));
$('#goals').onchange = () => {
  const path = $('#goals').value;
  if (!path) return browse(false);
  openSelection(catalog.path(path).ids.join(','), true, true);
  selectTab(tabs[0]);
};
$('#clear-set').onclick = () => browse(false);
$('#path-jump').onclick = () => library(true);
$('#path-clear').onclick = () => {
  clearScope();
  urlForStudy(true);
  results();
};
$('#category').onchange = results;
$('#search').oninput = results;
$('#search').addEventListener('paste', (e) => {
  const value = e.clipboardData?.getData('text')?.trim();
  if (!value || !value.includes('#')) return;
  const hash = value.match(/#[a-z][a-z0-9-]*(?:\?[a-zA-Z0-9.,%&=-]+)?/)?.[0];
  if (!hash) return;
  try {
    catalog.selection(hash);
  } catch {
    return;
  }
  e.preventDefault();
  openSelection(hash, true);
  notify('Opened selection');
});
$('#search').onkeydown = (e) => {
  if (e.key === 'Enter') list.querySelector('.entry')?.click();
};
$('#all').onclick = () => browse(false);
$('#saved').onclick = () => browse(true);
$('#save').onclick = () => save();
$('#browse').onclick = () => {
  if (onlySaved) browse(false);
  else library(true);
};
$('#close-list').onclick = $('#veil').onclick = () => library(false);
$('#more').onclick = () => menu(!$('#links').classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!e.target.closest('#links,#more')) menu(false);
});
$('#reel').onclick = startReel;
$('#reel-stop').onclick = stopReel;
$('#previous').onclick = () => next(-1);
$('#next').onclick = () => next(1);
$('#play').onclick = $('#surface').onclick = toggle;
$('#expand').onclick = $('#exit').onclick = expand;
$('#focus-prev').onclick = () => next(-1);
$('#focus-next').onclick = () => next(1);
$('#restart').onclick = () => {
  cue(0);
  playingState(true);
};
$('#seek').oninput = (e) => cue(Number(e.target.value));
$('#step-left').onclick = () => cue(t - 1 / (60 * active().seconds));
$('#step-right').onclick = () => cue(t + 1 / (60 * active().seconds));
$('#intensity').oninput = $('#seconds').oninput = (e) => {
  stopReel();
  const k = e.target.id === 'seconds' ? 'seconds' : 'level';
  prefs.set(study.id, { ...prefsNow(), [k]: +e.target.value });
  original = false;
  if (saved.has(study.id)) storePreferences();
  if (!playing && !selectedCue && k === 'level') t = study.beats[1][0];
  sync();
};
$('#compare').onclick = () => {
  stopReel();
  original = !original;
  sync();
  if (!original) notify(sameAsBase() ? 'Original settings' : 'Your settings');
};
$('#restore').onclick = () => {
  stopReel();
  prefs.delete(study.id);
  if (saved.has(study.id)) storePreferences();
  original = false;
  sync();
  notify('Original settings restored');
};
$('#share').onclick = () => {
  const url = new URL(location.href);
  url.hash = fragment();
  copy(
    location.protocol === 'file:' ? url.hash : url.href,
    location.protocol === 'file:' ? 'Settings fragment copied' : 'Link copied with settings',
  );
};
$('#edit').onclick = () => edit($('#prompt').readOnly);
$('#prompt').oninput = (e) => {
  drafts.set(study.id, e.target.value);
  $('#reset').hidden = false;
  fitText();
};
$('#copy').onclick = () => {
  const v = $('#prompt').value;
  if (v.trim()) copy(v, 'Prompt copied');
  else {
    notify('Enter a prompt first');
    edit(true);
  }
};
$('#reset').onclick = () => {
  drafts.delete(study.id);
  $('#prompt').value = writeBrief();
  edit(false);
};
$('#copy-intent').onclick = () => copy(requestForAgent(), 'Request and settings copied');
function savedFragment() {
  const ids = items.slice(0, 12).map((s) => s.id);
  const first = prefs.get(ids[0]) || base;
  const info = ids
    .map((id) => {
      const pref = prefs.get(id) || base;
      return pref.level + 'x' + pref.seconds;
    })
    .join(',');
  return ids.includes(study.id)
    ? fragment(ids)
    : catalog.selection(
        ids.join(',') + '?level=' + first.level + '&seconds=' + first.seconds + '&tune=' + info,
      ).fragment;
}
$('#play-saved').onclick = () => {
  if (items.length < 2) return;
  stopReel();
  startReel();
};
$('#share-saved').onclick = () => {
  if (!items.length) return;
  const url = new URL(location.href);
  url.hash = savedFragment();
  const offline = location.protocol === 'file:';
  copy(offline ? url.hash : url.href, offline ? 'Selection fragment copied' : 'Saved link copied');
};
$('#copy-list').onclick = () => {
  if (!items.length) return;
  copy(
    'Use $motion-studies to compare ' +
      savedFragment() +
      ' for my shot. Make one playable shortlist and explain what changes in each option.',
    'Selection copied',
  );
};
let skillTarget = 'codex';
function hostSelect(target) {
  skillTarget = target;
  all('#hosts button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.target === target));
  $('#install').textContent = 'npx skills add AdamBerri/video-vocab --skill motion-studies -a ' + target;
  $('#skill-dir').textContent = target === 'codex' ? '.agents/skills/' : '.claude/skills/';
}
all('#hosts button').forEach((b) => (b.onclick = () => hostSelect(b.dataset.target)));
hostSelect('codex');
$('#install-copy').onclick = () => copy($('#install').textContent, 'Install command copied');
$('#agent').onclick = () => {
  const message = requestForAgent();
  copy(
    skillTarget === 'codex' ? message : message.replace('Use $motion-studies', '/motion-studies'),
    'Request copied',
  );
};
for (const [b, d] of [
  ['#help', '#shortcuts'],
  ['#open-skill', '#skill'],
]) {
  const modal = $(d);
  $(b).onclick = () => {
    menu(false);
    if (d === '#skill') {
      const setting = prefsNow();
      $('#agent-example').textContent =
        'Adapt ' +
        study.title +
        ' to my shot. Use ' +
        setting.seconds.toFixed(1) +
        ' seconds and keep ' +
        study.label.toLowerCase() +
        ' at ' +
        setting.level +
        '%.' +
        (selectedCue ? ' Inspect beat ' + selectedCue + '.' : '');
    }
    modal.showModal();
    overlay();
  };
  modal.querySelector('.close').onclick = () => modal.close();
  modal.onclose = () => {
    document.body.append($('#toast'));
    overlay();
  };
}
for (const tab of tabs) {
  tab.onclick = () => selectTab(tab);
  tab.onkeydown = (e) => {
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      const el = tabs[(tabs.indexOf(tab) + (e.key === 'ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length];
      el.focus();
      selectTab(el);
    }
  };
}
let swipe;
$('#surface').ontouchstart = (e) => (swipe = e.touches[0]);
$('#surface').addEventListener(
  'touchend',
  (e) => {
    if (!swipe) return;
    const dx = e.changedTouches[0].clientX - swipe.clientX,
      dy = e.changedTouches[0].clientY - swipe.clientY;
    if (abs(dx) > 48 && abs(dx) > abs(dy) * 1.35) {
      e.preventDefault();
      next(dx < 0 ? 1 : -1);
    }
    swipe = null;
  },
  { passive: false },
);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('dialog[open]')) {
    e.preventDefault();
    $('dialog[open]').close();
    overlay();
    return;
  }
  if (e.altKey || e.ctrlKey || e.metaKey || $('dialog[open]')) return;
  const focus = document.body.classList.contains('focus');
  if (e.key === 'Tab' && document.body.classList.contains('library')) {
    const a = $('#close-list'),
      b = list.lastElementChild?.querySelector('button:last-child') || list.lastElementChild;
    if (e.shiftKey && e.target === a) {
      b.focus();
      e.preventDefault();
    }
    if (!e.shiftKey && e.target === b) {
      a.focus();
      e.preventDefault();
    }
    return;
  }
  if (e.key === 'Escape') {
    if (focus) expand();
    else if (reel) stopReel();
    else if (document.body.classList.contains('library')) library(false);
    else if (e.target === $('#search')) {
      $('#search').value = '';
      results();
      e.target.blur();
    } else menu(false);
    return;
  }
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  const actions = {
    ArrowRight: () => next(1),
    ArrowLeft: () => next(-1),
    ',': () => $('#step-left').click(),
    '.': () => $('#step-right').click(),
    f: expand,
    r: startReel,
  };
  if (!focus) {
    actions['/'] = () => {
      library(true);
      $('#search').focus();
    };
    actions.s = () => save();
  }
  if (!e.target.closest('button,a')) actions[' '] = toggle;
  if (!document.body.classList.contains('library') && Object.hasOwn(actions, e.key)) {
    e.preventDefault();
    actions[e.key]();
  }
});
window.onhashchange = route;
document.addEventListener('visibilitychange', () => playingState(playing));
mobile.onchange = () => {
  explorer.selectPicks(true);
  library(false);
  menu(false);
};
reduce.onchange = () => {
  if (reduce.matches) {
    explorer.updatePreviews(false);
    cue(0.38);
  }
};
selectTab(tabs[0]);
route();
results();
size();
new ResizeObserver(size).observe(stage.parentElement);
document.fonts.ready.then(() => {
  explorer.resetPicks();
  thumbs.clear();
  results();
  paint();
  fitText();
  if (!mobile.matches) list.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'nearest' });
});
offerIntroduction();
let encoding = false;
$('#make-gif').onclick = async () => {
  if (encoding) return;
  stopReel();
  menu(false);
  const button = $('#make-gif'),
    status = button.querySelector('span');
  const { id, title } = study,
    { level, seconds } = prefsNow();
  encoding = true;
  button.disabled = true;
  const progress = $('#exporting');
  progress.hidden = false;
  progress.style.setProperty('--done', '0%');
  $('#percent').textContent = '0%';
  try {
    button.setAttribute('aria-busy', 'true');
    const blob = await renderMotionGIF(id, level, seconds, async (n, count) => {
      if (n % 2 === 0) {
        status.textContent = Math.round((n / count) * 100) + '%';
        $('#percent').textContent = status.textContent;
        progress.style.setProperty('--done', status.textContent);
        await new Promise((resolve) => setTimeout(resolve, 4));
      }
    });
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = id + '-' + level + '-' + seconds.toFixed(1) + 's.gif';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    notify('GIF ready · ' + title);
  } catch {
    notify('Could not make GIF in this browser.');
  } finally {
    button.disabled = encoding = false;
    status.textContent = 'Export GIF';
    progress.hidden = true;
    button.removeAttribute('aria-busy');
  }
};
