import { makeFinder } from './finder.mjs';
import { studio, artworkReady } from './studio.js';
import { waveform, audition } from './sound.js';
import { icon } from './icons.js';
import { paired } from './paired.js';
import { ad, proof, ui, process, delivery } from './stories.js';
import { motion, shape, type } from './moves.js';
import { product, light, look, transition, comp } from './finish.js';
import { defect, direction, audio, duration, playSound } from './diagnose.js';

const scenes = {
  studio,
  wave: waveform,
  ad,
  proof,
  ui,
  process,
  delivery,
  motion,
  shape,
  type,
  product,
  light,
  look,
  transition,
  comp,
  defect,
  direction,
  audio,
  paired,
};
const $ = (selector) => document.querySelector(selector);
const el = (name, classes, value) => {
  const item = document.createElement(name);
  if (classes) item.className = classes;
  if (value !== undefined) item.textContent = value;
  return item;
};
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
const detail = $('#detail'),
  contents = $('#detail-content');
const cards = $('#cards'),
  filters = $('#filters'),
  search = $('#search');
function preview(term, canvas, t = initialPoster) {
  const [scene, mode] = term.scene.split(':');
  const context = canvas.getContext('2d');
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.globalAlpha = 1;
  context.globalCompositeOperation = 'source-over';
  context.filter = 'none';
  context.clearRect(0, 0, canvas.width, canvas.height);
  const scale = canvas.width / 480;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.save();
  scenes[scene](context, mode, t);
  context.restore();
}
function canvasFor(term, time = initialPoster, large = false) {
  const canvas = el('canvas');
  const scale = large ? Math.min(3, Math.max(2, Math.ceil(devicePixelRatio))) : 1.5;
  canvas.width = 480 * scale;
  canvas.height = 270 * scale;
  canvas.setAttribute('aria-hidden', 'true');
  preview(term, canvas, time);
  return canvas;
}
const initialPoster = 0.57;
const savedKey = 'video-vocab.favorites.v1';
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem(savedKey) || '[]'));
} catch {}
const view = { mode: 'comparisons', category: '', limit: 18 };
let library,
  pairIndex = 0,
  mainPlayer,
  modalPlayer,
  activePreview,
  mainVisible = true;
const addr = (type, id) => '/' + type + '/' + id + '/';
const url = (path) => new URL(path, location.origin).href;
const isSound = (item) => /^(audio:|wave:|ad:verbal)/.test(item.scene);
const keyOf = (item) => addr(item.options ? 'comparisons' : 'terms', item.id);
const labelOf = (item) => item.name || item.options.map((v) => v.name).join(' vs. ');
const promptOf = (item) => item.prompt || item.options.map((o) => o.name + '\n' + o.prompt).join('\n\n');
function button(label, symbol, act, classes = 'btn', visible = true) {
  const btn = el('button', classes);
  btn.type = 'button';
  btn.title = label;
  btn.setAttribute('aria-label', label);
  if (symbol) btn.append(icon(symbol));
  if (visible) btn.append(el('span', '', label));
  btn.onclick = act;
  return btn;
}
function toast(text) {
  const node = $(detail.open ? '#detail-toast' : '#toast');
  node.textContent = text;
  node.classList.add('on');
  clearTimeout(node.timer);
  node.timer = setTimeout(() => node.classList.remove('on'), 1950);
}
async function copy(value, btn, message = 'Prompt copied') {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const target = detail.open ? detail : document.body,
      input = el('textarea');
    input.value = value;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    target.append(input);
    input.select();
    const ok = document.execCommand('copy');
    input.remove();
    if (!ok) {
      toast('Select the prompt text to copy it.');
      return;
    }
  }
  toast(message);
  const drawing = btn?.querySelector('svg');
  if (drawing) {
    drawing.replaceWith(icon('check'));
    clearTimeout(btn.timer);
    btn.timer = setTimeout(
      () => btn.querySelector('svg')?.replaceWith(icon(btn.dataset.original || 'copy')),
      1300,
    );
  }
}
function copyButton(item, caption = 'Copy prompt') {
  const b = button(caption, 'copy', () => copy(promptOf(item), b), 'btn copy');
  b.setAttribute('aria-label', caption + ' for ' + labelOf(item));
  return b;
}
function linkButton(item) {
  const b = button(
    'Copy link',
    'link',
    () => {
      const query = item.options ? '?pick=' + (selected.get(item.id) === 0 ? 'A' : 'B') : '';
      copy(url(keyOf(item) + query), b, 'Link copied');
    },
    'tool link',
    false,
  );
  b.dataset.original = 'link';
  return b;
}
function refreshSaved() {
  $('#saved-count').textContent = saved.size;
  for (const btn of document.querySelectorAll('[data-bookmark]')) {
    const on = saved.has(btn.dataset.bookmark);
    btn.setAttribute('aria-pressed', on);
    btn.title = on ? 'Remove from saved' : 'Save';
    btn.setAttribute('aria-label', btn.title + ' · ' + btn.dataset.name);
  }
}
function bookmark(item) {
  const key = keyOf(item);
  const b = button(
    'Save',
    'save',
    () => {
      if (saved.has(key)) saved.delete(key);
      else saved.add(key);
      try {
        localStorage.setItem(savedKey, JSON.stringify([...saved]));
        toast(saved.has(key) ? 'Saved on this device' : 'Removed from saved');
      } catch {
        toast('Changes apply for this visit only');
      }
      if (view.mode === 'saved') render();
      refreshSaved();
    },
    'tool bookmark',
    false,
  );
  b.dataset.bookmark = key;
  b.dataset.name = labelOf(item);
  return b;
}
function playAudio(item) {
  const [scene, mode] = item.scene.split(':');
  return scene === 'wave' ? audition(mode) : playSound(mode);
}

