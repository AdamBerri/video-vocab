import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const p = spawn(process.execPath, ['server.mjs'], { cwd: root, stdio: ['pipe', 'pipe', 'inherit'] });
const pending = new Map();
let next = 1;
const lines = createInterface({ input: p.stdout });
lines.on('line', (line) => {
  const r = JSON.parse(line);
  if (pending.has(r.id)) {
    const pair = pending.get(r.id);
    pending.delete(r.id);
    if (r.error) pair.reject(Error(r.error.message));
    else pair.resolve(r.result);
  }
});
p.once('exit', (code) => {
  for (const pair of pending.values()) pair.reject(Error('Server exited ' + code));
});
function notify(method, params = {}) {
  p.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
}
function send(method, params = {}) {
  const id = next++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('Timeout ' + method)), 15000);
    pending.set(id, {
      resolve: (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      reject: (e) => {
        clearTimeout(timer);
        reject(e);
      },
    });
    p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
  });
}
const tool = (name, args) => send('tools/call', { name, arguments: args });
try {
  const hello = await send('initialize', {
    protocolVersion: '2025-11-25',
    clientInfo: { name: 'video-vocab-tests', version: '2.0.0' },
    capabilities: {},
  });
  assert.equal(hello.serverInfo.name, 'video-vocab');
  notify('notifications/initialized');
  const { tools } = await send('tools/list');
  const names = tools.map((t) => t.name).sort();
  assert.deepEqual(names, [
    'list_motion_paths',
    'search_motion_studies',
    'show_motion_study',
    'show_video_comparison',
  ]);
  console.log('MCP handshake', hello.protocolVersion, names.join(', '));
  const r = (await tool('list_motion_paths', { includeStudies: true })).structuredContent;
  assert.equal(r.map.Product.length, 10);
  assert.equal(r.families.length, 20);
  assert.equal(r.paths.length, 31);
  assert.equal(r.paths.find((p) => p.id === 'highlights').ids.length, 12);
  const search = await tool('search_motion_studies', { query: 'turn a device so the screen ends facing me' });
  assert.equal(search.structuredContent.results[0].id, 'phone-turn');
  const empty = await tool('search_motion_studies', { query: 'xxyzzqplygh' });
  assert.equal(empty.structuredContent.results.length, 0);
  const show = (args) => tool('show_motion_study', args);
  const choice = await show({
    selection: 'dolly-zoom,rack-focus,parallax',
    level: 68,
    seconds: 3,
    fps: 24,
    beat: 2,
  });
  assert(!choice.isError);
  assert.equal(choice.structuredContent.items.length, 3);
  assert.equal(choice.structuredContent.items[0].cues[1].frame, 35);
  assert(choice.content[0].text.includes('frame 35'));
  const preset = await show({ path: 'chart-proof' });
  assert.equal(preset.structuredContent.items[0].id, 'line-chase');
  const single = await show({ selection: '#pleated-halo?seconds=2.8&level=30&at=1.75' });
  assert.equal(single.structuredContent.selection.at, 1.75);
  const neighbors = await show({ like: 'pleated-halo', limit: 3 });
  assert.equal(neighbors.structuredContent.items.length, 3);
  assert(!neighbors.structuredContent.items.some((x) => x.id === 'pleated-halo'));
  const query = await show({ query: 'rip the poster to see the next title' });
  assert.equal(query.structuredContent.selection.id, 'paper-rip');
  const copied = await show({
    selection: '#line-chase?level=68&seconds=2.2&set=bar-race,line-chase&tune=12x5,68x2.2&beat=2',
  });
  assert.equal(copied.structuredContent.items[0].level, 12);
  assert.equal(copied.structuredContent.selection.id, 'line-chase');
  for (const bad of [
    { selection: '<x>' },
    { selection: 'missing' },
    { selection: 'stagger', seconds: 2.33 },
    { query: 'zzyzzyxxy' },
    {},
    { selection: 'stagger', query: 'stagger' },
  ]) {
    const fail = await show(bad);
    assert(fail.isError, JSON.stringify(bad));
  }
  const resources = await send('resources/list');
  const uri = tools.find((t) => t.name === 'show_motion_study')._meta.ui.resourceUri;
  assert(resources.resources.some((r) => r.uri === uri));
  const resource = (await send('resources/read', { uri })).contents[0];
  assert(resource.mimeType.startsWith('text/html'));
  assert(resource.text.includes('renderMotionGIF'));
  assert(resource.text.includes('use-motion'));
  assert(!resource.text.includes('<script src='));
  assert.deepEqual(resource._meta.ui.csp, { connectDomains: [], resourceDomains: [] });
  const classic = await tool('show_video_comparison', { comparison_id: 'flat-pan-parallax' });
  assert.equal(classic.structuredContent.kind, 'comparison');
  if (process.env.MOTION_OUTPUT) {
    const output = resolve(process.env.MOTION_OUTPUT);
    mkdirSync(output, { recursive: true });
    writeFileSync(resolve(output, 'app.html'), resource.text);
    writeFileSync(resolve(output, 'app-data.json'), JSON.stringify({ choice, preset, single, copied }));
  }
  console.log('Passed', next - 1, 'stdio calls, two resources and the original comparison tool.');
} finally {
  const exit = once(p, 'exit');
  p.stdin.end();
  await exit;
}
