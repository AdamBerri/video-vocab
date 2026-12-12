[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 017

# Kaleidoscope

Fold a moving pattern into a wheel of mirrored wedges.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/kaleidoscope.webp">
  <img src="../art/loops/kaleidoscope.webp" width="640" alt="Fold a moving pattern into a wheel of mirrored wedges.">
</picture>

**Mirrors** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `kaleidoscope`

[← Iris pull](iris-pull.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Moiré drift →](moire.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A small motif repeats around a dark center. |
| 1.404 s | 34 | Each wedge rotates in the opposite direction to its neighbor. |
| 2.772 s | 67 | A new rosette appears where the reflected edges meet. |

## Try this direction

> Divide a circular field into an even number of mirrored wedges. Slide a small set of shapes beneath one wedge, mirror them across the seams and complete a full orbit without visible jumps.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#kaleidoscope?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show kaleidoscope and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.404 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview kaleidoscope --seconds 3.6 --level 60 --beat 2 --out kaleidoscope.html
~~~

</details>

**Related studies** &nbsp; [Living mosaic](cell-mosaic.md) · [Moiré drift](moire.md) · [Finish swap](swatch-switch.md) · [Bokeh pull](bokeh.md)

**Guided sets** &nbsp; [Shift the color palette](../paths.md#color-play)

[View animation code](../../hype/motion/scenes/optics.js#L36) · [Study data](../../skills/motion-studies/studies.json)
