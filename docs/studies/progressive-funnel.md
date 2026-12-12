[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 164

# Shortlist

Lift one choice out of a grid while its neighbors recede.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/progressive-funnel.webp">
  <img src="../art/loops/progressive-funnel.webp" width="640" alt="Lift one choice out of a grid while its neighbors recede.">
</picture>

**Focus scale** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `progressive-funnel`

[← Wave to words](speech-to-transcript.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Color ripple →](radial-color-wipe.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | All nine options share the same weight. |
| 1.440 s | 35 | The center option rises as the others shrink. |
| 2.592 s | 62 | The selected card occupies the stage alone. |

## Try this direction

> Start with an evenly spaced grid. Keep the center card anchored. Fade the surrounding cards toward the edges as the selection grows into a single large preview.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#progressive-funnel?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show progressive-funnel and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.440 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview progressive-funnel --seconds 3.6 --level 60 --beat 2 --out progressive-funnel.html
~~~

</details>

**Related studies** &nbsp; [Button to check](button-morph.md) · [Color ripple](radial-color-wipe.md) · [Thumbnail to detail](shared-element.md) · [Cursor lens](cursor-magnifier.md)

**Guided sets** &nbsp; [Guide a user gently](../paths.md#quiet-ui)

[View animation code](../../hype/motion/more.js#L1531) · [Study data](../../skills/motion-studies/studies.json) · [Motion · Animated hierarchy](https://shipscenes.com/v/motion-agent-permissions-ai-video-editing) · [Inspo · Contact sheet shortlist](https://shipscenes.com/v/inspo-design-inspiration-mcp-coding-agents)
