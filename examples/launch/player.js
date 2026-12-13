(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const canvas = byId('art');
  const render = createFilmRenderer(canvas);
  const seek = byId('seek');
  const speed = byId('speed');
  const play = byId('toggle');
  const surface = byId('surface');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fps = 60;
  let position = 0;
  let frame = 0;
  let lastDrawn = -1;
  let running = false;
  let ready = false;
  let start = 0;
  let pending = 0;
  const stamp = (value) => (value / fps).toFixed(2) + 's';
  const pad = (v) => String(v).padStart(2, '0');

  const buttons = filmScenes.map((scene, index) => {
    const button = document.createElement('button');
    const poster = document.createElement('img');
    const name = document.createElement('span');
    const time = document.createElement('small');
    button.type = 'button';
    poster.src = 'previews/' + scene.id + '-still.webp';
    poster.alt = '';
    name.textContent = scene.title;
    time.textContent = stamp(scene.start);
    button.append(poster, name, time);
    button.addEventListener('click', () => select(index));
    byId('chapters').appendChild(button);
    return button;
  });

  function drawFrame(next) {
    if (!ready) return;
    const scene = filmScenes[position];
    frame = Math.max(0, Math.min(next, scene.end - scene.start - 1));
    const absolute = frame + scene.start;
    if (lastDrawn === absolute) return;
    render(absolute);
    lastDrawn = absolute;
    seek.value = frame;
    seek.setAttribute('aria-valuetext', 'Frame ' + (frame + 1) + ' of ' + (scene.end - scene.start));
    seek.style.setProperty('--fill', (100 * frame) / Number(seek.max) + '%');
    byId('clock').textContent = stamp(frame) + ' / ' + stamp(scene.end - scene.start);
  }

  function tick(now) {
    const scene = filmScenes[position];
    const elapsed = Math.max(0, now - start) * Number(speed.value);
    drawFrame(Math.floor(elapsed * fps / 1000) % (scene.end - scene.start));
    pending = requestAnimationFrame(tick);
  }

  function setPlaying(auto) {
    cancelAnimationFrame(pending);
    running = auto && ready;
    const label = running ? 'Pause animation' : 'Play animation';
    for (const b of [surface, play]) b.setAttribute('aria-label', label);
    play.querySelector('path').setAttribute('d', running ? 'M4 3h4v14H4zm8 0h4v14h-4z' : 'M5 2l13 8-13 8z');
    if (running) {
      start = performance.now() - (frame * 1000) / (fps * Number(speed.value));
      pending = requestAnimationFrame(tick);
    }
  }

  function select(index, updateHash = true) {
    position = (index + filmScenes.length) % filmScenes.length;
    const scene = filmScenes[position];
    if (updateHash && location.hash !== '#' + scene.id) location.hash = scene.id;
    buttons.forEach((button, i) => button.setAttribute('aria-current', String(i === position)));
    byId('title').textContent = scene.title;
    document.title = scene.title + ' · Frame Tricks';
    canvas.setAttribute('aria-label', scene.title + '. ' + scene.note);
    byId('note').textContent = scene.note;
    byId('number').textContent = pad(position + 1) + ' / ' + pad(filmScenes.length)
      + '   ·   Film ' + stamp(scene.start) + ' – ' + stamp(scene.end);
    const study = byId('study');
    study.hidden = !scene.study && scene.id !== 'spellbook';
    study.textContent = scene.id === 'spellbook' ? 'Open the gallery ↗' : 'Try the move ↗';
    if (scene.study) {
      const settings = scene.study === 'type-portal' ? '?level=70&seconds=2' : '';
      study.href = 'https://frametricks.com/#' + scene.study + settings;
    } else {
      study.href = 'https://frametricks.com/';
    }
    seek.max = scene.end - scene.start - 1;
    drawFrame(reduced.matches ? scene.poster - scene.start : 0);
    setPlaying(!reduced.matches);
  }

  const fromHash = () => {
    const index = filmScenes.findIndex((scene) => '#' + scene.id === location.hash);
    return index < 0 ? 2 : index;
  };
  window.addEventListener('hashchange', () => {
    if (position !== fromHash()) select(fromHash(), false);
  });
  for (const button of [play, surface]) button.addEventListener('click', () => setPlaying(!running));
  seek.addEventListener('input', () => {
    setPlaying(false);
    drawFrame(Number(seek.value));
  });
  speed.addEventListener('change', () => setPlaying(running));
  reduced.addEventListener('change', () => {
    if (reduced.matches) setPlaying(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches('select,input')) return;
    if (event.code === 'Space' && !event.target.closest('button')) setPlaying(!running);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      setPlaying(false);
      drawFrame(frame + (event.key === 'ArrowLeft' ? -1 : 1));
    } else if (event.key === '[' || event.key === ']') select(position + (event.key === ']' ? 1 : -1));
    else return;
    event.preventDefault();
  });

  Promise.all([document.fonts.load('900 96px DM'), document.fonts.load('500 22px Plex')])
    .catch(() => {})
    .then(() => {
      ready = true;
      select(fromHash(), false);
    });
})();
