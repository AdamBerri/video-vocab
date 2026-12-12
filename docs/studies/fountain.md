[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 158

# Particle fountain

Launch a continuous spray that bends back down under gravity.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/fountain.webp">
  <img src="../art/loops/fountain.webp" width="640" alt="Launch a continuous spray that bends back down under gravity.">
</picture>

**Fan angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `fountain`

[← Constellation](constellation.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Star tunnel →](warp-speed.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A narrow jet rises from the source. |
| 1.476 s | 35 | The spray spreads sideways near the top. |
| 2.736 s | 66 | Older drops fall as fresh ones rise through them. |

## Try this direction

> Emit colored droplets from a single point near the floor. Vary the angle of each launch and let gravity curve each trajectory back down. Fade each drop just before landing.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#fountain?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show fountain and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.476 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview fountain --seconds 3.6 --level 60 --beat 2 --out fountain.html
~~~

</details>

**Related studies** &nbsp; [Star tunnel](warp-speed.md) · [Point cloud morph](point-cloud.md) · [Radial spectrum](spectrum.md) · [Particle vortex](particle-vortex.md)

[View animation code](../../hype/motion/more.js#L340) · [Study data](../../skills/motion-studies/studies.json)
