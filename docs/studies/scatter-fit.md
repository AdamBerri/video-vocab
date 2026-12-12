[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 051

# Find the trend

Resolve a loose cloud of points into a clear upward trend.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/scatter-fit.webp">
  <img src="../art/loops/scatter-fit.webp" width="640" alt="Resolve a loose cloud of points into a clear upward trend.">
</picture>

**Dispersion** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `scatter-fit`

[← Route trace](route-trace.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Flow map →](flow-map.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | The points look unrelated across the grid. |
| 1.908 s | 46 | A diagonal guide appears through the cloud. |
| 2.772 s | 67 | The points converge near the line but keep their own offsets. |

## Try this direction

> Reveal an unlabeled field of points on a stable grid. Draw a diagonal fit line across it and pull points toward the line at different speeds. Leave a small amount of scatter so the trend stays visible.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#scatter-fit?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show scatter-fit and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.908 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview scatter-fit --seconds 3.6 --level 60 --beat 2 --out scatter-fit.html
~~~

</details>

**Related studies** &nbsp; [Flow map](flow-map.md) · [Gauge sweep](speed-gauge.md) · [Heat map](heatmap.md) · [Stacked growth](stacked-bars.md)

[View animation code](../../hype/motion/scenes/data.js#L206) · [Study data](../../skills/motion-studies/studies.json)
