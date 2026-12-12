[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 086

# Shape bridge

Carry the same silhouette through several changes of material.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/shape-bridge.webp">
  <img src="../art/loops/shape-bridge.webp" width="640" alt="Carry the same silhouette through several changes of material.">
</picture>

**Bridge size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `shape-bridge`

[← Jump sequence](jump-sequence.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Zoom through →](zoom-cut.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A bright disk sits on a plain field. |
| 1.548 s | 37 | A new texture replaces the disk without moving its edge. |
| 2.772 s | 67 | The same circle becomes a sun in a wide shot. |

## Try this direction

> Place a circle at a fixed screen coordinate. Cut from a flat disk to a metallic dial to a setting sun. Preserve the outer edge at both cuts, then widen the final view.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#shape-bridge?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show shape-bridge and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview shape-bridge --seconds 3.6 --level 60 --beat 2 --out shape-bridge.html
~~~

</details>

**Related studies** &nbsp; [Zoom through](zoom-cut.md) · [Split takeover](split-compare.md) · [Match on action](match-action.md) · [Film burn](film-burn.md)

[View animation code](../../hype/motion/scenes/cuts.js#L240) · [Study data](../../skills/motion-studies/studies.json)
