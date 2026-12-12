[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 170

# Radial spectrum

Build a pulse out of beads that rise in concentric rows.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/spectrum.webp">
  <img src="../art/loops/spectrum.webp" width="640" alt="Build a pulse out of beads that rise in concentric rows.">
</picture>

**Amplitude** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `spectrum`

[← Point cloud morph](point-cloud.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Particle vortex →](particle-vortex.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | Short stacks of dots outline a ring. |
| 1.548 s | 37 | A wave of taller stacks runs around the rim. |
| 2.808 s | 67 | The tall stacks subside as a new band rises. |

## Try this direction

> Place 73 radial stacks of pink dots around a dark circular opening. Extend a cluster of stacks by ten dots over half a second. Pass that peak clockwise to neighboring stacks, returning the first stacks to two dots.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#spectrum?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show spectrum and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview spectrum --seconds 3.6 --level 60 --beat 2 --out spectrum.html
~~~

</details>

**Related studies** &nbsp; [Particle vortex](particle-vortex.md) · [Harmonic orb](harmonic-orb.md) · [Magnetic type](magnetic-type.md) · [Pendulum plot](pendulum-plot.md)

**Guided sets** &nbsp; [Build a title from particles](../paths.md#particle-title) · [Visualize a voice assistant](../paths.md#ai-visual)

[View animation code](../../hype/motion/more.js#L393) · [Study data](../../skills/motion-studies/studies.json)
