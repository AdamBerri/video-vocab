[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 009

# Particle breakup

Disassemble a solid shape into hundreds of moving points.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/particle-breakup.webp">
  <img src="../art/loops/particle-breakup.webp" width="640" alt="Disassemble a solid shape into hundreds of moving points.">
</picture>

**Spread** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `particle-breakup`

[← Motion trails](motion-trail.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Light sweep →](light-sweep.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | An intact mark establishes the silhouette. |
| 1.656 s | 40 | Points separate and reveal the gaps inside the mark. |
| 2.952 s | 71 | Each point heads back to its original position. |

## Try this direction

> Construct a solid disc from a dense field of colored dots. Scatter them along curved paths, keeping the center visible until late in the burst. Retrace those paths to rebuild the mark.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#particle-breakup?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show particle-breakup and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview particle-breakup --seconds 3.6 --level 60 --beat 2 --out particle-breakup.html
~~~

</details>

**Related studies** &nbsp; [Point cloud morph](point-cloud.md) · [Light sweep](light-sweep.md) · [Radial spectrum](spectrum.md) · [Pixel scatter](pixel-scatter.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Build a title from particles](../paths.md#particle-title)

[View animation code](../../hype/motion/draw.js#L338) · [Study data](../../skills/motion-studies/studies.json) · [Cursor · Data disassembly](https://shipscenes.com/v/cursor-charts-diagrams-in-chat)
