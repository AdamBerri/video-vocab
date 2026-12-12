[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 145

# Squircle

Turn a circle into a square by changing its curvature.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/supershape.webp">
  <img src="../art/loops/supershape.webp" width="640" alt="Turn a circle into a square by changing its curvature.">
</picture>

**Corner tension** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `supershape`

[← Radial bloom](bloom.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Möbius strip →](mobius.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A continuous curve encloses the shape. |
| 1.116 s | 27 | Four sides begin to flatten together. |
| 1.908 s | 46 | Only the corners remain curved. |

## Try this direction

> Start with a centered circle. Extend its diagonal radii gradually while the horizontal and vertical extremes remain fixed. Hold a soft square for a beat and return to the circle.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#supershape?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show supershape and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.116 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview supershape --seconds 3.6 --level 60 --beat 2 --out supershape.html
~~~

</details>

**Related studies** &nbsp; [Möbius strip](mobius.md) · [Contour lines](contour-lines.md) · [Over and under](woven-loop.md) · [Shape relay](shape-relay.md)

[View animation code](../../hype/motion/more.js#L494) · [Study data](../../skills/motion-studies/studies.json)
