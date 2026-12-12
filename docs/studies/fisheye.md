[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 146

# Fisheye

Bend a straight grid outward around the lens center.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/fisheye.webp">
  <img src="../art/loops/fisheye.webp" width="640" alt="Bend a straight grid outward around the lens center.">
</picture>

**Distortion** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `fisheye`

[← Crane reveal](crane-rise.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Camera shake →](camera-shake.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | The lines begin nearly straight. |
| 1.692 s | 41 | Strong barrel distortion bows the outer cells. |
| 3.024 s | 73 | The lines flatten again toward their original positions. |

## Try this direction

> Draw a regular architectural grid and place the lens axis at its center. Increase radial distortion until the nearest cells swell and the outer lines curve. Reverse smoothly.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#fisheye?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show fisheye and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview fisheye --seconds 3.6 --level 60 --beat 2 --out fisheye.html
~~~

</details>

**Related studies** &nbsp; [Camera shake](camera-shake.md) · [Crash zoom](zoom-in.md) · [Camera roll](dutch-angle.md) · [Pull back](pull-back.md)

[View animation code](../../hype/motion/more.js#L856) · [Study data](../../skills/motion-studies/studies.json)
