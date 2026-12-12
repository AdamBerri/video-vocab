[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 133

# Halftone

Recreate newspaper shading with a grid of dots that expand in brighter areas.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/halftone.webp">
  <img src="../art/loops/halftone.webp" width="640" alt="Recreate newspaper shading with a grid of dots that expand in brighter areas.">
</picture>

**Dot size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `halftone`

[← Water ripple](ripple.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Channel split →](channel-split.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Small dots mark the dim side of the form. |
| 1.548 s | 37 | A bright patch swells into larger dots. |
| 2.808 s | 67 | The pattern of highlights shifts while the grid stays fixed. |

## Try this direction

> Place a circular grid of black dots on warm paper. Keep every dot anchored. Move a light from right to left over the sphere in two seconds, widening the dots on the illuminated side and shrinking those on the other side.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#halftone?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show halftone and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview halftone --seconds 3.6 --level 60 --beat 2 --out halftone.html
~~~

</details>

**Related studies** &nbsp; [Ink stamp](stamp-mark.md) · [Channel split](channel-split.md) · [Ink plume](ink-plume.md) · [Time slice](time-slice.md)

**Guided sets** &nbsp; [Give a graphic a print texture](../paths.md#analog-print)

[View animation code](../../hype/motion/more.js#L1382) · [Study data](../../skills/motion-studies/studies.json)
