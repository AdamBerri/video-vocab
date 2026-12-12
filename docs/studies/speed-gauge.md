[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 071

# Gauge sweep

Sweep a needle to a reading and ease it back from a slight overshoot.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/speed-gauge.webp">
  <img src="../art/loops/speed-gauge.webp" width="640" alt="Sweep a needle to a reading and ease it back from a slight overshoot.">
</picture>

**Peak value** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `speed-gauge`

[← Flow map](flow-map.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Heat map →](heatmap.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The needle points left at zero. |
| 1.764 s | 42 | It swings clockwise and passes the target by one tick. |
| 2.556 s | 61 | The needle moves back one tick and the number below it stops counting. |

## Try this direction

> Draw a semicircular dial with major ticks and a thin pivoting needle. Sweep it quickly toward the target and overshoot by one tick. Keep the numerical reading synchronized with the angle as it settles.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#speed-gauge?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show speed-gauge and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.764 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview speed-gauge --seconds 3.6 --level 60 --beat 2 --out speed-gauge.html
~~~

</details>

**Related studies** &nbsp; [Heat map](heatmap.md) · [Stacked growth](stacked-bars.md) · [Count and underline](number-proof.md) · [Rank change](bar-race.md)

[View animation code](../../hype/motion/scenes/data.js#L265) · [Study data](../../skills/motion-studies/studies.json)
