[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 088

# Infinite rooms

Travel through repeating frames that rotate into the next room.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/recursive-door.webp">
  <img src="../art/loops/recursive-door.webp" width="640" alt="Travel through repeating frames that rotate into the next room.">
</picture>

**Turn** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `recursive-door`

[← Pendulum plot](pendulum-plot.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Ribbon current →](woven-noise.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A small doorway repeats inside a larger frame. |
| 1.440 s | 35 | The nearest border expands past the camera. |
| 2.844 s | 68 | The next doorway grows to replace it in the same position. |

## Try this direction

> Nest a sequence of identical rectangular frames. Enlarge them together at a steady logarithmic rate and turn each by a small angle. Align the next edge with the opening edge to hide the loop.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#recursive-door?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show recursive-door and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.440 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview recursive-door --seconds 3.6 --level 60 --beat 2 --out recursive-door.html
~~~

</details>

**Related studies** &nbsp; [Zoom through](zoom-cut.md) · [Ribbon current](woven-noise.md) · [Opening bars](logo-shutter.md) · [Harmonic orb](harmonic-orb.md)

**Guided sets** &nbsp; [Travel through an opening](../paths.md#expand-space)

[View animation code](../../hype/motion/scenes/generative.js#L363) · [Study data](../../skills/motion-studies/studies.json)
