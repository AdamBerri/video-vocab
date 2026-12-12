import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps';

const app = new App({ name: 'Frame Tricks comparison', version: '0.1.0' });
const el = id => document.getElementById(id);
const preview = el('preview'), audio = el('audio');
let current;
let sending = false;
let sent = false;

function theme(context) {
  if (context?.theme) applyDocumentTheme(context.theme);
  if (context?.styles?.variables) applyHostStyleVariables(context.styles.variables);
}

function showStatus(text) {
  current = undefined;
  preview.pause();
  audio.pause();
  el('waiting').textContent = text;
  el('waiting').hidden = false;
  el('card').hidden = true;
}

function updateButtons(disabled) {
  for (const button of [...el('options').children, el('neither')]) button.disabled = disabled;
}

async function choose(option) {
  if (!current || sent || sending) return;
  const item = current;
  const reply = option
    ? 'For “' + item.request + '”, I choose ' + option.key + ' · ' + option.term + ' (' + option.label + '). Use that direction in my editing prompt.'
    : 'For “' + item.request + '”, neither of those examples is what I mean. Ask me what should change.';
  for (const button of el('options').children) button.setAttribute('aria-pressed', String(button.dataset.key === option?.key));
  el('answer').hidden = !option;
  el('answer').textContent = option ? option.example : '';
  const caps = app.getHostCapabilities();
  const status = el('status');
  sending = true;
  updateButtons(true);
  try {
    if (caps?.message?.text) {
      const result = await app.sendMessage({ role: 'user', content: [{ type: 'text', text: reply }] }, { signal: AbortSignal.timeout(15000) });
      if (result.isError) throw Error('Selection declined.');
      if (current !== item) return;
      sent = true;
      status.textContent = 'Choice sent to the conversation.';
    } else if (caps?.updateModelContext?.text) {
      await app.updateModelContext({ content: [{ type: 'text', text: reply }] }, { signal: AbortSignal.timeout(15000) });
      if (current !== item) return;
      status.textContent = 'Choice saved for your next message.';
    } else {
      status.textContent = option ? 'Reply “' + option.key + '” in chat to use this choice.' : 'Tell the agent what you want to change.';
    }
  } catch {
    if (current !== item) return;
    status.textContent = 'Couldn’t confirm delivery. You can reply in chat.';
  } finally {
    if (current === item) {
      sending = false;
      updateButtons(sent);
    }
  }
}

function render(result) {
  const data = result.structuredContent;
  if (data?.kind !== 'comparison') {
    showStatus(data?.text || result.content?.find(block => block.type === 'text')?.text || 'Comparison unavailable.');
    return;
  }
  current = data;
  sending = false;
  sent = false;
  preview.pause();
  audio.pause();
  el('waiting').hidden = true;
  el('card').hidden = false;
  el('question').textContent = data.question;
  el('cue').textContent = data.cue;
  el('answer').hidden = true;
  el('status').textContent = '';
  const meta = result._meta || {};
  preview.hidden = !meta.preview;
  el('play').hidden = !meta.preview;
  preview.poster = meta.poster || '';
  if (meta.preview) {
    preview.src = meta.preview;
    preview.muted = true;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) preview.play().catch(() => {});
  } else {
    preview.removeAttribute('src');
    preview.load();
    el('status').textContent = 'This host supplied the text descriptions only.';
  }
  el('listen').open = false;
  el('listen').hidden = !meta.audioDemo;
  if (meta.audioDemo) audio.src = meta.audioDemo;
  else { audio.removeAttribute('src'); audio.load(); }
  el('options').replaceChildren(...data.options.map(option => {
    const button = document.createElement('button');
    button.className = 'choice';
    button.type = 'button';
    button.dataset.key = option.key;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Choose ' + option.key + ': ' + option.label + '. ' + option.meaning);
    const title = document.createElement('strong');
    title.textContent = option.key + ' · ' + option.label;
    const term = document.createElement('span');
    term.textContent = meta.preview ? option.term : option.term + ' — ' + option.meaning;
    button.append(title, term);
    button.addEventListener('click', () => choose(option));
    return button;
  }));
  updateButtons(false);
}
el('play').addEventListener('click', () => {
  if (preview.paused) preview.play().catch(() => { el('status').textContent = 'Playback unavailable in this host.'; });
  else preview.pause();
});
for (const event of ['play', 'pause', 'loadedmetadata']) {
  preview.addEventListener(event, () => { el('play').textContent = preview.paused ? 'Play comparison' : 'Pause comparison'; });
}
el('listen').addEventListener('toggle', () => { if (!el('listen').open) audio.pause(); });
el('neither').addEventListener('click', () => choose(null));
app.onhostcontextchanged = theme;
app.ontoolresult = render;
app.ontoolcancelled = () => showStatus('Comparison cancelled.');
app.onteardown = async () => { preview.pause(); audio.pause(); return {}; };
app.connect().then(() => theme(app.getHostContext())).catch(() => showStatus('Open this comparison from an MCP Apps host.'));
