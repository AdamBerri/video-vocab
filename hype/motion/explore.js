// Keep the 200 real drawings available offline. Only the visible cards need
// motion. They share the player's clock, and a paused study stops all of them.
function createExplorer() {
  const visible = new Set(),
    frames = new WeakMap(),
    strip = $('#strip');
  let live = !reduce.matches,
    pointer,
    picks = [],
    candidates = [],
    offset = 0,
    nextFrame = 0,
    cursor = 0;
  try {
    live = !reduce.matches && localStorage.getItem(storage + '/previews') !== 'off';
  } catch {}
  const toggles = [$('#previews'), $('#mini-previews')];
  function previewState() {
    for (const toggle of toggles) {
      toggle.setAttribute('aria-pressed', live);
      toggle.title = live ? 'Pause previews' : 'Play previews';
      toggle.replaceChildren(
        icon(live ? 'pause' : 'play'),
        Object.assign(document.createElement('span'), { textContent: toggle.title }),
      );
    }
  }
  function poster(cv) {
    draw(cv, cv.dataset.study, Number(cv.dataset.frame), 0.6);
    frames.delete(cv);
  }
  const observer = new IntersectionObserver(
    (changes) => {
      for (const change of changes) {
        const cv = change.target;
        if (!change.isIntersecting || !cv.isConnected) {
          visible.delete(cv);
          continue;
        }
        if (!visible.has(cv)) {
          cv.getContext('2d', { alpha: false, willReadFrequently: true });
          poster(cv);
        }
        visible.add(cv);
      }
    },
    { threshold: 0 },
  );
  function watch(cv) {
    // Tiny 2D previews share software backing stores, leaving the GPU
    // context free for the high-resolution stage.
    observer.observe(cv);
    cv.onpointerenter = (e) => {
      if (e.pointerType === 'mouse') pointer = cv;
    };
    cv.onpointerleave = () => {
      if (pointer === cv) pointer = null;
    };
  }
  function forget(root) {
    for (const cv of root.querySelectorAll('canvas')) {
      observer.unobserve(cv);
      visible.delete(cv);
      if (pointer === cv) pointer = null;
    }
  }
  function updatePreviews(value) {
    live = value;
    previewState();
    if (!live) for (const cv of visible) poster(cv);
  }
  for (const toggle of toggles)
    toggle.onclick = () => {
      updatePreviews(!live);
      notify(live ? (playing ? 'Previews playing' : 'Press Play to resume all motion') : 'Previews paused');
      try {
        localStorage.setItem(storage + '/previews', live ? 'on' : 'off');
      } catch {}
    };
  previewState();

  function markPin(pin, s) {
    const on = saved.has(s.id);
    pin.setAttribute('aria-pressed', on);
    pin.title = on ? 'Remove ' + s.title + ' from Saved' : 'Save ' + s.title;
    pin.setAttribute('aria-label', pin.title);
  }
  function tile(button, s) {
    const item = document.createElement('div'),
      pin = document.createElement('button');
    item.className = 'tile';
    pin.className = 'keep';
    pin.dataset.pin = s.id;
    pin.append(icon('save'));
    markPin(pin, s);
    pin.onclick = () => save(s);
    item.append(button, pin);
    return item;
  }
  // Limit the number of concurrently animated thumbnails. Leave the selected
  // tile on its poster and spend the frame budget on its neighbors.
  function tick(now) {
    if (!live || now < nextFrame || document.body.classList.contains('focus') || !visible.size || encoding)
      return;
    nextFrame = now + 26;
    const focus = document.activeElement?.matches('.entry,.pick')
      ? document.activeElement.querySelector('canvas')
      : null;
    const hover = visible.has(pointer) ? pointer : visible.has(focus) ? focus : null;
    const drawerOpen = document.body.classList.contains('library');
    const cards = [...visible].filter(
      (cv) => cv.isConnected && cv.dataset.study !== study.id && (!drawerOpen || list.contains(cv)),
    );
    const animated = cards.slice(0, 6);
    if (hover && cards.includes(hover) && !animated.includes(hover)) animated.unshift(hover);
    const began = performance.now();
    const rate = Number($('#rate').value);
    for (let i = 0; i < animated.length; i++) {
      const cv = animated[(cursor + i) % animated.length],
        old = frames.get(cv);
      if (old && now - old.time < (cv === hover ? 44 : 85)) continue;
      const at = old
        ? (old.at + (Math.min(215, now - old.time) * rate) / 3600) % 1
        : Number(cv.dataset.frame);
      draw(cv, cv.dataset.study, at, 0.6);
      frames.set(cv, { at, time: now });
      if (performance.now() - began > 3.2) {
        cursor = (cursor + i + 1) % animated.length;
        break;
      }
    }
  }
  function resetPicks() {
    forget(strip);
    strip.replaceChildren();
    picks = [];
    candidates = [];
    offset = 0;
  }
  function showPicks() {
    forget(strip);
    strip.replaceChildren();
    picks = candidates.slice(offset, offset + 6);
    if (picks.length < 6 && candidates.length > 6) picks.push(...candidates.slice(0, 6 - picks.length));
    for (const s of picks) {
      const b = document.createElement('button'),
        cv = document.createElement('canvas'),
        label = document.createElement('b');
      b.dataset.id = s.id;
      b.setAttribute('aria-current', s === study);
      cv.width = 220;
      cv.height = 136;
      cv.dataset.study = s.id;
      cv.dataset.frame = thumb(s).dataset.frame;
      cv.setAttribute('aria-hidden', 'true');
      label.textContent = s.title;
      b.title = s.title;
      b.append(cv, label);
      b.onclick = () => choose(s);
      b.className = 'pick';
      strip.append(tile(b, s));
      watch(cv);
    }
  }
  function selectPicks(rebuild = false) {
    if (!mobile.matches || document.body.classList.contains('embedded')) {
      if (picks.length) resetPicks();
      return;
    }
    const allowed = !shortlist && items.length > 1;
    $('#picks').hidden = !allowed;
    if (!allowed) {
      resetPicks();
      return;
    }
    if (rebuild || !picks.length) {
      candidates = items.filter((s) => s !== study);
      offset = 0;
      $('#picks').setAttribute(
        'aria-label',
        onlySaved
          ? 'Saved animations'
          : items.length === studies.length
            ? 'Animation previews'
            : 'Matching animations',
      );
      $('#pick-all span').textContent = 'All ' + items.length;
      $('#shuffle').hidden = candidates.length <= 6;
      showPicks();
    } else
      for (const b of strip.querySelectorAll('.pick'))
        b.setAttribute('aria-current', b.dataset.id === study.id);
  }
  $('#shuffle').onclick = () => {
    offset = offset + 6 >= candidates.length ? 0 : offset + 6;
    showPicks();
  };
  $('#pick-all').onclick = () => library(true);
  return { watch, forget, selectPicks, tick, updatePreviews, resetPicks, tile, markPin };
}
// Explicit reels play up to twelve items from the current collection.
// Automatic advances replace one history entry. The introduction keeps
// the bare home URL until the visitor chooses an example.
function freshRange() {
  if (document.body.classList.contains('embedded') && !shortlist) return [study];
  return onlySaved ||
    shortlist ||
    $('#search').value.trim() ||
    $('#category').value ||
    $('#fresh').getAttribute('aria-pressed') === 'true'
    ? items
    : catalog.path('highlights').ids.map(catalog.requireId);
}
function reelStatus() {
  const button = $('#reel'),
    badge = $('#reel-stop');
  const range = reel?.list ?? freshRange();
  button.disabled = range.length < 2;
  button.setAttribute('aria-pressed', !!reel);
  button.title = reel
    ? 'Keep this animation looping'
    : 'Play ' + Math.min(12, range.length) + ' animations, once each';
  button.querySelector('span').textContent = reel?.intro ? 'Loop this' : reel ? 'Stop reel' : 'Play reel';
  const name = reel?.intro ? 'restart' : reel ? 'stop' : 'play';
  if (button.dataset.icon !== name) {
    button.querySelector('svg').replaceWith(icon(name));
    button.dataset.icon = name;
  }
  badge.hidden = !reel;
  if (reel)
    badge.querySelector('span').textContent =
      (reel.intro ? 'Highlights  ' : 'Reel  ') + (reel.index + 1) + ' / ' + range.length;
}
function stopReel() {
  if (!reel) return;
  reel.listeners?.abort();
  reel = null;
  reelStatus();
}
function startReel() {
  if (reel) {
    stopReel();
    return;
  }
  const range = freshRange();
  if (range.length < 2) return;
  const start = onlySaved ? 0 : Math.max(0, range.indexOf(study));
  const queue = [...range.slice(start), ...range.slice(0, start)].slice(0, 12);
  reel = { list: queue, index: 0 };
  choose(queue[0], false, true);
  urlForStudy(false, false);
}
function advanceReel() {
  if (!reel) return false;
  if (reel.index === reel.list.length - 1) {
    const intro = reel.intro;
    stopReel();
    if (!intro) notify('Reel finished');
    return false;
  }
  choose(reel.list[++reel.index], false, true);
  if (reel && !reel.intro) urlForStudy(true, false);
  return true;
}
// A bare URL gets one short introduction. An agent selection, a saved
// library and a deep link always open on their own terms.
function offerIntroduction() {
  if (
    location.hash ||
    startSelection ||
    saved.size ||
    reduce.matches ||
    document.body.classList.contains('embedded')
  )
    return;
  const key = storage + '/highlights-seen';
  try {
    if (localStorage.getItem(key) || localStorage.getItem(storage + '/previews') === 'off') return;
    localStorage.setItem(key, '1');
  } catch {
    return;
  }
  const listeners = new AbortController();
  let active = true;
  const settle = (e) => {
    if (e.type === 'keydown' && e.key === 'r') return;
    if (
      e.target?.closest?.('#reel,#reel-stop') &&
      (e.type === 'pointerdown' || e.type === 'focusin' || e.type === 'click')
    )
      return;
    active = false;
    listeners.abort();
    if (reel?.intro) stopReel();
  };
  for (const event of ['pointerdown', 'keydown', 'focusin', 'wheel', 'touchmove', 'click', 'input']) {
    document.addEventListener(event, settle, { capture: true, passive: true, signal: listeners.signal });
  }
  window.addEventListener('hashchange', settle, { signal: listeners.signal });
  document.fonts.ready.then(() => {
    if (
      !active ||
      !playing ||
      reduce.matches ||
      location.hash ||
      shortlist ||
      document.hidden ||
      study !== libraryOrder[0]
    )
      return listeners.abort();
    reel = { list: libraryOrder.slice(0, 4), index: 0, intro: true, listeners };
    reelStatus();
  });
}
