[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 166

# Point cloud morph

Fold a flat field of dots into a turning globe.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/point-cloud.webp">
  <img src="../art/loops/point-cloud.webp" width="640" alt="Fold a flat field of dots into a turning globe.">
</picture>

**Inflation** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `point-cloud`

[← Star tunnel](warp-speed.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Radial spectrum →](spectrum.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.252 s | 6 | The dots sit in even rows on a flat sheet. |
| 1.152 s | 28 | The outer rows curve toward one another. |
| 1.944 s | 47 | The sheet wraps into a dotted sphere with a distinct far side. |

## Try this direction

> Map a regular grid of points onto a sphere using latitude and longitude. Interpolate each point in three dimensions, rotate the result and dim the far hemisphere. Unwrap to the original grid.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#point-cloud?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show point-cloud and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.152 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview point-cloud --seconds 3.6 --level 60 --beat 2 --out point-cloud.html
~~~

</details>

**Related studies** &nbsp; [Radial spectrum](spectrum.md) · [Particle vortex](particle-vortex.md) · [Magnetic type](magnetic-type.md) · [Particle breakup](particle-breakup.md)

**Guided sets** &nbsp; [Build a title from particles](../paths.md#particle-title)

[View animation code](../../hype/motion/more.js#L374) · [Study data](../../skills/motion-studies/studies.json)
