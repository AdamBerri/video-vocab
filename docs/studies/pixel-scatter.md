[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 006

# Pixel scatter

Break an image into square tiles and peel them away in a wave.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/pixel-scatter.webp">
  <img src="../art/loops/pixel-scatter.webp" width="640" alt="Break an image into square tiles and peel them away in a wave.">
</picture>

**Dispersion** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `pixel-scatter`

[← Light sweep](light-sweep.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Polarity switch →](polarity-switch.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | One edge starts to break apart. |
| 1.620 s | 39 | The wave separates intact tiles from flying fragments. |
| 3.060 s | 73 | The loose pieces begin to lock into place again. |

## Try this direction

> Divide a geometric poster into square cells. Release the cells in a wave from left to right. Give each tile a different travel distance, then rebuild the same grid.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#pixel-scatter?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show pixel-scatter and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview pixel-scatter --seconds 3.6 --level 60 --beat 2 --out pixel-scatter.html
~~~

</details>

**Related studies** &nbsp; [Polarity switch](polarity-switch.md) · [Signal tear](signal-tear.md) · [Water ripple](ripple.md) · [Halftone](halftone.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights)

[View animation code](../../hype/motion/draw.js#L339) · [Study data](../../skills/motion-studies/studies.json) · [Cursor · Data disassembly](https://shipscenes.com/v/cursor-charts-diagrams-in-chat)
