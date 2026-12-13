# Contributing a motion study

A useful study isolates one visible change. Pick a subject, decide what stays still, then choose one property that a viewer can adjust without breaking the example.

## Source map

| Part | Where to edit |
| --- | --- |
| Player layout, controls and styling | [View](hype/motion/view.html) · [Playback](hype/motion/play.js) · [Styles](hype/motion/style.css) |
| Original studies | [Cue data](hype/motion/studies.txt) · [Search terms](hype/motion/aliases.json) · [Renderer](hype/motion/draw.js) · [Additional scenes](hype/motion/more.js) |
| New collections | [Study files](hype/motion/sets/) · [Scene modules](hype/motion/scenes/) · [Drawing helpers](hype/motion/primitives.js) |
| Curation and retrieval | [Guided sets](skills/motion-studies/paths.json) · [Shared library](skills/motion-studies/scripts/core.mjs) |
| Packaging and integrations | [Build](hype/motion/build.mjs) · [ZIP](hype/motion/package.py) · [Inline app](mcp/motion.mjs) |
| Catalog pages and media | [Markdown generator](tools/motion-qa/docs.mjs) · [Preview renderer](tools/motion-qa/render.cjs) |

## Author a study

1. Keep IDs lowercase and stable. For the paired collections each line contains ten fields separated by a pipe. See [Materials](hype/motion/sets/materials.txt).
2. Write three visible actions at increasing percentages. The first two characters in each cue are the whole percentage, followed by a space and a short observation. Choose a frame where the change is visible.
3. Write a direction a designer could follow. Name the subject, motion, constraints and finish. Include everyday search words in the last field.
4. Draw the study from normalized time `t` and control `u`, both between 0 and 1. Keep each frame independent of the previous frame. Use seeded variation for particles. Draw a complete background before clipping or blending.
5. Verify the motion at both control extremes, while paused and in a narrow viewport. Keep the pose legible at thumbnail size. Use original artwork and upright typography.

~~~text
id|Title|Family|Control|Description|08 First cue|42 Second cue|76 Final cue|Editing direction|search terms
~~~

The current edition contains 20 groups of ten. If a contribution changes the number of studies, update collection order, expected counts, preview sheets and the corresponding tests together. Keep existing links working.

## Build and verify

Use Node 22+, Python 3 and a clean checkout. Source changes in a renderer can move line numbers in the generated catalog. Regenerate after formatting.

~~~sh
node hype/build.mjs --sync-skill
node hype/check.mjs
node --test tools/motion-qa/*.test.mjs
node tools/motion-qa/benchmark.mjs
node tools/motion-qa/docs.mjs
node tools/motion-qa/docs.mjs --check
python3 tools/motion-qa/review.py
~~~

The last command recalculates published scores offline. It uses the included data and sends no requests.

The generated skill catalog, embedded player, [animated galleries](examples/README.md) and study pages are tracked so a checkout works immediately. Avoid editing generated files by hand. Open `hype/dist/playground.html` to check the portable version. The full workflow also verifies the [older comparison library](ARCHIVE.md).

## Refresh rendered previews

The renderer uses a locally installed Chrome and Playwright Core. These commands regenerate an edited study and the still sheets. Omit all arguments to regenerate every preview. The optional `MOTION_OUTPUT` directory lets you inspect media before replacing tracked files.

~~~sh
npm install --prefix tools/motion-qa --no-save --no-audit --ignore-scripts playwright-core@1.57.0
node tools/motion-qa/render.cjs cover posters pleated-halo
node tools/motion-qa/docs.mjs --check
~~~

Run `node tools/motion-qa/render.cjs readme` to regenerate only the title animation and its reduced-motion still. The other seven previews at the top of the README reuse the study loops and posters.

For local agent checks run `npm ci --prefix mcp`, `npm --prefix mcp run build` and `npm --prefix mcp test`. See [the browser test guide](tools/motion-qa/README.md) for recorded journeys and the isolated app fixture.

## Before proposing a change

Explain what is different on screen and provide a short way to reproduce it. Include a cue time and a search phrase. Verify keyboard, touch and reduced-motion behavior when changing the player. Include the commands you ran and any remaining problems. The [review guide](AGENTS.md) describes additional checks. Model accounts are optional. Keep credentials, personal prompts and third-party video files out of pull requests.
