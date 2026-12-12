import { icon } from './icons.js';
const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
for (const placeholder of all('[data-icon]')) placeholder.replaceWith(icon(placeholder.dataset.icon));
try {
  $('#saved-count').textContent = JSON.parse(
    localStorage.getItem('video-vocab.favorites.v1') || '[]',
  ).length;
} catch {}
for (const copy of all('[data-copy]')) {
  copy.onclick = async () => {
    const text = $('#' + copy.dataset.copy).textContent;
    const toast = $('#toast');
    try {
      await navigator.clipboard.writeText(text);
      toast.textContent = 'Copied';
    } catch {
      const r = document.createRange();
      r.selectNodeContents($('#' + copy.dataset.copy));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(r);
      toast.textContent = document.execCommand('copy') ? 'Copied' : 'Text selected. Copy it now.';
    }
    toast.classList.add('on');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => toast.classList.remove('on'), 1700);
  };
}
for (const btn of all('[data-client]'))
  btn.onclick = () => {
    for (const other of all('[data-client]')) other.setAttribute('aria-pressed', btn === other);
    $('#install-path').textContent =
      btn.dataset.client === 'codex' ? '.agents/skills/video-vocab/' : '.claude/skills/video-vocab/';
  };
function setBrief(id) {
  for (const row of all('[data-brief]')) row.setAttribute('aria-pressed', row.dataset.brief === id);
  for (const panel of all('[data-panel]')) panel.hidden = panel.dataset.panel !== id;
}
for (const btn of all('[data-brief]'))
  btn.onclick = () => {
    setBrief(btn.dataset.brief);
    history.replaceState(null, '', '#brief-' + btn.dataset.brief);
    if (matchMedia('(max-width:730px)').matches)
      document.querySelector('.brief').scrollIntoView({ block: 'nearest' });
  };
if ($('#briefs')) {
  const loadBrief = () => {
    const btn = all('[data-brief]').find((b) => location.hash === '#brief-' + b.dataset.brief);
    if (btn) {
      setBrief(btn.dataset.brief);
      $('#briefs').scrollIntoView();
    }
  };
  loadBrief();
  window.addEventListener('hashchange', loadBrief);
}
async function initCard() {
  const select = $('#sample'),
    video = $('#clip'),
    examples = await (await fetch('/inline.json')).json();
  const toggle = $('#toggle-clip');
  video.onpause = () => (toggle.textContent = 'Play');
  video.onplay = () => (toggle.textContent = 'Pause');
  toggle.onclick = video.onclick = () =>
    video.paused
      ? video.play().catch(() => {
          toggle.textContent = 'Play';
        })
      : video.pause();
  function display() {
    const card = examples.find((c) => c.id === select.value);
    $('#agent-note').textContent =
      'Use Video Vocab. ' + card.example + ' Show me both options before writing the prompt.';
    $('#ask').textContent = card.question;
    $('#clip-cue').textContent = card.cue;
    video.poster = '/media/' + card.id + '.jpg';
    video.src = '/media/' + card.id + '.mp4';
    video.muted = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
    $('#listen').hidden = !card.listen;
    if (card.listen) $('#listen').href = '/media/' + card.id + '-audio.mp4';
    $('#response').hidden = true;
    $('#answers').replaceChildren();
    card.terms.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = (i ? 'B' : 'A') + ' · ' + opt.label;
      btn.onclick = () => {
        for (const option of all('#answers button')) option.setAttribute('aria-pressed', option === btn);
        $('#response').hidden = false;
        $('#answer-name').textContent = opt.name;
        $('#answer-prompt').textContent = opt.prompt;
      };
      $('#answers').append(btn);
    });
  }
  select.onchange = display;
  display();
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) video.pause();
  }).observe(video);
}
if ($('#sample'))
  initCard().catch(() => {
    $('#ask').textContent = 'Reload the page to see the comparison.';
  });
