[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 136

# Radial bloom

Unfurl a rosette by rotating petals out from a common center.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/bloom.webp">
  <img src="../art/loops/bloom.webp" width="640" alt="Unfurl a rosette by rotating petals out from a common center.">
</picture>

**Petal count** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `bloom`

[← Liquid union](metaballs.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Squircle →](supershape.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.252 s | 6 | The petals overlap in a compact bud. |
| 1.260 s | 30 | Their tips sweep outward in a spiral. |
| 2.016 s | 48 | A second ring appears inside the open flower. |

## Try this direction

> Pin the roots of translucent petals to one point. Rotate and extend each petal while opening a second smaller ring in the opposite direction. Close the flower in reverse order.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#bloom?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show bloom and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.260 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview bloom --seconds 3.6 --level 60 --beat 2 --out bloom.html
~~~

</details>

**Related studies** &nbsp; [Squircle](supershape.md) · [Möbius strip](mobius.md) · [Contour lines](contour-lines.md) · [Over and under](woven-loop.md)

[View animation code](../../hype/motion/more.js#L465) · [Study data](../../skills/motion-studies/studies.json)
