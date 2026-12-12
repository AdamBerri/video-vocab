import { readFile } from 'node:fs/promises';
import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';
import { loadLibrary } from '../skills/motion-studies/scripts/motion.mjs';

const library = loadLibrary();
const resourceUri = 'ui://video-vocab/motion-v2.html';
const read = (rel) => readFile(new URL(rel, import.meta.url), 'utf8');
const [player, bridge, styles] = await Promise.all([
  read('../skills/motion-studies/assets/explorer.html'),
  read('dist/motion-app.js'),
  read('motion-app.css'),
]);
const html = player
  .replace('</head>', () => '<style>' + styles + '</style></head>')
  .replace('role="tab" id="source-tab"', 'id="source-tab"')
  .replace('<body>', '<body class="embedded loading">')
  .replace(
    '<main>',
    `<p id="app-state" role="status">Loading your selection…</p><main>
 <nav id="motion-picks" aria-label="Selected animations"></nav>
 <div id="choice"><button class="black" id="use-motion">Use this motion</button><span id="choice-status" role="status"></span></div>`,
  )
  .replace('</body>', () => '<script>' + bridge.replace(/<\/script/gi, '<\\/script') + '</script></body>');
const annotations = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};
const reply = (text, structuredContent, isError = false) => ({
  content: [{ type: 'text', text }],
  structuredContent,
  isError,
});
const error = (e) => reply(e.message, { kind: 'error', message: e.message }, true);
const keyword = z.string().trim().min(1).max(512);
const maxResults = z.number().int().min(1).max(12).default(3);

export function registerMotionTools(server) {
  server.registerTool(
    'list_motion_paths',
    {
      title: 'Browse animation goals',
      description:
        'List the offline animation library by goal or category. Return short, ordered groups of candidate IDs for a product shot, chart, title, effect or transition.',
      inputSchema: z.object({
        includeStudies: z
          .boolean()
          .optional()
          .describe('Include a compact map of IDs and names when keyword search is uncertain.'),
      }),
      annotations,
    },
    async ({ includeStudies = false }) => {
      const paths = library.paths;
      const families = [...new Set(library.search().map((s) => s.family))].sort();
      const map = includeStudies
        ? Object.fromEntries(
            families.map((f) => [f, library.search('', { family: f }).map((s) => [s.id, s.title])]),
          )
        : undefined;
      const text = [families.join(' · '), ...paths.map((p) => p.id + ' · ' + p.title)];
      if (map)
        for (const [name, items] of Object.entries(map))
          text.push(name + ' · ' + items.map((s) => s[0]).join(', '));
      return reply(text.join('\n'), { kind: 'paths', families, paths, ...(map ? { map } : {}) });
    },
  );
  server.registerTool(
    'search_motion_studies',
    {
      title: 'Find an animation technique',
      description:
        'Describe what should move and what stays fixed. Search the local motion catalog. Use the IDs in show_motion_study for a playable shortlist, exact timing and prompts.',
      inputSchema: z.object({
        query: keyword.optional(),
        family: keyword.optional(),
        fresh: z.boolean().optional(),
        limit: maxResults,
      }),
      annotations,
    },
    async ({ query = '', family = '', fresh = false, limit }) => {
      const results = library
        .search(query, { family, fresh, limit })
        .map((s) => ({
          id: s.id,
          title: s.title,
          family: s.family,
          description: s.description,
          control: s.label,
          page: s.page,
          change: s.beats[1][1],
        }));
      return reply(
        results.length
          ? results.map((s) => s.id + ' · ' + s.title + ' — ' + s.description).join('\n')
          : 'No match. Try a shorter action or a different category.',
        { kind: 'search', results },
      );
    },
  );
  registerAppTool(
    server,
    'show_motion_study',
    {
      title: 'Explore the motion',
      description:
        'Play one study at a time and return a timed editing brief. Supply one selection (one ID, comma-separated IDs, or a copied player fragment), one curated path, a visual query, or a study ID in like for adjacent options. The player stays local and the three cue frames are zero-based.',
      inputSchema: z.object({
        selection: z.string().trim().min(1).max(4096).optional(),
        path: z.enum(library.paths.map((p) => p.id)).optional(),
        query: keyword.optional(),
        like: keyword.optional(),
        limit: maxResults,
        level: z.number().int().min(0).max(100).optional(),
        seconds: z.number().min(1).max(7).optional().describe('Loop duration in tenths of a second.'),
        beat: z
          .number()
          .int()
          .min(0)
          .max(3)
          .optional()
          .describe('Pause at cue 1, 2 or 3. Zero starts regular playback.'),
        at: z.number().min(0).max(7).optional().describe('Pause at this time in seconds instead of a cue.'),
        fps: z.number().int().min(1).max(240).default(60),
      }),
      annotations,
      _meta: { ui: { resourceUri } },
    },
    async (args) => {
      try {
        const { selection, path, query, like, limit, fps } = args;
        if ([selection, path, query, like].filter(Boolean).length !== 1)
          throw Error('Choose a selection, path, query or related study.');
        const ids =
          selection ||
          (like
            ? library
                .related(like, limit)
                .map((s) => s.id)
                .join(',')
            : path
              ? library.path(path).ids.join(',')
              : library
                  .search(query, { limit })
                  .map((s) => s.id)
                  .join(','));
        if (!ids) throw Error('No matching animation. Try search_motion_studies with a different action.');
        const choice = library.selection(ids, args);
        const items = choice.ids.map((id) => library.brief(id, choice.tuning[id], fps));
        const active = items.find((s) => s.id === choice.id);
        const text = [
          active.title +
            ' · ' +
            active.control +
            ' ' +
            active.level +
            '% · ' +
            active.seconds +
            's · ' +
            fps +
            ' fps',
          active.description,
          ...active.cues.map((b) => b.time + 's / frame ' + b.frame + ' · ' + b.note),
          active.prompt,
          choice.fragment,
          ...(items.length > 1 ? ['Selection · ' + items.map((s) => s.title).join(' / ')] : []),
        ].join('\n');
        return reply(text, {
          kind: 'motion',
          selection: choice,
          items,
          related: library.related(choice.id, 3),
        });
      } catch (e) {
        return error(e);
      }
    },
  );
  registerAppResource(server, 'Motion explorer', resourceUri, { mimeType: RESOURCE_MIME_TYPE }, async () => ({
    contents: [
      {
        uri: resourceUri,
        mimeType: RESOURCE_MIME_TYPE,
        text: html,
        _meta: { ui: { csp: { connectDomains: [], resourceDomains: [] } } },
      },
    ],
  }));
}
