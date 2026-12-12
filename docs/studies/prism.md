[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 120

# Prism split

Separate a white beam into a spectrum as it crosses glass.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/prism.webp">
  <img src="../art/loops/prism.webp" width="640" alt="Separate a white beam into a spectrum as it crosses glass.">
</picture>

**Dispersion** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `prism`

[← Eclipse](eclipse.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Light leak →](light-leak.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A thin shaft enters the left face of the prism. |
| 1.548 s | 37 | Colors fan apart as the beam leaves the right face. |
| 2.736 s | 66 | The fan contracts as the angle changes. |

## Try this direction

> Aim a narrow white beam into a triangular prism. Bend it inside the glass and split it into colored rays on exit. Vary the separation while keeping the exit point fixed.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#prism?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show prism and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview prism --seconds 3.6 --level 60 --beat 2 --out prism.html
~~~

</details>

**Related studies** &nbsp; [Kaleidoscope](kaleidoscope.md) · [Light leak](light-leak.md) · [Living mosaic](cell-mosaic.md) · [Neon ignition](neon.md)

**Guided sets** &nbsp; [Shift the color palette](../paths.md#color-play)

[View animation code](../../hype/motion/more.js#L1080) · [Study data](../../skills/motion-studies/studies.json)
