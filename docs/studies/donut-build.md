[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 033

# Donut build

Fill a ring chart in three colored arcs as the center counts to 100%.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/donut-build.webp">
  <img src="../art/loops/donut-build.webp" width="640" alt="Fill a ring chart in three colored arcs as the center counts to 100%.">
</picture>

**Ring width** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `donut-build`

[← Chart tracer](line-chase.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Route trace →](route-trace.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The first arc starts at twelve o’clock. |
| 1.548 s | 37 | A second color picks up at the end of the first arc. |
| 2.844 s | 68 | The final segment closes the ring around the total. |

## Try this direction

> Start from the top of a circular chart. Sweep three differently colored arcs clockwise in succession. Count the covered percentage in the middle and stop exactly when the ring closes.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#donut-build?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show donut-build and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview donut-build --seconds 3.6 --level 60 --beat 2 --out donut-build.html
~~~

</details>

**Related studies** &nbsp; [Count and underline](number-proof.md) · [Route trace](route-trace.md) · [Chart tracer](line-chase.md) · [Find the trend](scatter-fit.md)

**Guided sets** &nbsp; [Tell a story with numbers](../paths.md#chart-proof)

[View animation code](../../hype/motion/scenes/data.js#L128) · [Study data](../../skills/motion-studies/studies.json)
