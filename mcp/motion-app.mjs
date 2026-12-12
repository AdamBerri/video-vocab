import { App } from '@modelcontextprotocol/ext-apps';

// This module is bundled into a first-party, self-contained copy of the player.
// Tool results can select validated IDs and numbers, never HTML or executable code.
const app = new App({ name: 'Frame Tricks', version: '2.0.0' });
const node = (id) => document.getElementById(id);
const send = node('use-motion'),
  status = node('choice-status'),
  picks = node('motion-picks');
let visibleIds = [],
  revision = 0;
const indicate = () => {
  for (const button of picks.children) {
    const active = button.dataset.id === study.id;
    button.setAttribute('aria-pressed', String(active));
    if (active) picks.scrollLeft = Math.max(0, button.offsetLeft - picks.offsetLeft - 18);
  }
  send.disabled = false;
  status.textContent = '';
  revision++;
};
const observe = new MutationObserver(indicate);
observe.observe(node('title'), { childList: true });
const reset = (message) => {
  document.body.classList.add('loading');
  node('app-state').textContent = message;
  playingState(false);
};
playingState(false);
app.ontoolresult = (result) => {
  const data = result.structuredContent;
  if (data?.kind !== 'motion') return reset(data?.message || 'Choose a motion study in chat.');
  try {
    const choice = catalog.selection(data.selection.fragment);
    document.body.classList.remove('loading');
    visibleIds = choice.ids;
    openSelection(choice.fragment);
    if (visibleIds.length === 1) {
      shortlist = { title: 'Selection', ids: visibleIds };
      results();
    }
    picks.hidden = visibleIds.length === 1;
    picks.replaceChildren(
      ...visibleIds.map((id) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.id = id;
        const entry = catalog.requireId(id);
        button.textContent = entry.title;
        button.onclick = () => {
          if (entry !== study) choose(entry, false);
        };
        return button;
      }),
    );
    indicate();
    size();
  } catch {
    reset('The selection could not be opened. Try a study ID from this library.');
  }
};
send.onclick = async () => {
  const caps = app.getHostCapabilities() || {};
  const selection = fragment([study.id]),
    title = study.title;
  const note = drafts.get(study.id);
  const text =
    'Use ' +
    title +
    ' from Frame Tricks for this shot. My settings are ' +
    selection +
    (note ? '\nMy edited direction\n' + note : '');
  const content = [{ type: 'text', text }];
  const current = revision;
  send.disabled = true;
  try {
    if (caps?.message?.text) {
      const response = await app.sendMessage(
        { role: 'user', content },
        { signal: AbortSignal.timeout(15000) },
      );
      if (response?.isError) throw Error('Declined');
      if (current === revision) status.textContent = 'Sent ' + title + ' to this chat.';
    } else if (caps?.updateModelContext?.text) {
      const response = await app.updateModelContext({ content }, { signal: AbortSignal.timeout(15000) });
      if (response?.isError) throw Error('Declined');
      if (current === revision) status.textContent = 'Added to your next message.';
    } else {
      status.textContent = 'Reply with ' + selection;
      await copy(text, 'Choice copied');
    }
  } catch {
    if (current === revision) status.textContent = 'Could not confirm delivery. Reply with ' + selection;
  } finally {
    if (current === revision) send.disabled = false;
  }
};
document.addEventListener(
  'keydown',
  (e) => {
    if (!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && ['/', 's'].includes(e.key))
      e.stopImmediatePropagation();
  },
  true,
);
app.ontoolcancelled = () => reset('Selection cancelled.');
app.onteardown = async () => {
  playingState(false);
  observe.disconnect();
  return {};
};
app
  .connect()
  .then(() => {
    const caps = app.getHostCapabilities();
    if (!caps?.message?.text)
      send.textContent = caps?.updateModelContext?.text ? 'Use on next turn' : 'Copy choice';
  })
  .catch(() => reset('Open the study in an MCP Apps host.'));
