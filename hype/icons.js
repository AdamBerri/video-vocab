const drawings = {
  terminal: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  edit: '<path d="M15 5l4 4M3 21l5-1L21 7a2.8 2.8 0 0 0-4-4L4 16Z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  play: '<path fill="currentColor" stroke="none" d="M5 3.7Q5 2 6.7 3l14.1 8q1.7 1 0 2L6.7 21Q5 22 5 20.3Z"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  back: '<path d="m10 5-7 7 7 7M3 12h18"/>',
  next: '<path d="m14 5 7 7-7 7M3 12h18"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2h1"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 1 0-7-7L12 5m2 6a5 5 0 0 0-7.5-.5l-3 3a5 5 0 1 0 7 7L12 19"/>',
  save: '<path d="M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17l-7-4-7 4Z"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  restart: '<path d="M3 5v6h6M3.5 11a8.5 8.5 0 1 1 2 7"/>',
  shuffle: '<path d="M3 6h2q4 0 7 6t7 6h2m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-6q2-3 4-3h2m-3-3 3 3-3 3"/>',
  sound: '<path d="M3 9h4l5-5v16l-5-5H3Zm13-1q4 4 0 8m3-11q7 7 0 14"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
  github:
    '<path stroke="none" fill="currentColor" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.4 4.7 18.4 5 18.4 5c.6 1.7.2 2.9.1 3.2.7.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3.4c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/>',
};
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k, v] of Object.entries({
    'aria-hidden': true,
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 1.9,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  }))
    svg.setAttribute(k, v);
  svg.innerHTML = drawings[name];
  return svg;
}
Object.assign(drawings, {
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',
  muted: '<path d="M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6"/>',
  prior: '<path d="M5 5v14m14-13L9 12l10 6z"/>',
  after: '<path d="M19 5v14M5 6l10 6-10 6z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  maximize: '<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  target: '<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
  pencil: '<path d="M14 5l5 5M3 21l5-1 13-13a3.5 3.5 0 0 0-5-5L3 15Z"/>',
});
