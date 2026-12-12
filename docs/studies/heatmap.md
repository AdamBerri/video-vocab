[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 081

# Heat map

Follow a moving concentration of color through a matrix.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/heatmap.webp">
  <img src="../art/loops/heatmap.webp" width="640" alt="Follow a moving concentration of color through a matrix.">
</picture>

**Hotspot size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `heatmap`

[← Gauge sweep](speed-gauge.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Stacked growth →](stacked-bars.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A warm patch appears among the cooler squares. |
| 1.584 s | 38 | A diagonal group of cells gets brighter together. |
| 2.736 s | 66 | The strongest color reaches the far side and the first area cools. |

## Try this direction

> Start a grid of square cells in dark violet. Send a soft hotspot from the lower left to the upper right, raising connected cells through orange to yellow. Keep every cell fixed in place.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#heatmap?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show heatmap and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview heatmap --seconds 3.6 --level 60 --beat 2 --out heatmap.html
~~~

</details>

**Related studies** &nbsp; [Stacked growth](stacked-bars.md) · [Count and underline](number-proof.md) · [Rank change](bar-race.md) · [Chart tracer](line-chase.md)

[View animation code](../../hype/motion/scenes/data.js#L304) · [Study data](../../skills/motion-studies/studies.json)
