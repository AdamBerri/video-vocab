[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 116

# Magnetic type

Pull loose particles into the outlines of a word.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/magnetic-type.webp">
  <img src="../art/loops/magnetic-type.webp" width="640" alt="Pull loose particles into the outlines of a word.">
</picture>

**Scatter** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `magnetic-type`

[← Particle vortex](particle-vortex.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Starburst →](starburst.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Small points drift far from their final positions. |
| 1.368 s | 33 | Strokes emerge as the points find their places. |
| 2.304 s | 55 | The dots hold together long enough to read the word. |

## Try this direction

> Scatter a field of white points across a saturated blue background. Assign each a fixed position inside a bold word. Pull them into alignment over half the loop, hold, then release them.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#magnetic-type?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show magnetic-type and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.368 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview magnetic-type --seconds 3.6 --level 60 --beat 2 --out magnetic-type.html
~~~

</details>

**Related studies** &nbsp; [Particle breakup](particle-breakup.md) · [Starburst](starburst.md) · [Point cloud morph](point-cloud.md) · [Flow field](current-field.md)

**Guided sets** &nbsp; [Build a title from particles](../paths.md#particle-title)

[View animation code](../../hype/motion/more.js#L206) · [Study data](../../skills/motion-studies/studies.json)
