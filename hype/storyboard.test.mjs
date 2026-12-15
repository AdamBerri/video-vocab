import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseStoryboardParam,
  buildStoryboardUrl,
  computeShotTimeline,
  exportRemotionSpec,
  exportPremiereMarkersCsv,
  exportAfterEffectsScript,
} from './storyboard.mjs';

const sampleShots = [
  { id: 'keycap-typography', title: 'Keycap typography', company: 'Granola', start: 0, end: 5.8, prompt: 'Hold logo key', tags: ['shared-element'] },
  { id: 'waveform-to-wordmark', title: 'Waveform to wordmark', company: 'Notion', start: 1, end: 4.5, prompt: 'Morph waveform', tags: ['kinetic-typography'] },
  { id: 'grid-focus-shift', title: 'Grid focus shift', company: 'Inspo', start: 0, end: 3.2, prompt: 'Dim outer cards', tags: ['focus'] },
  { id: 'hero-reveal', title: 'Hero reveal', company: 'Linear', start: 0, end: 4.0, prompt: 'Push into CTA', tags: ['cta'] },
];

test('parseStoryboardParam deduplicates, validates IDs, and caps at 6', () => {
  const valid = new Set(['a', 'b', 'c', 'd', 'e', 'f', 'g']);
  assert.deepEqual(parseStoryboardParam('?list=a,b,invalid,a,c,d,e,f,g', valid), ['a', 'b', 'c', 'd', 'e', 'f']);
  assert.deepEqual(parseStoryboardParam('', valid), []);
});

test('buildStoryboardUrl produces clean ?list= share links', () => {
  assert.equal(
    buildStoryboardUrl('https://video-vocab.vercel.app/', '/', ['keycap-typography', 'waveform-to-wordmark']),
    'https://video-vocab.vercel.app/?list=keycap-typography%2Cwaveform-to-wordmark'
  );
});

test('computeShotTimeline & Remotion/Premiere/AE exports produce valid structured output', () => {
  const tl = computeShotTimeline(sampleShots, 30);
  assert.equal(tl.length, 4);
  assert.deepEqual(tl.map((s) => s.beat), ['Hook', 'Setup', 'Mechanism', 'Proof']);
  assert.equal(tl[0].fromFrame, 0);
  assert.equal(tl[1].startSec, 5.8);

  const remotion = JSON.parse(exportRemotionSpec(sampleShots, 30));
  assert.equal(remotion.schema, 'video-vocab/remotion-storyboard/v1');
  assert.equal(remotion.shots.length, 4);
  assert(remotion.totalFrames > 400);

  const csv = exportPremiereMarkersCsv(sampleShots, 30);
  assert.match(csv, /^Marker Name,Description,In,Out,Duration,Marker Type/);
  assert.match(csv, /"Hook: Keycap typography"/);
  assert.match(csv, /"00:00:00:00"/);

  const jsx = exportAfterEffectsScript(sampleShots, 30);
  assert.match(jsx, /new MarkerValue\("Hook: Keycap typography/);
  assert.match(jsx, /comp\.markerProperty\.setValueAtTime\(0,/);
});
