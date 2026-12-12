[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Data](../catalog.md#data) &nbsp; / &nbsp; 014

# Rank change

Let bars trade places when one value overtakes another.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/bar-race.webp">
  <img src="../art/loops/bar-race.webp" width="640" alt="Let bars trade places when one value overtakes another.">
</picture>

**Lead margin** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `bar-race`

[← Count and underline](number-proof.md) &nbsp; · &nbsp; [All data studies](../catalog.md#data) &nbsp; · &nbsp; [Chart tracer →](line-chase.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The blue bar trails the orange leader. |
| 1.656 s | 40 | The bars cross vertically as their values meet. |
| 2.772 s | 67 | Blue takes the top row and both labels stay attached. |

## Try this direction

> Animate three labeled horizontal bars from a shared zero. Increase the lower value until it passes the leader. Exchange their row positions smoothly at the crossing and keep both numbers pinned to the bar ends.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#bar-race?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show bar-race and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview bar-race --seconds 3.6 --level 60 --beat 2 --out bar-race.html
~~~

</details>

**Related studies** &nbsp; [Donut build](donut-build.md) · [Chart tracer](line-chase.md) · [Count and underline](number-proof.md) · [Route trace](route-trace.md)

**Guided sets** &nbsp; [Tell a story with numbers](../paths.md#chart-proof)

[View animation code](../../hype/motion/scenes/data.js#L63) · [Study data](../../skills/motion-studies/studies.json)
