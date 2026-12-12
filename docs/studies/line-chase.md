[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 024

# Chart tracer

Carry a live value along the leading edge of a line graph.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/line-chase.webp">
  <img src="../art/loops/line-chase.webp" width="640" alt="Carry a live value along the leading edge of a line graph.">
</picture>

**Variation** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `line-chase`

[← Rank change](bar-race.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Donut build →](donut-build.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A point starts drawing from the left axis. |
| 1.584 s | 38 | The value follows the point through the middle of the graph. |
| 2.880 s | 69 | The curve reaches its final high and the value stops. |

## Try this direction

> Draw a rising line across a fixed chart with a bright dot at its tip. Attach a compact value label above the moving dot. Slow down at the last peak and hold the result.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#line-chase?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show line-chase and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview line-chase --seconds 3.6 --level 60 --beat 2 --out line-chase.html
~~~

</details>

**Related studies** &nbsp; [Rank change](bar-race.md) · [Donut build](donut-build.md) · [Route trace](route-trace.md) · [Count and underline](number-proof.md)

**Guided sets** &nbsp; [Tell a story with numbers](../paths.md#chart-proof)

[View animation code](../../hype/motion/scenes/data.js#L93) · [Study data](../../skills/motion-studies/studies.json)
