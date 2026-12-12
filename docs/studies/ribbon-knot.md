[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 107

# Ribbon knot

Rotate a knotted copper tube to see which loop passes in front at each crossing.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/ribbon-knot.webp">
  <img src="../art/loops/ribbon-knot.webp" width="640" alt="Rotate a knotted copper tube to see which loop passes in front at each crossing.">
</picture>

**Thickness** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `ribbon-knot`

[← Pinwheel](pinwheel.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Accordion fold →](accordion.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Three openings are visible between the loops of the tube. |
| 1.332 s | 32 | As the knot turns, one loop blocks the view through another. |
| 2.664 s | 64 | The back of the knot rotates into view. Follow the bright edge around the bend. |

## Try this direction

> Center a polished copper tube tied into a three-loop knot against dark purple. Rotate the whole knot once about its vertical axis in four seconds. Keep a soft light fixed above the left side so the highlights travel across the bends.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#ribbon-knot?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show ribbon-knot and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.332 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview ribbon-knot --seconds 3.6 --level 60 --beat 2 --out ribbon-knot.html
~~~

</details>

**Related studies** &nbsp; [Möbius strip](mobius.md) · [Accordion fold](accordion.md) · [Gimbal rings](gimbal.md) · [Liquid union](metaballs.md)

**Guided sets** &nbsp; [Create a seamless loop](../paths.md#seamless-loop)

[View animation code](../../hype/motion/more.js#L405) · [Study data](../../skills/motion-studies/studies.json)
