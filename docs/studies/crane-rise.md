[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 138

# Crane reveal

Lift the camera over a foreground edge to uncover a skyline.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/crane-rise.webp">
  <img src="../art/loops/crane-rise.webp" width="640" alt="Lift the camera over a foreground edge to uncover a skyline.">
</picture>

**Elevation** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `crane-rise`

[← Fly through](fly-through.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Fisheye →](fisheye.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A nearby rooftop obscures most of the city. |
| 1.476 s | 35 | The camera rises past the edge and reveals distant towers. |
| 2.448 s | 59 | The foreground drops low enough to see the full skyline. |

## Try this direction

> Start behind a high parapet. Raise the camera vertically, moving the near wall downward faster than the distant buildings. Hold high over the roof before descending.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#crane-rise?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show crane-rise and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.476 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview crane-rise --seconds 3.6 --level 60 --beat 2 --out crane-rise.html
~~~

</details>

**Related studies** &nbsp; [Dolly zoom](dolly-zoom.md) · [Fisheye](fisheye.md) · [Perspective tilt](perspective-warp.md) · [Camera shake](camera-shake.md)

**Guided sets** &nbsp; [Give a still image depth](../paths.md#cinematic-depth)

[View animation code](../../hype/motion/more.js#L839) · [Study data](../../skills/motion-studies/studies.json)
