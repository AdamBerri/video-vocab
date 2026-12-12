[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 099

# Count and underline

Make one number climb and underline it only after it stops.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/number-proof.webp">
  <img src="../art/loops/number-proof.webp" width="640" alt="Make one number climb and underline it only after it stops.">
</picture>

**Gain** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `number-proof`

[← Stacked growth](stacked-bars.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Rank change →](bar-race.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The initial value is visible above a quiet baseline. |
| 1.692 s | 41 | Digits advance quickly without changing the alignment. |
| 2.916 s | 70 | A short stroke lands beneath the final number. |

## Try this direction

> Place one large tabular percentage in the center. Accelerate the count, ease into the final value, then draw a contrasting underline from left to right. Keep the percent sign stationary.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#number-proof?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show number-proof and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview number-proof --seconds 3.6 --level 60 --beat 2 --out number-proof.html
~~~

</details>

**Related studies** &nbsp; [Chart tracer](line-chase.md) · [Rank change](bar-race.md) · [Donut build](donut-build.md) · [Route trace](route-trace.md)

**Guided sets** &nbsp; [Tell a story with numbers](../paths.md#chart-proof)

[View animation code](../../hype/motion/scenes/data.js#L344) · [Study data](../../skills/motion-studies/studies.json)
