[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 197

# Perspective tilt

Tilt the striped poster so its right edge comes closer and its left edge moves away.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/perspective-warp.webp">
  <img src="../art/loops/perspective-warp.webp" width="640" alt="Tilt the striped poster so its right edge comes closer and its left edge moves away.">
</picture>

**Perspective** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `perspective-warp`

[← Path following](motion-path.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Gimbal rings →](gimbal.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Both sides of the orange poster start at nearly the same height. |
| 1.728 s | 41 | The stripes on the right look tall and wide. Those on the left look shorter and closer together. |
| 2.880 s | 69 | The poster turns back toward you and the spacing between stripes evens out. |

## Try this direction

> Rotate a rectangular print about a vertical axis through its center. Project its corners in perspective, making the near edge larger than the far edge. Keep the artwork attached to the plane.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#perspective-warp?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show perspective-warp and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview perspective-warp --seconds 3.6 --level 60 --beat 2 --out perspective-warp.html
~~~

</details>

**Related studies** &nbsp; [Parallax](parallax.md) · [Gimbal rings](gimbal.md) · [Rack focus](rack-focus.md) · [Pendulum transfer](cradle.md)

**Guided sets** &nbsp; [Give a still image depth](../paths.md#cinematic-depth)

[View animation code](../../hype/motion/draw.js#L531) · [Study data](../../skills/motion-studies/studies.json) · [Exa · Vanishing point transition](https://shipscenes.com/v/exa-websets-v2-introducing-build-massive-datasets)
