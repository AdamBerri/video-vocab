[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 077

# Jump sequence

Advance an object through several positions with a series of hard cuts.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/jump-sequence.webp">
  <img src="../art/loops/jump-sequence.webp" width="640" alt="Advance an object through several positions with a series of hard cuts.">
</picture>

**Skipped time** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `jump-sequence`

[← Freeze poster](freeze-poster.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Shape bridge →](shape-bridge.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A box rests near the left edge. |
| 1.620 s | 39 | Three abrupt edits bring it to the middle, where the lid opens. |
| 2.808 s | 67 | It reaches the far side in fewer beats than continuous travel would take. |

## Try this direction

> Keep a camera fixed and stage a small box along a straight tabletop. Cut between increasingly advanced poses without interpolating positions. Leave the changing lid visible to sell the jump in time.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#jump-sequence?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show jump-sequence and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview jump-sequence --seconds 3.6 --level 60 --beat 2 --out jump-sequence.html
~~~

</details>

**Related studies** &nbsp; [Film advance](film-advance.md) · [Shape bridge](shape-bridge.md) · [Slice relay](slice-relay.md) · [Zoom through](zoom-cut.md)

**Guided sets** &nbsp; [Cut on the beat](../paths.md#rhythm)

[View animation code](../../hype/motion/scenes/cuts.js#L221) · [Study data](../../skills/motion-studies/studies.json)
