[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 061

# Flow map

Show a stream dividing into branches of different widths.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/flow-map.webp">
  <img src="../art/loops/flow-map.webp" width="640" alt="Show a stream dividing into branches of different widths.">
</picture>

**Branch split** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `flow-map`

[← Find the trend](scatter-fit.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Gauge sweep →](speed-gauge.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.612 s | 15 | The first band grows out of one source. |
| 1.656 s | 40 | Three separate channels bend toward their destinations. |
| 2.808 s | 67 | The flow reaches three terminals at once. |

## Try this direction

> Split a thick incoming band into three curved channels. Give larger shares wider bands. Move fine highlights along each branch from the common source to the destination labels.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#flow-map?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show flow-map and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview flow-map --seconds 3.6 --level 60 --beat 2 --out flow-map.html
~~~

</details>

**Related studies** &nbsp; [Route trace](route-trace.md) · [Gauge sweep](speed-gauge.md) · [Code to output](code-to-execution.md) · [Heat map](heatmap.md)

**Guided sets** &nbsp; [Explain a workflow](../paths.md#explain-process)

[View animation code](../../hype/motion/scenes/data.js#L231) · [Study data](../../skills/motion-studies/studies.json)
