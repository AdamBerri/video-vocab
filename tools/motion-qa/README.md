# Motion Explorer tests

Build the player using `node hype/build.mjs`. For source changes, see [the regeneration instructions](../../CONTRIBUTING.md). Use a fresh output directory and a build you control. Chrome, FFmpeg with libx264, Python 3 and Node 22+ are needed to record browser journeys.

## Offline tests

~~~sh
node hype/check.mjs
node --test tools/motion-qa/agent.test.mjs
node tools/motion-qa/docs.mjs --check
node tools/motion-qa/benchmark.mjs
node tools/motion-qa/benchmark.mjs --probes
node tools/motion-qa/benchmark.mjs --unseen
~~~

The last three commands run the development, additional and fresh search sets. Add `--json` to inspect the actual proposals. The fresh set is now public and useful for regression testing. Use new prompts to estimate performance after tuning.

## Browser checks

~~~sh
npm install --prefix tools/motion-qa --no-save --no-audit --ignore-scripts playwright-core@1.57.0
node tools/motion-qa/node_modules/playwright-core/cli.js install ffmpeg
export MOTION_OUTPUT=work/motion-qa
node tools/motion-qa/check.cjs
MOTION_OUTPUT=work/opening node tools/motion-qa/arrival.cjs
python3 -m http.server 8324 --directory hype/dist --bind 127.0.0.1
~~~

The first-visit recorder checks the artwork against a nine-point visibility test, samples changing pixels, and verifies a visible GitHub star link at desktop and phone widths. Its output includes local MP4s and per-screen measurements. Keep recordings out of Git.

The frame test compares every study at twelve points, at minimum, default and maximum intensity. It redraws each default frame to check deterministic seeking. The browser also checks three distinct pause points, offline download contents and page overflow at twelve viewport widths.

In another terminal, run the recorder from the repository root. The two modes capture different tasks into the same report directory.

~~~sh
export MOTION_OUTPUT=work/motion-qa
node tools/motion-qa/walk.cjs after
node tools/motion-qa/walk.cjs tours
~~~

An optional second argument selects a base URL. A third selects a comma-separated list of stories. For example, use `tours http://127.0.0.1:8324 tour-Materials,tour-Logos` or `after http://127.0.0.1:8324 goal,handoff,paste`. There are 27 tasks and 20 category tours per device. Individual tasks run serially to isolate clipboard writes.

The test captures only the app viewport in fresh Chrome contexts. It exercises the test clipboard, storage, downloads, sharing and player controls. Green rings indicate pointer input. The JSON accompanying each MP4 records browser state checks independently of any model review.

## Local MCP fixture

~~~sh
export MOTION_OUTPUT="$PWD/work/motion-app"
npm ci --prefix mcp --no-audit --no-fund
npm --prefix mcp run build
npm --prefix mcp test
node tools/motion-qa/app.cjs
~~~

The protocol test writes the server’s HTML resource and structured sample results to the output directory. The browser test uses these files inside a sandboxed iframe with simulated host capabilities. It checks that opening a result sends no choice, that only an explicit click returns the selected settings, and that the player makes no external requests.

## Recorded review

Run `python3 tools/motion-qa/review.py` from the repository root to recompute the published walkthrough totals from [the recorded scores](../../docs/quality/walkthroughs.json). This works without a network connection, a key or a separate client.

To check your own recordings, run `python3 tools/motion-qa/review.py "$MOTION_OUTPUT"`. The script reads local ratings from `ratings/`, writes `results.json` and reports any missing evaluations. Keep recordings and ratings outside tracked folders.

Live scoring is optional. Inspect every video and task description first. Only if the recordings may be shared, set `GEMINI_API_KEY` in the shell and add `--live` to the command with an explicit output folder. This sends each uncached recording to Google's Decisions API using your account and may incur charges. A missing key stops the call.

Each recording receives six Gemini Decision 1 judgments and a negative control. The composite gives their mean 70% and the passing fraction of browser assertions 30%. The control is excluded. Flag any dimension below 0.75 or a control above 0.25. The target is 90/100. Every action should pass separately. Report unavailable ratings and known limitations alongside the results.
