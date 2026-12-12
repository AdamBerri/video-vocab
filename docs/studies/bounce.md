[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 193

# Bounce

Show weight through acceleration, contact and smaller rebounds.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/bounce.webp">
  <img src="../art/loops/bounce.webp" width="640" alt="Show weight through acceleration, contact and smaller rebounds.">
</picture>

**Rebound** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `bounce`

[← Speed ramp](speed-ramp.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Wave field →](grouped-motion.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The ball accelerates under gravity. |
| 1.224 s | 29 | The first contact briefly compresses its shape. |
| 2.448 s | 59 | The next bounces have less height and shorter flight times. |

## Try this direction

> Drop a rubber ball onto a hard surface. Accelerate it into the floor, squash it for a moment at contact, then conserve less velocity on each rebound. Keep the bottom edge above the floor.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#bounce?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show bounce and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.224 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview bounce --seconds 3.6 --level 60 --beat 2 --out bounce.html
~~~

</details>

**Related studies** &nbsp; [Elastic easing](elastic.md) · [Wave field](grouped-motion.md) · [Follow through](follow-through.md) · [Anticipation](anticipation.md)

**Guided sets** &nbsp; [Give a landing weight](../paths.md#soft-landing)

[View animation code](../../hype/motion/draw.js#L492) · [Study data](../../skills/motion-studies/studies.json)
