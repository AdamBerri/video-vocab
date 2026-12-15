import { registerMotionTools } from './motion.mjs';
import { readFile } from 'node:fs/promises';
import { McpServer } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { createMcpExpressApp } from '@modelcontextprotocol/express';
import { NodeStreamableHTTPServerTransport } from '@modelcontextprotocol/node';
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from '@modelcontextprotocol/ext-apps/server';
import { z } from 'zod';
import { catalog, routeNote } from '../skills/video-vocab/scripts/clarify.mjs';
import { searchHypeCuts, getHypeShot } from './hype-corpus.mjs';
import { exportRemotionSpec, exportPremiereMarkersCsv, exportAfterEffectsScript } from '../hype/storyboard.mjs';

const groups = catalog.comparisons;
const resourceUri = 'ui://video-vocab/comparison-v1.html';
const fromHere = (path) => new URL(path, import.meta.url);
const [template, script] = await Promise.all([
  readFile(fromHere('view.html'), 'utf8'),
  readFile(fromHere('dist/view.js'), 'utf8'),
]);
const html = template.replace('/* APP_BUNDLE */', () => script.replace(/<\/script/gi, '<\\/script'));

function message(text, isError = false) {
  return { isError, content: [{ type: 'text', text }], structuredContent: { kind: 'message', text } };
}

async function mediaUrl(path, mime = 'video/mp4') {
  const bytes = await readFile(fromHere(path));
  return 'data:' + mime + ';base64,' + bytes.toString('base64');
}

async function show({ note, comparison_id }) {
  let id = comparison_id;
  let model;
  if (!id) {
    if (!note) return message('Supply an editing note or choose a comparison ID.', true);
    let route;
    try {
      route = await routeNote(note);
    } catch (error) {
      return message(error.message + ' If a pair fits, call this tool with comparison_id.', true);
    }
    if (route.action === 'clarify-scope') {
      return message('Which moment or part of the video would you like to change?');
    }
    id = route.comparison.id;
    model = route.model;
  }
  const group = groups.find((g) => g.id === id);
  if (!group) return message('Unknown comparison ID.', true);
  const options = group.terms.map((t, i) => ({
    key: ['A', 'B'][i],
    term: t.name,
    label: t.label,
    meaning: t.meaning,
    example: t.prompt,
  }));
  const [preview, poster, audioDemo] = await Promise.all([
    mediaUrl('media/' + group.id + '.mp4'),
    mediaUrl('media/' + group.id + '.jpg', 'image/jpeg'),
    group.listen ? mediaUrl('../skills/video-vocab/' + group.listen) : undefined,
  ]);
  return {
    content: [
      {
        type: 'text',
        text: [group.question, ...options.map((o) => o.key + ' · ' + o.label + ' (' + o.term + ')')].join(
          '\n',
        ),
      },
    ],
    structuredContent: {
      kind: 'comparison',
      id,
      request: note || group.example,
      question: group.question,
      cue: group.cue,
      options,
      ...(model ? { routed_by: model } : {}),
    },
    _meta: { preview, poster, ...(audioDemo ? { audioDemo } : {}) },
  };
}

