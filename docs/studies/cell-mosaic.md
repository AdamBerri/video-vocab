[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 041

# Living mosaic

Let the boundaries between colored cells follow drifting points.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/cell-mosaic.webp">
  <img src="../art/loops/cell-mosaic.webp" width="640" alt="Let the boundaries between colored cells follow drifting points.">
</picture>

**Drift** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `cell-mosaic`

[← Seed spirals](sunflower.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Magnetic lines →](magnet-lines.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | Each point sits inside its own polygon. |
| 1.728 s | 41 | A pair of points draw closer, shifting the shared edge. |
| 2.916 s | 70 | The neighboring cells stretch to fill the vacated space. |

## Try this direction

> Scatter small points across a field. Give each point the area closest to it and fill that cell with a flat color. Move the points in small circles for one revolution. Recalculate each border halfway between its two neighbors on every frame, keeping the mosaic gapless. Finish on the starting arrangement.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#cell-mosaic?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show cell-mosaic and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview cell-mosaic --seconds 3.6 --level 60 --beat 2 --out cell-mosaic.html
~~~

</details>

**Related studies** &nbsp; [Finish swap](swatch-switch.md) · [Magnetic lines](magnet-lines.md) · [Polarity switch](polarity-switch.md) · [Dune mesh](dune-mesh.md)

**Guided sets** &nbsp; [Shift the color palette](../paths.md#color-play)

[View animation code](../../hype/motion/scenes/generative.js#L159) · [Study data](../../skills/motion-studies/studies.json)
