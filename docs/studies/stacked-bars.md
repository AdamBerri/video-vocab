[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 089

# Stacked growth

Build each column from a base value and a second contribution.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/stacked-bars.webp">
  <img src="../art/loops/stacked-bars.webp" width="640" alt="Build each column from a base value and a second contribution.">
</picture>

**Second series** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `stacked-bars`

[← Heat map](heatmap.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Count and underline →](number-proof.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | The first set of bars grows from the baseline. |
| 1.656 s | 40 | A second color begins to extend each bar. |
| 2.736 s | 66 | The two series settle into a single skyline. |

## Try this direction

> Raise a first series of bars in order from left to right. Build a contrasting segment from the exact top of each bar. Hold all columns at their combined heights against a fixed baseline.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#stacked-bars?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show stacked-bars and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview stacked-bars --seconds 3.6 --level 60 --beat 2 --out stacked-bars.html
~~~

</details>

**Related studies** &nbsp; [Count and underline](number-proof.md) · [Rank change](bar-race.md) · [Chart tracer](line-chase.md) · [Donut build](donut-build.md)

[View animation code](../../hype/motion/scenes/data.js#L320) · [Study data](../../skills/motion-studies/studies.json)
