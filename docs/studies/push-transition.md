[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 194

# Push

Let an incoming frame push the previous one off the canvas.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/push-transition.webp">
  <img src="../art/loops/push-transition.webp" width="640" alt="Let an incoming frame push the previous one off the canvas.">
</picture>

**Acceleration** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `push-transition`

[← Graphic match](graphic-match-cut.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Venetian blinds →](shutters.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.720 s | 17 | The old composition fills the frame. |
| 1.800 s | 43 | Both frames share a moving edge. |
| 2.880 s | 69 | The new composition fills the frame. |

## Try this direction

> Push a complete poster in from the right. Move the first poster out by exactly the same distance. Let both compositions share one vertical seam and settle together.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#push-transition?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show push-transition and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview push-transition --seconds 3.6 --level 60 --beat 2 --out push-transition.html
~~~

</details>

**Related studies** &nbsp; [Venetian blinds](shutters.md) · [Page curl](page-curl.md) · [Tile flip](tile-flip.md) · [Ink spread](ink-spill.md)

[View animation code](../../hype/motion/draw.js#L273) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://morphic.com/ai-glossary/wipe) · [Cognition · Presenter displacement](https://shipscenes.com/v/cognition-introducing-devin-apps)
