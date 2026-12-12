[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 042

# Route trace

Link two map locations with a line that follows a moving dot.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/route-trace.webp">
  <img src="../art/loops/route-trace.webp" width="640" alt="Link two map locations with a line that follows a moving dot.">
</picture>

**Bend** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `route-trace`

[← Donut build](donut-build.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Find the trend →](scatter-fit.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The starting pin sends out a small pulse. |
| 1.620 s | 39 | A dot draws a curved route across the map. |
| 2.808 s | 67 | The destination lights up when the dot arrives. |

## Try this direction

> Hold an abstract map stationary. Send a bright dot from a first pin along a curved route. Keep the traveled segment visible and pulse the second pin on arrival.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#route-trace?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show route-trace and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview route-trace --seconds 3.6 --level 60 --beat 2 --out route-trace.html
~~~

</details>

**Related studies** &nbsp; [Code to output](code-to-execution.md) · [Find the trend](scatter-fit.md) · [Wave to words](speech-to-transcript.md) · [Flow map](flow-map.md)

**Guided sets** &nbsp; [Explain a workflow](../paths.md#explain-process)

[View animation code](../../hype/motion/scenes/data.js#L147) · [Study data](../../skills/motion-studies/studies.json)
