[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 102

# Iris pull

Rotate overlapping blades around a changing aperture.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/iris-pull.webp">
  <img src="../art/loops/iris-pull.webp" width="640" alt="Rotate overlapping blades around a changing aperture.">
</picture>

**Opening size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `iris-pull`

[← Glass caustic](light-caustic.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Kaleidoscope →](kaleidoscope.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A small opening shows a sliver of the image. |
| 1.548 s | 37 | The blades swing apart around the center. |
| 2.772 s | 67 | The blades fold back over one another until the image is nearly hidden. |

## Try this direction

> Arrange nine dark metal blades around an opening. Rotate them outward together so the central polygon expands over the image. Reverse the motion and interleave the edges as it closes.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#iris-pull?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show iris-pull and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview iris-pull --seconds 3.6 --level 60 --beat 2 --out iris-pull.html
~~~

</details>

**Related studies** &nbsp; [Fly through](fly-through.md) · [Kaleidoscope](kaleidoscope.md) · [Infinite rooms](recursive-door.md) · [Moiré drift](moire.md)

**Guided sets** &nbsp; [Travel through an opening](../paths.md#expand-space)

[View animation code](../../hype/motion/scenes/optics.js#L350) · [Study data](../../skills/motion-studies/studies.json)