function createServer() {
  const server = new McpServer({ name: 'video-vocab', version: '2.0.0' });
  registerMotionTools(server);
  registerAppTool(
    server,
    'show_video_comparison',
    {
      title: 'Compare video edits',
      description:
        'Show two synchronized editing examples in chat so the creator can choose by eye or ear. Supply an editing note for Jev routing or a known comparison_id for an offline lookup. Wait for the creator’s choice.',
      inputSchema: z.object({
        note: z
          .string()
          .trim()
          .min(1)
          .optional()
          .describe('An editing note, such as “Make the title pop when it slides in.”'),
        comparison_id: z
          .enum(groups.map((g) => g.id))
          .optional()
          .describe('Optional curated pair. Takes precedence over routing.'),
      }),
      annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
      _meta: { ui: { resourceUri } },
    },
    show,
  );
  registerAppResource(
    server,
    'Video edit comparison',
    resourceUri,
    { mimeType: RESOURCE_MIME_TYPE },
    async () => ({
      contents: [
        {
          uri: resourceUri,
          mimeType: RESOURCE_MIME_TYPE,
          text: html,
          _meta: { ui: { csp: { connectDomains: [], resourceDomains: [] } } },
        },
      ],
    }),
  );

  server.registerTool('search_hype_cuts', {
    title: 'Search 110+ Hype Cuts & Game Intros',
    description: 'Search the full Video Vocab Hype corpus (110 SaaS launches, 4 AAA game openings, 101 research lessons, 79 technique tags) by keyword, tag, or kind.',
    inputSchema: z.object({
      query: z.string().optional().describe('Keywords describing the motion, company, or editing move (e.g. "waveform", "Granola", "match cut").'),
      tag: z.string().optional().describe('Optional exact technique tag slug (e.g. "graphic-match-cut", "shared-element").'),
      kind: z.enum(['all', 'launch', 'game', 'research']).optional().describe('Corpus slice to search (default: all).'),
      limit: z.number().int().min(1).max(25).optional().describe('Maximum matches to return (default: 8).')
    }),
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
  }, async (args) => {
    const res = await searchHypeCuts(args);
    const lines = res.matches.map((m, i) => `${i + 1}. [${m.kind}] ${m.title} (${m.company}) — id: ${m.id} (${m.start ?? 0}s-${m.end ?? ''}s)`);
    return {
      content: [{ type: 'text', text: lines.length ? lines.join('\n') : 'No matching shots found.' }],
      structuredContent: res
    };
  });

  server.registerTool('get_hype_shot', {
    title: 'Get Hype Shot Brief & Editor Export',
    description: 'Fetch the full editing brief, timecodes, source link, and Remotion/Premiere/After Effects marker export for a specific Hype corpus shot ID.',
    inputSchema: z.object({
      id: z.string().min(1).describe('Shot ID returned by search_hype_cuts (e.g. "keycap-typography").')
    }),
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false }
  }, async ({ id }) => {
    const shot = await getHypeShot(id);
    if (!shot) return message(`Unknown hype shot ID: ${id}`, true);
    const exports = {
      remotion: exportRemotionSpec([shot]),
      premiereCsv: exportPremiereMarkersCsv([shot]),
      afterEffectsJsx: exportAfterEffectsScript([shot])
    };
    return {
      content: [{ type: 'text', text: `${shot.title} (${shot.company})\n${shot.start ?? 0}s-${shot.end ?? ''}s\nPrompt: ${shot.prompt}\nSource: ${shot.source}` }],
      structuredContent: { shot, exports }
    };
  });
  return server;
}

if (process.argv.includes('--http')) {
  const app = createMcpExpressApp({ host: '127.0.0.1' });
  // Allow a browser-based local MCP host to read responses after the SDK validates its origin.
  app.use('/mcp', (req, res, next) => {
    if (req.headers.origin) {
      res.set('Vary', 'Origin');
      res.set('Access-Control-Allow-Origin', req.headers.origin);
      res.set('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
      res.set(
        'Access-Control-Allow-Headers',
        'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-Id',
      );
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
  app.all('/mcp', async (req, res, next) => {
    const server = createServer();
    const transport = new NodeStreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    res.on('close', () => {
      void server.close().catch(() => {});
    });
    try {
      await server.connect(transport);
      await transport.handleRequest(req, res, req.body);
    } catch (error) {
      next(error);
    }
  });
  const listener = app.listen(Number(process.env.PORT || 3001), '127.0.0.1', () =>
    console.error('Frame Tricks MCP listening at http://127.0.0.1:' + listener.address().port + '/mcp'),
  );
} else {
  await createServer().connect(new StdioServerTransport());
}