// Both canvases read the same normalized clock. Manual scrubbing always pauses audio.
function transport(items, canvases, video) {
  const bar = el('div', 'transport');
  const progress = el('input', 'scrub');
  progress.type = 'range';
  progress.min = 0;
  progress.max = 1000;
  progress.step = 1;
  progress.setAttribute('aria-label', 'Scrub through the example');
  const time = el('span', 'clock');
  const speed = el('select', 'speed');
  speed.setAttribute('aria-label', 'Playback speed');
  for (const rate of [0.25, 0.5, 1, 1.5, 2])
    speed.append(new Option(rate + '×', rate, false, rate === 1));
  let pos = prefersReduced.matches ? initialPoster : 0,
    since = 0,
    frame,
    playing = false,
    stopAudio,
    done = false;
  const length = () => (video?.duration ? video.duration * 1000 : duration);
  const audible = items.some(isSound);
  const toggle = button('Play', 'play', () => (playing ? pause() : play()), 'tool toggle', false);
  const reset = button(
    'Restart',
    'restart',
    () => {
      pause();
      seek(0);
      play();
    },
    'tool reset',
    false,
  );
  const paint = () => {
    if (!video) canvases.forEach((canvas, i) => preview(items[i], canvas, Math.min(pos, 0.9999)));
    progress.value = Math.round(1000 * pos);
    progress.style.setProperty('--at', pos * 100 + '%');
    const label = ((pos * length()) / 1000).toFixed(1) + 's';
    time.textContent = label + ' / ' + (length() / 1000).toFixed(1) + 's';
    progress.setAttribute('aria-valuetext', label);
  };
  const setPlaying = (value) => {
    playing = value;
    toggle.replaceChildren(icon(playing ? 'pause' : 'play'));
    toggle.title = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', toggle.title);
  };
  function pause() {
    if (playing) setPlaying(false);
    if (audible && items.length === 1) {
      toggle.title = 'Play with sound';
      toggle.setAttribute('aria-label', toggle.title);
    }
    cancelAnimationFrame(frame);
    video?.pause();
    stopAudio?.();
    stopAudio = null;
    speed.disabled = false;
  }
  function seek(value) {
    pos = clamp01(value);
    if (video && video.readyState) video.currentTime = (pos * length()) / 1000;
    paint();
  }
  function tick(now) {
    if (!playing || done) return;
    if (video) pos = (video.currentTime * 1000) / length();
    else pos += (Math.max(0, now - since) * Number(speed.value)) / length();
    since = now;
    if (pos >= 1 || video?.ended) {
      if (prefersReduced.matches || stopAudio) {
        pause();
        seek(1);
        return;
      }
      pos %= 1;
      if (video) {
        video.currentTime = 0;
        video.play().catch(pause);
      }
    }
    paint();
    frame = requestAnimationFrame(tick);
  }
  function play(sound) {
    if (done) return;
    pause();
    if (pos >= 0.999 || sound) seek(0);
    if (sound) {
      speed.value = '1';
      speed.disabled = true;
      stopAudio = playAudio(sound);
    }
    since = performance.now();
    setPlaying(true);
    if (video) {
      video.playbackRate = Number(speed.value);
      video.play().catch(pause);
    }
    frame = requestAnimationFrame(tick);
  }
  function step(delta) {
    pause();
    seek(pos + (delta * 1000) / 30 / length());
  }
  progress.oninput = () => {
    pause();
    seek(Number(progress.value) / 1000);
  };
  progress.onkeydown = (e) => {
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  if (video) video.onloadedmetadata = () => seek(pos);
  speed.onchange = () => {
    if (video) video.playbackRate = Number(speed.value);
  };
  bar.append(toggle, reset, progress, time, speed);
  if (audible && items.length === 1) {
    toggle.onclick = () => (playing ? pause() : play(items[0]));
    reset.onclick = () => play(items[0]);
    speed.hidden = true;
    toggle.title = 'Play with sound';
    toggle.setAttribute('aria-label', toggle.title);
  }
  paint();
  return {
    bar,
    play,
    pause,
    step,
    toggle: () => toggle.click(),
    isPlaying: () => playing,
    destroy() {
      done = true;
      pause();
      if (video) video.onloadedmetadata = null;
    },
  };
}
function clamp01(p) {
  return Math.max(0, Math.min(p, 1));
}
const field = $('#edit-note'),
  matches = $('#matches'),
  output = $('#output-prompt'),
  result = $('#result');
const drafts = new Map(),
  selected = new Map();
let find,
  active = -1,
  suggestions = [],
  currentKey = '',
  initialText = '',
  currentNote = '';
function fitPrompt() {
  output.style.height = 'auto';
  output.style.height = output.scrollHeight + 2 + 'px';
}
function chooseSide(pair, index, explicit = false) {
  if (explicit && !detail.open)
    history.replaceState({}, '', keyOf(pair) + '?pick=' + (index ? 'B' : 'A'));
  selected.set(pair.id, index);
  const option = pair.options[index];
  for (const [i, side] of [...document.querySelectorAll('.compare-grid .side')].entries()) {
    const on = i === index;
    side.classList.toggle('chosen', on);
    side.querySelector('.pick').setAttribute('aria-pressed', String(on));
    side.querySelector('.scene')?.setAttribute('aria-pressed', String(on));
  }
  currentKey = pair.id + '-' + index;
  initialText = option.prompt;
  output.value = drafts.get(currentKey) ?? initialText;
  $('#result-name').textContent = option.name + ' prompt';
  $('#revert').hidden = output.value === initialText;
  const term = library.terms.find((t) => t.name === option.name);
  const detailBtn = $('#show-definition');
  detailBtn.hidden = !term;
  detailBtn.onclick = () => term && openTerm(term);
  detailBtn.textContent = 'Definition ↗';
  result.hidden = false;
  fitPrompt();
}
function hideMatches() {
  matches.hidden = true;
  field.setAttribute('aria-expanded', 'false');
  field.removeAttribute('aria-activedescendant');
  active = -1;
}
function browseNote(pair, note) {
  hideMatches();
  field.blur();
  selectPair(pair, note);
}
function highlight(index) {
  active = index;
  for (const [i, node] of [...matches.children].entries())
    node.setAttribute('aria-selected', String(i === active));
  if (active >= 0) {
    field.setAttribute('aria-activedescendant', 'match-' + active);
    if (active > 0) $('#match-' + active)?.scrollIntoView({ block: 'nearest' });
  } else field.removeAttribute('aria-activedescendant');
}
function showMatches(submitted = false) {
  const note = field.value.trim(),
    results = find(note);
  if (!note && !submitted) {
    hideMatches();
    return;
  }
  matches.replaceChildren();
  suggestions = results;
  if (!results.length) {
    if (!submitted) {
      matches.append(
        el('p', 'hint', 'Try a detail like “soften the background” or “make the title pop”.'),
      );
    } else {
      matches.append(el('p', 'hint', 'Which part of the edit should change?'));
      suggestions = ['flat-pan-parallax', 'title-motion', 'hidden-cut', 'key', 'echo'].map((id, i) => ({
        pair: library.pairs.find((x) => x.id === id),
        scope: ['Camera movement', 'Text animation', 'Scene transition', 'Lighting', 'Sound'][i],
      }));
    }
  }
  for (const [i, { pair, scope }] of suggestions.entries()) {
    const row = el('div', 'match');
    row.id = 'match-' + i;
    row.setAttribute('role', 'option');
    row.append(
      el('strong', '', scope || labelOf(pair)),
      el('span', '', scope ? labelOf(pair) : pair.example),
    );
    row.onpointerdown = (e) => e.preventDefault();
    row.onclick = () => browseNote(pair, scope ? pair.example : field.value.trim());
    matches.append(row);
  }
  matches.hidden = false;
  field.setAttribute('aria-expanded', 'true');
  highlight(results.length && results[0].match === 2 ? 0 : -1);
  $('#match-status').textContent = suggestions.length
    ? suggestions.length + ' suggestions. Use the arrow keys to choose.'
    : 'Try a more specific note.';
}
function setupIntake() {
  find = makeFinder(library.pairs, library.notes);
  field.onfocus = () => field.select();
  field.oninput = () => showMatches();
  field.onblur = () => {
    if (matches.hidden) field.value = currentNote;
  };
  field.onkeydown = (e) => {
    if (e.key === 'Escape') {
      hideMatches();
      field.value = currentNote;
      field.blur();
      return;
    }
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    if (matches.hidden) showMatches(true);
    if (suggestions.length)
      highlight(
        active < 0
          ? e.key === 'ArrowUp'
            ? suggestions.length - 1
            : 0
          : (active + (e.key === 'ArrowUp' ? -1 : 1) + suggestions.length) % suggestions.length,
      );
  };
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('#find-edit')) {
      hideMatches();
      field.value = currentNote;
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('#find-edit')) {
      hideMatches();
      field.value = currentNote;
    }
  });
  $('#find-edit').onsubmit = (e) => {
    e.preventDefault();
    const note = field.value.trim();
    if (active >= 0 && !matches.hidden) {
      const { pair, scope } = suggestions[active];
      return browseNote(pair, scope ? pair.example : note);
    }
    const [first, runner] = find(note);
    if (
      first &&
      (first.match === 2 || (first.match >= 0.55 && (!runner || first.match - runner.match >= 0.14)))
    )
      return browseNote(first.pair, note);
    showMatches(true);
    field.focus();
  };
  for (const btn of document.querySelectorAll('[data-example]'))
    btn.onclick = () => {
      const pair = library.pairs.find((x) => x.id === btn.dataset.example);
      browseNote(pair, btn.textContent);
    };
  output.oninput = () => {
    drafts.set(currentKey, output.value);
    $('#revert').hidden = initialText === output.value;
    fitPrompt();
  };
  $('#revert').onclick = () => {
    output.value = initialText;
    drafts.delete(currentKey);
    $('#revert').hidden = true;
    fitPrompt();
  };
  $('#copy-result').onclick = () => {
    if (output.value.trim()) copy(output.value, $('#copy-result'));
    else {
      output.focus();
      toast('Enter a prompt or choose Reset.');
    }
  };
  $('#agent-copy').onclick = () => {
    if (!output.value.trim()) {
      output.focus();
      toast('Enter a prompt or choose Reset.');
      return;
    }
    const pair = library.pairs[pairIndex],
      opt = pair.options[selected.get(pair.id)];
    const combined = [
      'My editing note',
      currentNote,
      '',
      'I chose ' + opt.name + '.',
      output.value.trim(),
      '',
      'Adapt this technique to my footage. Keep my subject, timing, framing and brand assets unless I asked to change them. Treat details specific to the example as adjustable.',
    ].join('\n');
    copy(combined, $('#agent-copy'), 'Agent request copied');
  };
  $('#agent-copy').dataset.original = 'terminal';
  window.addEventListener('resize', fitPrompt);
  document.fonts.ready.then(fitPrompt);
}

