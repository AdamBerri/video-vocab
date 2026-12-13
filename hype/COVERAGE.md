# Which edits are still missing?

The full-film review covers 110 of the [137 launches](LAUNCHES.md). The additional 27 have reviewed [shot excerpts](SHOT-PROMPTS.md) and no whole-film scores. We added **65 individually timed lessons** across 40 of them. Seven films still have a possible missing effect above our review threshold. We cannot establish complete coverage.

[Explore 101 research lessons](RESEARCH.md) · [Per-film and per-window decisions](motion-review.json) · [Jev scores](research-review.json) · [Run the player](../README.md#play-it)

## Four places to start

| Film | Pause at | What changed |
| --- | --- | --- |
| [MiniMax · H3 Image](https://shipscenes.com/v/minimax-official-meet-minimax-h3-image) | 13.33s | A moving image becomes a billboard inside a larger world. |
| [Motion · Video Agent](https://shipscenes.com/v/motion-general-video-agent) | 78.33s | An editor replaces a live presenter one square at a time. |
| [Runway · Web design](https://shipscenes.com/v/runway-web-design-introducing-connect-replit-generate) | 61.83s | The overhead angle turns the cast into a radial pattern. |
| [Krea · Krea Video](https://shipscenes.com/v/krea-all-new-krea-video) | 24.83s | The appearance of the letters demonstrates the verb. |

## The remaining review queue

Gemini Decision 1 flagged each **film**. The timestamps and notes below are editorial follow-up ideas. A high model score cannot identify exactly which technique is missing.

| Launch | Possible miss | Where to look next |
| --- | ---: | --- |
| [Motion · Video Agent](https://shipscenes.com/v/motion-general-video-agent) | 0.89 | 10–16s. Rapid inserts of input, applications and warning panels. Compare the checkerboard later in the film. |
| [Anthropic · Claude Duet](https://shipscenes.com/v/anthropic-opening-research-preview-claude-duet-new-app) | 0.76 | 60–66s. Testimonial videos push the line of type off screen. This candidate scored low for visual invention. |
| [Rive · GPU Canvas](https://shipscenes.com/v/rive-gpu-canvas-3d-shaders-effects) | 0.76 | 10–16s and 40–46s. The viewpoint change and colored preview reel need stronger confirmation. |
| [Figma · Code on the canvas](https://shipscenes.com/v/figma-today-config-india-we-announced-new-ways) | 0.74 | 44–50s. Check whether the closing token assembly adds a distinct move beyond the other Figma ending. |
| [AWS · Developer onboarding](https://shipscenes.com/v/aws-got-lot-easier-to-use) | 0.70 | 30–36s. Inspect the stack of translucent panels behind the text. |
| [Vercel · UI SDK](https://shipscenes.com/v/vercel-ui-sdk-introducing) | 0.69 | 37–41s. The staggered rings are visible but scored low for visual invention. |
| [Replit · Agent purchasing](https://shipscenes.com/v/replit-agent-buy-things-business) | 0.69 | 5–11s. Inspect the timing as a request becomes a stack of options. |

## How we looked for misses

1. We matched all 110 audit entries to their source films. The original launch loops occupy about 625 seconds. The full visual samples total 4,463.5 seconds. Each source was sampled at six frames per second for its full runtime. The review covers 26,781 sampled frames. Fast transitions can fall between samples. This pass did not evaluate audio.
2. Gemini Decision 1 reviewed each full sampled video, then evaluated six-second contact sheets with a one-second overlap and a final end-aligned window. Each row holds one second of frames. It returned decisions for 906 of 914 sheets. Eight provider-blocked sheets received visual inspection. Their missing scores stay blank. The model may further sample the video inputs.
3. We looked for physical and digital worlds meeting, matching actions, changes of material, camera moves, kinetic type, composition and editing rhythm. We used editorial review to write 83 candidate descriptions. We required a visual match of at least 0.75 and a visual usefulness score of at least 0.35 from Gemini for the corresponding window. Sixty-five passed. We reviewed the inspection frames separately. The same deliberately unrelated control question scored at most 0.14. This simple control does not measure recall.
4. Context.dev Scholar and web searches located papers. We used matching passages for the research statements. Jev 1.14.0 required at least 0.75 for passage support and independently at least 0.75 for a usable prompt. We rewrote weak directions and narrowed claims before rechecking them. We kept additional existing tags only when the new description and note matched the tag with a Jev score of at least 0.75. Some new cuts rely on their own title and search terms.
5. Gemini reviewed the films against the expanded descriptions. The count over the 0.65 possible-miss threshold was 15 with the old descriptions, 12 after 58 additions, and seven after the follow-up pass. The question sets differed between the initial scan and the expanded review. These counts guide inspection and do not constitute a controlled estimate of improvement.

The narrower fusion question asked about an object hybrid, a crossing between a physical subject and a screen, or a continuous change of medium. The largest residual score was 0.3851. The stricter question about covering **every** standout technique cleared 0.75 on only one film. Uncertainty is substantial even when neither question triggers a flag. No one should interpret a low miss score as proof of completeness.

## How to repeat a review

Keep the source and its film ID. Use its own start, inspection and end times for every new lesson. Check the clip, the adjacent frames and the exact cue, then compare the claim with the cited section. Use the question text and thresholds in [motion-review.json](motion-review.json) and [research-review.json](research-review.json). Record unsuccessful checks, including provider refusals. Do not infer the software used to create the original or claim that the edit increased conversion. Only source links and measurements belong in this repository.

Run `node hype/index-launches.mjs`, `node hype/build.mjs` and `node hype/check.mjs`. The checks validate stored evidence offline. New judgments require separate authorized model calls.
