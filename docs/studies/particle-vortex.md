[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 106

# Particle vortex

Draw glowing dust into a spinning funnel with a hollow center.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/particle-vortex.webp">
  <img src="../art/loops/particle-vortex.webp" width="640" alt="Draw glowing dust into a spinning funnel with a hollow center.">
</picture>

**Twist** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `particle-vortex`

[← Radial spectrum](spectrum.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Magnetic type →](magnetic-type.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Follow the long arms around the open center. |
| 1.548 s | 37 | The arms wind more tightly as they turn inward. |
| 2.880 s | 69 | The spiral loosens and the center opens up. |

## Try this direction

> Build six streams of luminous particles on a dark field. Increase their angular speed near the center, then ease them back out. Keep the central hole dark so the spiral reads clearly.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#particle-vortex?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show particle-vortex and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview particle-vortex --seconds 3.6 --level 60 --beat 2 --out particle-vortex.html
~~~

</details>

**Related studies** &nbsp; [Magnetic type](magnetic-type.md) · [Particle breakup](particle-breakup.md) · [Starburst](starburst.md) · [Point cloud morph](point-cloud.md)

**Guided sets** &nbsp; [Build a title from particles](../paths.md#particle-title)

[View animation code](../../hype/motion/more.js#L159) · [Study data](../../skills/motion-studies/studies.json)
