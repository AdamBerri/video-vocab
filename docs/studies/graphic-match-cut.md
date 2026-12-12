[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 189

# Graphic match

Cut between two different objects while keeping their circular outline fixed.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/graphic-match-cut.webp">
  <img src="../art/loops/graphic-match-cut.webp" width="640" alt="Cut between two different objects while keeping their circular outline fixed.">
</picture>

**Scale** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `graphic-match-cut`

[← Shape mask](clipping-mask.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Push →](push-transition.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.720 s | 17 | The first circle is established. |
| 1.764 s | 42 | Its outline is centered immediately before the cut. |
| 1.908 s | 46 | A different object occupies the same outline. |

## Try this direction

> Match the outer edge and center of a vinyl record to a circular metal dial. Hard cut between them without blending. Preserve the direction of rotation across the cut.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#graphic-match-cut?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show graphic-match-cut and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.764 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview graphic-match-cut --seconds 3.6 --level 60 --beat 2 --out graphic-match-cut.html
~~~

</details>

**Related studies** &nbsp; [Push](push-transition.md) · [Venetian blinds](shutters.md) · [Page curl](page-curl.md) · [Tile flip](tile-flip.md)

[View animation code](../../hype/motion/draw.js#L399) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://www.studiobinder.com/blog/match-cuts-creative-transitions-examples/) · [Anthropic · Instrument montage](https://shipscenes.com/v/anthropic-claude-sonnet-5-faster-cheaper) · [Krea · Subject substitution](https://shipscenes.com/v/krea-video-swap-introducing-developed-new-workflow)
