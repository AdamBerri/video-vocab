const BEATS = ['Hook', 'Setup', 'Mechanism', 'Proof', 'Payoff', 'CTA'];

export function parseStoryboardParam(search, validIds, maxShots = 6) {
  const params = new URLSearchParams(search || '');
  const raw = (params.get('list') || '').trim();
  if (!raw) return [];
  const allowed = validIds instanceof Set ? validIds : new Set(validIds || []);
  const out = [];
  for (const part of raw.split(',')) {
    const id = part.trim();
    if (!id || !allowed.has(id) || out.includes(id)) continue;
    out.push(id);
    if (out.length >= maxShots) break;
  }
  return out;
}

export function buildStoryboardUrl(origin, pathname, ids) {
  const clean = (ids || []).map((id) => String(id).trim()).filter(Boolean).slice(0, 6);
  const qs = new URLSearchParams();
  if (clean.length) qs.set('list', clean.join(','));
  const base = (origin || '').replace(/\/+$/, '') + (pathname || '/');
  return qs.toString() ? `${base}?${qs.toString()}` : base;
}

function formatSmpte(seconds, fps = 30) {
  const totalFrames = Math.max(0, Math.round(seconds * fps));
  const ff = totalFrames % fps;
  const totalSecs = Math.floor(totalFrames / fps);
  const ss = totalSecs % 60;
  const mm = Math.floor(totalSecs / 60) % 60;
  const hh = Math.floor(totalSecs / 3600);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

export function computeShotTimeline(shots, fps = 30) {
  let cursor = 0;
  return (shots || []).slice(0, 6).map((shot, i) => {
    const rawDur = Number(shot.end) > Number(shot.start)
      ? Number(shot.end) - Number(shot.start)
      : Number(shot.frames) > 0 ? Number(shot.frames) / fps : 4;
    const durationSec = Math.round(Math.max(1, Math.min(12, rawDur)) * 100) / 100;
    const startSec = Math.round(cursor * 100) / 100;
    const endSec = Math.round((cursor + durationSec) * 100) / 100;
    const fromFrame = Math.round(startSec * fps);
    const durationInFrames = Math.max(1, Math.round(durationSec * fps));
    cursor = endSec;
    return {
      beat: BEATS[i] || `Beat ${i + 1}`,
      id: shot.id,
      title: shot.title || shot.id,
      company: shot.company || 'Studio',
      prompt: shot.prompt || '',
      source: shot.source || '',
      tags: Array.isArray(shot.tags) ? shot.tags : [],
      startSec,
      endSec,
      durationSec,
      fromFrame,
      durationInFrames,
    };
  });
}

export function exportRemotionSpec(shots, fps = 30) {
  const timeline = computeShotTimeline(shots, fps);
  const totalFrames = timeline.reduce((sum, s) => sum + s.durationInFrames, 0);
  return JSON.stringify({
    schema: 'video-vocab/remotion-storyboard/v1',
    fps,
    totalFrames,
    totalSeconds: Math.round((totalFrames / fps) * 100) / 100,
    shots: timeline,
  }, null, 2);
}

export function exportPremiereMarkersCsv(shots, fps = 30) {
  const timeline = computeShotTimeline(shots, fps);
  const esc = (v) => '"' + String(v ?? '').replaceAll('"', '""') + '"';
  const rows = ['Marker Name,Description,In,Out,Duration,Marker Type'];
  for (const s of timeline) {
    rows.push([
      esc(`${s.beat}: ${s.title}`),
      esc(`${s.company} — ${s.prompt}`),
      esc(formatSmpte(s.startSec, fps)),
      esc(formatSmpte(s.endSec, fps)),
      esc(formatSmpte(s.durationSec, fps)),
      esc('Comment'),
    ].join(','));
  }
  return rows.join('\n');
}

export function exportAfterEffectsScript(shots, fps = 30) {
  const timeline = computeShotTimeline(shots, fps);
  const lines = [
    '// Video Vocab Launch Storyboard — After Effects Markers',
    'var comp = app.project.activeItem;',
    'if (comp && comp instanceof CompItem) {',
    '  app.beginUndoGroup("Video Vocab Storyboard Markers");',
  ];
  for (const s of timeline) {
    const comment = `${s.beat}: ${s.title} (${s.company}) — ${s.prompt}`.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
    lines.push(`  var m${s.fromFrame} = new MarkerValue("${comment}");`);
    lines.push(`  m${s.fromFrame}.duration = ${s.durationSec};`);
    lines.push(`  comp.markerProperty.setValueAtTime(${s.startSec}, m${s.fromFrame});`);
  }
  lines.push('  app.endUndoGroup();', '}');
  return lines.join('\n');
}
