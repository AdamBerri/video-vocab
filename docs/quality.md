[← Frame Tricks](../README.md) · [Open the player](https://frametricks.com/) · [Run the checks](../tools/motion-qa/README.md)

# What was checked

## Opening and discovery in 2.1

The [24 walkthroughs](quality/discovery.json) cover 12 tasks on desktop and phone. The browser passed **164 of 164 checks**. Gemini Decision 1 rated the recordings **74.17/100**. With browser checks included, the score was **81.92/100** against a target of 90. The highest negative control was 0.0651. The clips use scripted interactions. There is no behavioral tracking, and these scores cannot measure real bookmarks or GitHub stars.

- The opening showed 12 distinct studies at 1440 × 900 and seven at 390 × 844. The [first-visit test](../tools/motion-qa/arrival.cjs) checks nine points on each preview, samples changed pixels and verifies that the GitHub action is visible. It counts the selected example only once.
- The browser checked automatic and manual playback, locking one study, switching by thumbnail, preview pause and persistence, saving without switching, playing only favorites, opening a shared selection with empty storage, copying a prompt and copying a selection for an agent. The GitHub check inspects the destination without starring the project.
- [Gemini judged 200 silent clips](quality/openers.json) without names, each rendered at 576 × 324 for 3.6 seconds. Paper tear, Fluted glass and Pixel scatter ranked highest on the combined rubric. No individual loop cleared 75/100. The final order is editorial. Pleated halo stayed first after testing it in the player.
- [The experiments](quality/first-look.json) include ten sequences at two viewing speeds, paired recordings of the two releases and four ways to spend the first 14 seconds. Jev assessed the wording of the controls separately. The first-watch comparisons used the same screen in both orders. One desktop comparison involving automatic gallery scrolling exceeded the 0.25 negative-control limit and was excluded from the decision.

### How the new opening compared

For each comparison, Gemini saw both screen recordings, then the reverse order. The table averages the new version's score as the first option and one minus the old version's score as the first option. Above 0.65 favored the new version and below 0.35 favored the previous version. Values near 0.5 were inconclusive.

| Compared with 2.0.1 | Desktop | Phone |
| --- | ---: | ---: |
| Visible range | 0.68 | 0.87 |
| Ease of selecting artwork | 0.74 | 0.83 |
| Reason to return | 0.72 | 0.87 |
| GitHub action | 0.67 | 0.86 |
| Saving one animation | 0.55 | 0.57 |

The comparison favored the new gallery for seeing the range and choosing a different study. The save control still needs observation with real visitors. The model also struggled to identify simultaneous thumbnail motion, which is why the browser checks pixels separately. The [method and six dimensions](../tools/motion-qa/README.md) are shared with the earlier release. Comparisons of the task averages across releases are limited because the tasks changed.

## Earlier 2.0 evaluation

The original 200-study edition passed 800 of 800 browser assertions. Gemini Decision 1 rated the videos 75.68/100. The combined result was 82.98/100, below the target of 90.

## Frame and control checks

[Per-study results](quality/frames.json) · [Browser test](../tools/motion-qa/check.cjs)

For each animation the test draws twelve moments at the minimum, default and maximum control values. The default sequence is drawn a second time and compared pixel by pixel through the canvas output. Each control must change the drawing at some point. All 200 studies produced three distinct images at their annotated cues.

The player was also checked at twelve widths from 320 to 1440 pixels. The test opens each study, examines the three cues, switches through the panels and checks for page overflow. It checks offline settings, next and previous navigation, and the contents of the downloaded skill. The GIF pack was decoded separately, with 54 frames per study at the default duration.

## Recorded use

[Walkthrough scores and individual assertions](quality/walkthroughs.json) · [Recording script](../tools/motion-qa/walk.cjs) · [Video review rubric](../tools/motion-qa/review.py)

Every one of the 20 categories has a full walkthrough on desktop and phone. Another 27 tasks were recorded at both sizes. These cover discovery, controls, pasting and resuming a choice, copying a personalized prompt, saving a set with different settings, GIF export and installation. The phone view uses a touch-enabled Chrome context at 390 × 844. The desktop view uses 1440 × 900.

| Group | Recordings | Browser checks | Gemini video | Combined |
| --- | ---: | ---: | ---: | ---: |
| All | 94 | 800 / 800 | 75.68 | 82.98 |
| Category tours | 40 | 520 / 520 | 80.70 | 86.49 |
| Individual tasks | 54 | 280 / 280 | 71.96 | 80.37 |
| Desktop | 47 | 400 / 400 | 78.54 | 84.98 |
| Phone | 47 | 400 / 400 | 72.82 | 80.98 |

For each recording, the combined score gives 70% weight to the mean of six video judgments and 30% to its proportion of passing browser checks. Recordings count equally in each group. Any judgment below 0.75 merits review. An unrelated shopping question serves as a negative control and has no weight. The highest control score was 0.083.

The clearest strength was communicating what the player does. The weakest dimension was following a task from one step to the next. Phone sharing, related choices and export deserve more usability testing. Watching a video cannot verify a clipboard payload, so the browser assertions check that directly.

Testing caught a saved-list export that applied the current study’s settings to every item. The corrected test opens the copied selection and verifies the values on both studies. Other fixes included an old frame bleeding into a strip transition and two identical pause points in the freeze-frame example.

## Search

The search helper and player share one deterministic index. The checks use written prompts and a set of acceptable IDs for each. The requests were written for this project. They are synthetic examples and overlap with the vocabulary of the catalog.

| Set | Queries about motion | Expected ID first | Expected ID in top three |
| --- | ---: | ---: | ---: |
| [Development set](quality/regression.json) | 100 | 100 | 100 |
| [Additional probes](../tools/motion-qa/probes.json) | 60 | 57 | 59 |
| [Fresh wording](quality/fresh.json) | 60 | 41 | 50 |

The development set also contains five unrelated requests, all of which returned no results. Both of the first two sets informed search improvements. The last 60 were written after those changes. An independent collection of real user searches would be a stronger test. The ten misses on fresh wording are preserved in the [result file](quality/fresh.json).

A common failure is that the request names a visual analogy. For example, a rotating tube of letters can lead to the wrong object even though [Type cylinder](studies/type-cylinder.md) is available. The agent’s `map` command provides a compact index for manual selection.

## Model checks

[Written directions](quality/writing.json) · [Fresh relevance results](quality/fresh.json)

Jev 1.14.0 scored the text of every study for clarity of the changes over time and usefulness of the editing direction. All 200 met the 0.75 threshold after revisions. These judgments cover writing. The actual animation checks are above.

For search, Jev separately evaluated the returned titles and descriptions without seeing the list of expected IDs. Among the 100 development requests, 71 first suggestions and 93 shortlists cleared 0.75. Among the 60 fresh requests, 27 first suggestions and 41 shortlists cleared that threshold. A correct ID can still be a weak explanation of a requested shot. Check the action in the player before using it.

## Integration checks

[Skill tests](../tools/motion-qa/agent.test.mjs) · [MCP protocol test](../mcp/test.mjs) · [Embedded player test](../tools/motion-qa/app.cjs)

The local CLI tests exercise IDs, titles, curated paths, separate settings per example, exact pauses, frame rates, linked installations and refusing to overwrite an output. The MCP protocol test starts the server and calls its tools over stdio. An isolated browser fixture exercises the actual returned player with messaging, context-only and manual-copy host capabilities. A real host may offer a different set of capabilities.