function hero(pair, noteText) {
  currentNote = noteText || pair.example;
  field.value = currentNote;
  field.title = currentNote;
  for (const b of document.querySelectorAll('[data-example]'))
    b.classList.toggle('used', pair.id === b.dataset.example);

  mainPlayer?.destroy();
  pairIndex = library.pairs.indexOf(pair);
  const head = el('div', 'feature-head'),
    heading = el('div');
  const eyebrow = el('div', 'eyebrow');
  eyebrow.append(
    el('span', 'cat', pair.category),
    el('span', 'sep', '/'),
    el('span', '', String(pairIndex + 1).padStart(3, '0') + ' of ' + library.pairs.length),
  );
  const h = el('h2', 'question', pair.question);
  heading.append(eyebrow, h);
  const nav = el('div', 'pairnav');
  nav.append(
    button(
      'Shuffle',
      'shuffle',
      () => go(1 + Math.floor(Math.random() * (library.pairs.length - 1))),
      'tool shuffle',
      false,
    ),
    button('Previous comparison', 'back', () => go(-1), 'btn prev', false),
    button('Next', 'next', () => go(1), 'btn next'),
  );
  nav.lastChild.setAttribute('aria-label', 'Next comparison');
  head.append(heading, nav);
  const grid = el('div', 'compare-grid'),
    canvases = [];
  let film;
  if (pair.preview) {
    film = el('video', 'legacy');
    film.src = pair.preview;
    film.poster = pair.poster;
    film.muted = true;
    film.playsInline = true;
    film.setAttribute('aria-label', labelOf(pair));
    grid.append(film);
    film.onclick = (e) => chooseSide(pair, Number(e.offsetX > film.clientWidth / 2), true);
  }
  pair.options.forEach((v, i) => {
    const side = el('article', 'side');
    const pick = () => chooseSide(pair, i, true);
    const media = button('Select ' + (i ? 'B' : 'A') + ' · ' + v.name, null, pick, 'scene', false);
    const tag = el('span', 'tag', i ? 'B' : 'A');
    if (!film) {
      const canvas = canvasFor(v, initialPoster, true);
      if (pair.id !== 'flat-pan-parallax') canvas.dataset.full = '';
      canvases.push(canvas);
      media.append(canvas, tag);
      side.append(media);
    }
    const info = el('div', 'sideinfo');
    const choice = button('Choose ' + (i ? 'B' : 'A') + ' · ' + v.name, null, pick, 'pick', false);
    const check = el('span', 'radio');
    check.append(icon('check'));
    const text = el('span', 'sidecopy');
    text.append(el('strong', '', v.name));
    if (v.label) text.append(el('span', '', v.label));
    if (film) choice.append(el('span', 'movietag', i ? 'B' : 'A'));
    choice.append(text, check);
    info.append(choice);
    if (isSound(v)) {
      const hear = button(
        'Listen to ' + (i ? 'B' : 'A'),
        'sound',
        () => {
          pick();
          mainPlayer.play(v);
        },
        'tool listen',
        false,
      );
      info.prepend(hear);
    }
    side.append(info);
    grid.append(side);
  });
  mainPlayer = transport(pair.options, canvases, film);
  const controls = el('div', 'controls');
  const extras = el('div', 'extras');
  extras.append(bookmark(pair), linkButton(pair));
  if (pair.listen) {
    const a = el('a', 'tool');
    a.setAttribute('aria-label', 'Listen to A, then B');
    a.title = 'Listen to A, then B';
    a.href = pair.listen;
    a.target = '_blank';
    a.rel = 'noopener';
    a.append(icon('sound'));
    extras.prepend(a);
  }
  controls.append(mainPlayer.bar, extras);
  const note = el('div', 'note');
  note.append(el('span', '', pair.cue));
  if (pair.options.some(isSound))
    note.append(el('span', '', 'Use the speaker buttons to hear each side.'));
  $('#featured-card').replaceChildren(head, grid, controls, note);
  const pref = location.pathname.includes('/comparisons/' + pair.id + '/')
    ? new URL(location.href).searchParams.get('pick')
    : null;
  chooseSide(pair, pref === 'A' ? 0 : pref === 'B' ? 1 : (selected.get(pair.id) ?? 1));
  refreshSaved();
  if (!prefersReduced.matches && !detail.open && mainVisible && !document.hidden) mainPlayer.play();
}
function selectPair(pair, note) {
  if (location.pathname !== keyOf(pair)) history.pushState({}, '', keyOf(pair));
  mainVisible = true;
  hero(pair, note);
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.title = labelOf(pair) + ' · Video Vocab';
}
function go(offset) {
  const size = library.pairs.length;
  selectPair(library.pairs[(pairIndex + size + offset) % size]);
}
let resumeMain = false;
function openTerm(term, push = true) {
  resumeMain = mainPlayer.isPlaying();
  mainPlayer.pause();
  modalPlayer?.destroy();
  if (push) history.pushState({ overlay: true }, '', keyOf(term));
  document.title = term.name + ' · Video Vocab';
  const stage = el('div', 'detail-stage'),
    canvas = canvasFor(term, initialPoster, true);
  stage.append(canvas);
  modalPlayer = transport([term], [canvas]);
  stage.onclick = modalPlayer.toggle;
  const body = el('div', 'body'),
    heading = el('h2', '', term.name);
  heading.id = 'detail-title';
  const top = el('div', 'dialog-head');
  top.append(heading, bookmark(term), linkButton(term));
  const prompt = el('div', 'prompt');
  prompt.append(el('p', '', term.prompt), copyButton(term));
  const links = el('div', 'sources');
  const unique = new Set();
  for (const ref of [{ url: term.source }, ...(term.reading || [])]) {
    const u = new URL(ref.url);
    if (unique.has(u.hostname)) continue;
    unique.add(u.hostname);
    const link = el('a', '', u.hostname.replace(/^www\./, '') + ' ↗');
    link.href = u.href;
    link.title = ref.title || 'Original source';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    links.append(link);
  }
  body.append(
    modalPlayer.bar,
    el('small', 'cat', term.section),
    top,
    el('p', 'definition', term.definition),
    prompt,
    links,
  );
  const related = library.pairs.find((p) => p.options.some((v) => v.name === term.name));
  if (related) {
    const other = related.options.find((v) => v.name !== term.name);
    const action = el('a', 'related', 'Compare with ' + other.name + ' →');
    action.href = keyOf(related);
    body.append(action);
  }
  contents.replaceChildren(stage, body);
  detail.showModal();
  detail.scrollTop = 0;
  refreshSaved();
  if (!prefersReduced.matches && !isSound(term)) modalPlayer.play();
}
function closeTerm() {
  if (history.state?.overlay) history.back();
  else {
    history.replaceState(null, '', '/');
    restore();
  }
}
function restore() {
  const [, type, id] = location.pathname.split('/');
  if (type === 'terms') {
    const item = library.terms.find((t) => t.id === id);
    if (item) {
      openTerm(item, false);
      return;
    }
  }
  const wasOpen = detail.open;
  if (wasOpen) {
    detail.close();
    modalPlayer?.destroy();
    modalPlayer = null;
    contents.replaceChildren();
    $('#detail-toast').classList.remove('on');
  }
  const pair = library.pairs.find((p) => p.id === id) || library.pairs[0];
  if (!mainPlayer || library.pairs[pairIndex] !== pair) hero(pair);
  else if (wasOpen && resumeMain && mainVisible && !document.hidden) mainPlayer.play();
  document.title =
    type === 'comparisons'
      ? labelOf(pair) + ' · Video Vocab'
      : 'Video Vocab — Find the words for your edit.';
}
function card(item) {
  const pair = !!item.options,
    box = el('article', 'tile');
  const target = button(
    labelOf(item),
    null,
    () => (pair ? selectPair(item) : openTerm(item)),
    'card',
    false,
  );
  target.dataset[pair ? 'pair' : 'term'] = item.id;
  const stage = el('span', 'thumb' + (pair && !item.preview ? ' split' : ''));
  const terms = pair ? item.options : [item];
  const title = el('strong', '', labelOf(item));
  target.append(
    stage,
    el('small', '', item.category),
    title,
    el('span', 'summary', pair ? item.question : item.definition),
  );
  box.append(target, bookmark(item));
  target.mount = () => {
    if (item.preview) {
      const img = el('img');
      img.src = item.poster;
      img.alt = '';
      stage.append(img);
      return;
    }
    const canvases = terms.map((t) => canvasFor(t));
    stage.append(...canvases);
    const paint = (t) => canvases.forEach((canvas, i) => preview(terms[i], canvas, t));
    let frame;
    const stop = () => {
      cancelAnimationFrame(frame);
      paint(initialPoster);
      activePreview = null;
    };
    const animate = () => {
      if (prefersReduced.matches || detail.open) return;
      activePreview?.();
      activePreview = stop;
      const start = performance.now();
      function draw(now) {
        paint(((now - start) / duration) % 1);
        frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);
    };
    const end = () => {
      if (activePreview === stop) stop();
    };
    target.onpointerenter = animate;
    target.onpointerleave = end;
    target.onblur = end;
    target.addEventListener('click', end);
  };
  return box;
}
const observer = new IntersectionObserver(
  (changes) => {
    for (const entry of changes)
      if (entry.isIntersecting && entry.target.isConnected) {
        observer.unobserve(entry.target);
        entry.target.mount();
      }
  },
  { rootMargin: '200px' },
);
const norm = (s) =>
  s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
