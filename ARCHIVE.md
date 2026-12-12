# Video Vocab · Original comparison library

The original collection is preserved for local use. Run the build instructions below and use localhost for these routes.

[![Video Vocab. Flat pan and 2.5D parallax compared using the same bottle, fern and light.](site/share.png)](http://127.0.0.1:8080/comparisons/flat-pan-parallax/)

“I want this still to feel deeper.” Watch two treatments of the same shot. On the left, everything slides together. On the right, the fern travels farther than the bottle, and the light on the wall barely moves.

Pick the right-hand version and copy a direction an editor or video model can act on.

> Split the still into three layers. Slide the fern left 104 px, the bottle 52 px and the backdrop 15 px over the same interval. Keep the label sharp and the shadow attached.

Select A or B to update the example. Edit the prompt directly. **Copy prompt** gives you the exact text in the editor. **Copy for agent** includes your note and asks the agent to adapt the technique to your footage. A shared comparison link remembers the side you picked. It leaves your note and edits in the browser.

The website matches your note locally against technique names, everyday phrases and [examples routed by Jev](site/edit-notes.json). If several options fit, choose one from the suggestions. For live Jev classification, use the [agent skill](skills/video-vocab/SKILL.md). [Try the 11 chat cards and set up MCP](http://127.0.0.1:8080/skill/).

## Explore the library

Browse **330 playable terms** and **112 comparisons**. Try a few different editing problems.

| What you want | Try both versions |
| --- | --- |
| Give a photo depth | [Flat pan and 2.5D parallax](http://127.0.0.1:8080/comparisons/flat-pan-parallax/) |
| Change the time of day | [Warm and cool white balance](http://127.0.0.1:8080/comparisons/temperature/) |
| Give a landing some spring | [Bounce and elastic easing](http://127.0.0.1:8080/comparisons/spring/) |
| Fit two different screen shapes | [Letterboxing and pillarboxing](http://127.0.0.1:8080/comparisons/bars/) |
| Make a held note waver | [Tremolo and vibrato](http://127.0.0.1:8080/comparisons/modulate/) |
| Put an echo behind a pluck | [Slapback and ping-pong delay](http://127.0.0.1:8080/comparisons/echo/) |

Drag the timeline or use comma and period to step through a move in 1/30-second increments. Use the arrow keys to browse, space to pause, and slash to search. Turn on sound with a speaker button. Bookmarks live in this browser. Select **Saved** to copy a collection of prompts and their links.

The previews are teaching examples. Color, lighting and optical effects are visual approximations. The audio examples use synthesized sounds. Adjust the numbers in each prompt to fit your footage.

## Run locally

The static build uses Node 22 or newer and Python 3 for the skill ZIP. Playback uses standard browser APIs. The public build requires no accounts or API keys.

~~~sh
node site/build.mjs
node site/check.mjs
node site/skill-index.mjs --check
python3 -m http.server 8080 --directory site/dist --bind 127.0.0.1
~~~

Open [localhost on port 8080](http://127.0.0.1:8080). For another host, pass the output directory and public origin to the build command. Deploy the generated directory. After changing a comparison, run `node site/build.mjs`, then `node site/skill-index.mjs` to refresh the skill index. Run the build again to package the updated index in the download.

## Ask an agent to find the words

The [skill](skills/video-vocab/SKILL.md) includes two ways to show alternatives. Browse all 112 pairs locally by ID. Optional live matching uses Jev to select a topic and then a comparison. The offline list, preview links and A/B prompt choices work without an API key.

~~~sh
cd skills/video-vocab
node scripts/direct.mjs --list
node scripts/direct.mjs --card flat-pan-parallax
node scripts/direct.mjs --pick flat-pan-parallax B
~~~

If you enable the optional API described below, `node scripts/direct.mjs --live "Add depth to a product still"` sends the note and the comparison criteria to TypeSafe. It returns the model, per-choice probabilities and thresholds. The agent asks for clarification when the choice is uncertain. The creator picks the treatment.

### Inline previews

The original 11 comparison cards also work offline in a chat or in the [local gallery](gallery.html).

| Editing note | A | B | Example |
|---|---|---|---|
| Make the title pop. | Ease-out | Overshoot | [Compare](skills/video-vocab/assets/title-motion.gif) |
| Bring me closer to the subject. | Zoom in | Dolly in | [Compare](skills/video-vocab/assets/closer.gif) |
| Reveal more of the surroundings. | Pan | Tilt | [Compare](skills/video-vocab/assets/look-around.gif) |
| Make these scenes flow together. | J-cut | L-cut | [Compare](skills/video-vocab/assets/split-edit.gif) · [Listen](skills/video-vocab/assets/split-edit.mp4) |
| Soften the switch between these scenes. | Cross dissolve | Dip to black | [Compare](skills/video-vocab/assets/visual-transition.gif) |
| Tighten this bit where nothing happens. | Jump cut | Cutaway | [Compare](skills/video-vocab/assets/cover-cut.gif) |
| Let this moment hang. | Slow motion | Freeze frame | [Compare](skills/video-vocab/assets/moment.gif) |
| Make the words appear as we go. | Typewriter reveal | Word-by-word reveal | [Compare](skills/video-vocab/assets/caption-reveal.gif) |
| Get the music out of the way here. | Audio ducking | Audio fade-out | [Compare](skills/video-vocab/assets/music-level.gif) · [Listen](skills/video-vocab/assets/music-level.mp4) |
| Give this product still some movement. | Flat pan | 2.5D parallax | [Compare](skills/video-vocab/assets/flat-pan-parallax.gif) |
| Make this cut disappear in the motion. | Foreground wipe | Whip-pan transition | [Compare](skills/video-vocab/assets/hidden-cut.gif) |

### Interactive MCP card

The `show_video_comparison` tool displays synchronized A/B previews inside an MCP Apps host. Click either choice to return the selected technique to the conversation. Hosts with model-context support can carry the choice to the next turn. Both audio pairs include a sound player.

Run these commands from the repository root with Node 22 or newer.

```sh
npm ci --prefix mcp
npm --prefix mcp run build
```

For a local stdio connection, configure the host to launch `node` with the absolute path to `mcp/server.mjs` as its argument. For a local Streamable HTTP connection, run `npm --prefix mcp start -- --http` and connect the host to `http://127.0.0.1:3001/mcp`. Set `PORT` to choose another port.

Call `show_video_comparison` with `{"comparison_id":"visual-transition"}` for an offline example, or `{"note":"Make the title pop when it slides in."}` for live Jev routing. The server returns the animated preview and optional audio to the card through tool-result metadata. The question and choice labels are also included in the text response. The inline UI uses the [MCP Apps protocol](https://github.com/modelcontextprotocol/ext-apps).

### Agent skill

Point your agent at [the skill](skills/video-vocab/SKILL.md) and ask “Make the title pop when it slides in. Show me the options.” To install it for a project, copy the entire `skills/video-vocab` folder into that agent's skills directory, such as `.agents/skills/` for Codex or `.claude/skills/` for Claude Code. The bundled media files travel with it.

Choose a pair by ID or opt in to a live suggestion. The skill displays the media, waits for the creator's answer, and adapts the selected example into a prompt. When the creator has already specified the exact change, the agent can go straight to the prompt.

## Run the helper

From `skills/video-vocab/`, with Node 22 or later:

```sh
node scripts/clarify.mjs --card title-motion
node scripts/clarify.mjs --pick title-motion B
```

Optional live calls read `TYPESAFE_API_KEY` from the environment of the process making the request. The request includes the note and the comparison criteria. The preview files stay on your machine. Without a key, `--list`, `--card title-motion`, and `--pick title-motion B` work offline.

**Another decision model.** Use `--request NOTE` for the provider-neutral question and exact candidate keys inside the Jev request envelope. Have your adapter return a JSON object with a model identifier and `answers.comparison` containing `type: "choice"`, `choice`, and `probabilities` for every candidate including `other`. Run `--result FILE NOTE` to validate the result and obtain the same chat card. A provider without distributions can select a comparison by ID using `--card ID`; identify the provider and omit probability claims.

**Routing.** The initial settings show one pair when its probability is at least 0.45 and its lead is at least 0.12. An `other` result or a close call requests a scope question. These are starter settings for selecting examples. The A/B choice always belongs to the creator.

## Add a source-backed term

The [animation and digital marketing glossary](skills/video-vocab/references/marketing-animation-vocabulary.md) covers paid social, ecommerce product demos, SaaS walkthroughs, and motion graphics. It includes 136 source-linked terms with original example prompts and four time-coded briefs. The [glossary data](skills/video-vocab/references/marketing-animation-vocabulary.json) includes the Jev rubric, results, and editorial decisions.

The [production and finishing glossary](skills/video-vocab/references/video-production-vocabulary.md) adds 83 entries for animation looks, lighting, compositing, preproduction, and ad delivery. The [AI video troubleshooting guide](skills/video-vocab/references/ai-video-troubleshooting.md) adds 26 entries for diagnosing and revising shots. The [shared data file](skills/video-vocab/references/video-production-vocabulary.json) includes sources, Jev results, and editorial decisions for both.

The [studio collection](skills/video-vocab/references/studio-vocabulary.json) adds 64 source-linked prompts in 32 pairs. It includes color grading, framing, transitions, motion and sound. The file records the Jev prompt rubric, thresholds, first-pass revisions and editorial source decisions. The catalog also supplies the standalone Flat pan entry.

The research pass used Context.dev web search, Markdown and highlights across 329 topics. It collected 4,534 results, including repeated pages. Jev evaluated 1,815 candidate passages for relevance. [Further reading](skills/video-vocab/references/further-reading.json) contains supplementary links. [Reading review](skills/video-vocab/references/reading-review.json) records the rubric and scores for links selected with Jev. A relevance score measures topical fit. It does not establish factual correctness or guarantee that the publisher will keep a page available.

Start with a public guide, a paper or an example you have permission to use. Record its URL, title and the passage or timestamp that supports the technique. Separate what you can observe from your interpretation. Write the definition in your own words, add a concrete editing direction and make original previews for both sides. Keep credentials, research exports and private recordings out of the repository.

The glossary contains source links and historical review scores. You can inspect, extend and build the collection offline. The static player makes no model requests.

### Project map

- [Site generator](site/build.mjs) joins the glossaries, preview index and comparison data.
- [Studio renderer](site/studio.js) draws the layered product stage and animated demonstrations.
- [Sound renderer](site/sound.js) synthesizes stereo samples and draws the waveform from those samples.
- [Inline catalog](skills/video-vocab/references/catalog.json) contains the original comparison sources. [Media generator](tools/render_examples.py) rebuilds the original comparison assets with Pillow and FFmpeg.
- [Font licenses](site/fonts/) cover Rethink Sans and Doto. The publisher links point to material on third-party sites. Their authors retain rights in those materials.

## Publisher examples

- StudioBinder shows a push-in from The Godfather and a zoom from Full Metal Jacket. [Open the example](https://www.studiobinder.com/blog/different-types-of-camera-movements-in-film/)
- StudioBinder’s tilt section breaks down the dinosaur reveal in Jurassic Park. [Open the example](https://www.studiobinder.com/blog/different-types-of-camera-movements-in-film/)
- DINFOS walks through offsetting the sound and picture edit points in Premiere. [Open the example](https://pavilion.dinfos.edu/How-To/Article/2286253/how-to-edit-video-with-the-j-cut-and-l-cut/)
- Compare MDN’s interactive easing curves and its ball that goes past the boundary and returns. [Open the example](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier#bouncing_effect)
- Adobe’s range selector can address characters or whole words. Look for “Units and Based On.” [Open the example](https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html)
