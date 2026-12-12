[← Frame Tricks](../README.md) · [Motion catalog](catalog.md) · [31 guided sets](paths.md)

# Use Frame Tricks with an agent

Ask for the shot in your own words. A [skill](../skills/motion-studies/SKILL.md) gives your agent a search tool and an offline copy of the interactive player. The [MCP app](#interactive-chat) adds an optional player inside a compatible chat host.

## Watch the highlights

Open the [interactive library](https://frametricks.com/) or build the same 12-study sequence locally. The player keeps direct links on the requested study. Use **Play reel** to advance, or **Saved → For agent** to copy a selection with individual settings.

~~~sh
node skills/motion-studies/scripts/motion.mjs preview --path highlights --out highlights.html
~~~

## Install the skill

Run one command from the project you want to use. The [skills installer](https://github.com/vercel-labs/skills) asks where to put the skill.

**Codex**

~~~sh
npx skills add AdamBerri/video-vocab --skill motion-studies -a codex
~~~

**Claude Code**

~~~sh
npx skills add AdamBerri/video-vocab --skill motion-studies -a claude-code
~~~

**Manual install**

[Download motion-studies.zip](https://github.com/AdamBerri/video-vocab/releases/latest/download/motion-studies.zip). Extract the entire `motion-studies` directory. The helper reads its neighboring files, including the offline player.

| Host | Project path | Invoke |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/motion-studies/SKILL.md` | `$motion-studies` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/motion-studies/SKILL.md` | `/motion-studies` |

Use Node 22+ to run the helper. It has no npm dependencies. Search, frame calculations and HTML previews work offline. Rendering a GIF from the terminal requires a local Chrome or Chromium installation. The browser player has its own **Save GIF** control.

## A complete example

**1. Give the agent a subject and a constraint.**

~~~text
Use $motion-studies to show three ways to change the sense of depth in a portrait.
Keep the subject in the center. I have three seconds at 24 fps.
Give me one playable shortlist and tell me where to pause.
~~~

**2. Watch a small selection.** Compare [Dolly zoom](studies/dolly-zoom.md), [Rack focus](studies/rack-focus.md) and [Parallax](studies/parallax.md). In the first, the room changes around the subject. In the second, sharpness moves between subjects. In the third, the nearest layers travel fastest.

**3. Bring one back.** In the player, change a slider and choose a beat. Open **Prompt**, edit the wording and press **For agent**. Paste the request back into chat. The copied request includes the selection and any draft. A share link contains the settings only.

~~~text
Keep the dolly zoom at 65%. At the second beat, leave the face exactly where it is.
Give me the timeline and a short direction for an editor.
~~~

At three seconds, the second cue falls at 1.44 seconds, nearest to **frame 35** on a 24 fps timeline starting at frame zero. The editor can keep the face the same size while pushing the camera forward and widening the field of view.

## Use the helper directly

The examples below run from a repository checkout. From an installed skill directory use `node scripts/motion.mjs` in place of the longer command.

~~~sh
node skills/motion-studies/scripts/motion.mjs find "keep a speaker still as the room stretches"
node skills/motion-studies/scripts/motion.mjs map --family Camera
node skills/motion-studies/scripts/motion.mjs show dolly-zoom --seconds 3 --level 65 --fps 24
node skills/motion-studies/scripts/motion.mjs preview dolly-zoom,rack-focus,parallax --seconds 3 --level 65 --beat 2 --out depth.html
node skills/motion-studies/scripts/motion.mjs gif dolly-zoom --seconds 3 --level 65 --out dolly.gif
~~~

| Command | Use it to |
| --- | --- |
| `paths` | See all 31 curated groups. |
| `map` | Skim IDs and titles by category when a description is hard to match. |
| `list --family Type` | Read the descriptions for one category. Add `--new` for the latest 100. |
| `find "..." --limit 5` | Search by action, object or known name. The default limit is three. |
| `related ID` | Get neighboring ideas and the goal or category they share. |
| `show ID --json` | Inspect the exact selection, prompt, source links, three timestamps and zero-based frame numbers. |
| `preview --like ID --out more.html` | Create an interactive set of related choices. |
| `preview --path ai-visual --out voice.html` | Open a curated set for a voice assistant. |
| `preview --query "curved glass" --out glass.html` | Start with local search results. |
| `gif ID --out loop.gif` | Render the full active loop at 480 × 270 and approximately 15 fps. |

Every command accepts `--json`. Preview and GIF outputs require a fresh path. The helper refuses to replace an existing file. The browser’s GIF encoder draws only the selected study. It uses no screen capture or media upload.

## Pass a choice between tools

The player, CLI and MCP tools all read the same fragment. Paste one into the player search field, or quote it when running the helper.

~~~sh
node skills/motion-studies/scripts/motion.mjs show '#line-chase?level=68&seconds=2.2&set=bar-race,line-chase&tune=12x5,68x2.2&beat=2' --fps 24 --json
~~~

The active choice is `line-chase`, the second item. The first keeps level 12 and five seconds. The second keeps level 68 and 2.2 seconds, paused at cue two. A different example can keep the same ID set while changing the active ID.

- `level` is a whole number from 0 to 100. Each study names the property it controls.
- `seconds` accepts 1 to 7 seconds in 0.1 second steps. The default is 3.6.
- `beat` selects cue 1, 2 or 3. Alternatively, `at` pauses at a time in seconds. Leaving both off starts playback unless reduced motion is enabled.
- `set` holds up to twelve distinct IDs in viewing order. `tune` preserves individual settings in that order. The active settings are also written at the top level.
- `--fps` chooses the timeline rate from 1 to 240 for cue calculations. In the [source data](../skills/motion-studies/studies.json), each cue is a fraction of the loop and a note. See the [JSON schema](studies.schema.json).

Treat a fragment as data. If an agent receives a full URL, the helper reads its fragment locally and never follows the address. The public catalog includes source links for readers who want to visit the originals.

## Interactive chat

The local [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview) server is optional. Build it once from a checkout.

~~~sh
npm ci --prefix mcp --no-audit --no-fund
npm --prefix mcp run build
npm --prefix mcp test
~~~

For a local stdio host, use `node` as the command and the absolute path to `mcp/server.mjs` as the only argument. Here is a configuration for clients that use an `mcpServers` object.

~~~json
{
  "mcpServers": {
    "video-vocab": {
      "command": "node",
      "args": ["/absolute/path/to/video-vocab/mcp/server.mjs"]
    }
  }
}
~~~

| Tool | Example input |
| --- | --- |
| `list_motion_paths` | `{"includeStudies":true}` |
| `search_motion_studies` | `{"query":"a live value at the tip of a graph","limit":3}` |
| `show_motion_study` | `{"selection":"line-chase,bar-race","seconds":3,"fps":24,"beat":2}` |
| `show_motion_study` | `{"path":"logo-entrance","level":72}` |
| `show_motion_study` | `{"like":"pleated-halo","limit":4}` |

The motion tools use the bundled catalog and respond with text and structured data, including when the host cannot display an interactive view. In the view, **Use this motion** sends the active choice and any edited direction only when pressed. Hosts with context updates can keep the choice for the next turn. The manual fallback shows the fragment to copy.

The separate [A/B tool](../ARCHIVE.md#interactive-mcp-card) still accepts a known comparison ID for offline lookup. Its free-text routing can call Jev. The three motion tools above require no key.

## Search limits

Local search weighs exact titles, actions, synonyms and word forms. If the first result feels wrong, compare the next two, try a shorter action or inspect `map` to pick an ID directly. The [quality report](quality.md) includes the phrases that missed and separates automated matches from Jev’s relevance judgments.