function collection() {
  if (view.mode === 'saved')
    return [...library.terms, ...library.pairs].filter((x) => saved.has(keyOf(x)));
  return view.mode === 'terms' ? library.terms : library.pairs;
}
function render(more = false) {
  if (!more) {
    observer.disconnect();
    activePreview?.();
    cards.replaceChildren();
    view.limit = 18;
  }
  const q = norm(search.value),
    words = q
      .split(' ')
      .filter(
        (w) =>
          !['the', 'this', 'a', 'an', 'to', 'my', 'make', 'it', 'i', 'want', 'in', 'and'].includes(w),
      );
  const results = collection()
    .filter((t) => !view.category || t.category === view.category)
    .filter((t) => {
      if (!q) return true;
      const all = norm(
        [
          labelOf(t),
          t.question,
          t.definition,
          t.cue,
          t.category,
          t.section,
          promptOf(t),
          ...(t.options || []).map((x) => x.label),
        ].join(' '),
      );
      return words.every((w) => all.includes(w));
    });
  if (q)
    results.sort((a, b) => Number(norm(labelOf(b)).includes(q)) - Number(norm(labelOf(a)).includes(q)));
  $('#result-count').textContent = results.length + ' results';
  $('#reset').hidden = !search.value && !view.category;
  $('#show-more').hidden = view.limit >= results.length;
  const pack = $('#copy-saved');
  pack.hidden = view.mode !== 'saved' || !results.length;
  pack.onclick = () =>
    copy(
      results
        .map((item) => labelOf(item) + '\n' + promptOf(item) + '\n' + url(keyOf(item)))
        .join('\n\n'),
      pack,
      'Saved prompts copied',
    );
  if (!results.length) {
    const empty = el('div', 'empty');
    if (view.mode === 'saved' && !saved.size) {
      empty.append(
        el('h3', '', 'Save a technique for later.'),
        el('p', '', 'Tap a bookmark to keep a term or comparison on this device.'),
        button('Browse terms', 'next', () => setView('terms')),
      );
    } else {
      empty.append(el('h3', '', 'No matches in this view.'));
      if (view.mode !== 'terms')
        empty.append(button('Search all terms', 'search', () => setView('terms')));
      else empty.append(button('Reset search', 'restart', reset));
    }
    cards.append(empty);
    return;
  }
  for (const item of results.slice(more ? cards.children.length : 0, view.limit)) {
    const wrapper = card(item);
    cards.append(wrapper);
    observer.observe(wrapper.firstChild);
  }
  refreshSaved();
}
function reset() {
  search.value = '';
  view.category = '';
  filters.value = '';
  render();
}
function setView(mode) {
  view.mode = mode;
  view.category = '';
  for (const name of ['comparisons', 'terms', 'saved']) {
    const tab = $('#show-' + name);
    tab.setAttribute('aria-pressed', mode === name);
    tab.onclick = () => setView(name);
  }
  filters.replaceChildren(new Option('All categories', ''));
  for (const category of [...new Set(collection().map((x) => x.category))].sort())
    filters.add(new Option(category, category));
  filters.hidden = filters.options.length <= 1;
  render();
}
async function main() {
  document.querySelectorAll('[data-icon]').forEach((n) => n.replaceWith(icon(n.dataset.icon)));
  const [r] = await Promise.all([fetch('/library.json'), artworkReady]);
  if (!r.ok) throw Error('Unable to load the examples.');
  library = await r.json();
  setupIntake();
  $('#show-comparisons').textContent = 'Comparisons (' + library.pairs.length + ')';
  $('#show-terms').textContent = 'All terms (' + library.terms.length + ')';
  setView(location.hash === '#saved' ? 'saved' : location.hash === '#terms' ? 'terms' : 'comparisons');
  hero(library.pairs[0]);
  if (['#terms', '#saved', '#explore'].includes(location.hash))
    requestAnimationFrame(() => $('#explore').scrollIntoView());
  restore();
  $('#nav-terms').onclick = () => {
    search.value = '';
    setView('terms');
  };
  $('#nav-saved').onclick = () => {
    search.value = '';
    setView('saved');
  };
  $('#nav-compare').onclick = () => {
    search.value = '';
    setView('comparisons');
  };
  filters.onchange = () => {
    view.category = filters.value;
    render();
  };
  search.oninput = () => render();
  $('#reset').onclick = reset;
  $('#show-more').onclick = () => {
    view.limit += 18;
    render(true);
  };
  $('.close').onclick = closeTerm;
  detail.oncancel = (e) => {
    e.preventDefault();
    closeTerm();
  };
  detail.onclick = (e) => {
    if (e.target === detail) closeTerm();
  };
  window.onpopstate = restore;
  let autoResume = false;
  const watch = new IntersectionObserver(([event]) => {
    mainVisible = event.isIntersecting;
    if (!mainVisible) {
      autoResume = mainPlayer.isPlaying();
      mainPlayer.pause();
    } else if (autoResume && !detail.open && !prefersReduced.matches) {
      if (!mainPlayer.isPlaying()) mainPlayer.play();
      autoResume = false;
    }
  });
  watch.observe($('#featured-card'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      mainPlayer.pause();
      modalPlayer?.pause();
      activePreview?.();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      /input|textarea|select/i.test(event.target.tagName)
    )
      return;
    const player = modalPlayer || mainPlayer;
    if (event.key === '/' && !detail.open) {
      event.preventDefault();
      search.focus();
      search.select();
      return;
    }
    if (!detail.open && !mainVisible) return;
    if (event.key === ' ' && !/button|a/i.test(event.target.tagName)) {
      event.preventDefault();
      player.toggle();
    }
    if (event.key === ',' || event.key === '.') {
      event.preventDefault();
      player.step(event.key === '.' ? 1 : -1);
    }
    if (!detail.open && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      go(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
}
main().catch((e) => {
  console.error(e);
  $('#featured-card').replaceChildren(
    el('p', 'empty', 'Could not load this library. Please refresh the page.'),
  );
});
