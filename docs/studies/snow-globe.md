[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 144

# Depth drift

Layer slow distant snow behind larger flakes close to the lens.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/snow-globe.webp">
  <img src="../art/loops/snow-globe.webp" width="640" alt="Layer slow distant snow behind larger flakes close to the lens.">
</picture>

**Depth** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `snow-globe`

[← Flow field](current-field.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Constellation →](constellation.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | Small snowflakes hang behind the trees. |
| 1.620 s | 39 | Larger flakes cross the nearest ridge. |
| 2.988 s | 72 | Near and far flakes drift past each other at different speeds. |

## Try this direction

> Frame a winter landscape in three layers. Let faint distant snow fall behind the trees and larger bright flakes pass in front. Increase sideways travel with proximity to the lens.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#snow-globe?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show snow-globe and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview snow-globe --seconds 3.6 --level 60 --beat 2 --out snow-globe.html
~~~

</details>

**Related studies** &nbsp; [Constellation](constellation.md) · [Particle fountain](fountain.md) · [Star tunnel](warp-speed.md) · [Point cloud morph](point-cloud.md)

[View animation code](../../hype/motion/more.js#L282) · [Study data](../../skills/motion-studies/studies.json)
