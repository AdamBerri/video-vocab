[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 162

# Star tunnel

Stretch stars into speed lines as they race past the camera.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/warp-speed.webp">
  <img src="../art/loops/warp-speed.webp" width="640" alt="Stretch stars into speed lines as they race past the camera.">
</picture>

**Streak length** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `warp-speed`

[← Particle fountain](fountain.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Point cloud morph →](point-cloud.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Distant stars begin as short pinpoints. |
| 1.728 s | 41 | The nearest stars stretch outward into long lines. |
| 2.916 s | 70 | The streaks contract as the rush slows. |

## Try this direction

> Move a camera forward through a deep field of stars. Lengthen the nearest streaks during the middle beat. Keep the vanishing point still and ease back to a drift.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#warp-speed?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show warp-speed and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview warp-speed --seconds 3.6 --level 60 --beat 2 --out warp-speed.html
~~~

</details>

**Related studies** &nbsp; [Point cloud morph](point-cloud.md) · [Radial spectrum](spectrum.md) · [Particle vortex](particle-vortex.md) · [Magnetic type](magnetic-type.md)

[View animation code](../../hype/motion/more.js#L355) · [Study data](../../skills/motion-studies/studies.json)
