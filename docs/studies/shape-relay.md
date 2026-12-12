[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 167

# Shape relay

Carry one outline through a triangle, a square and a hexagon.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/shape-relay.webp">
  <img src="../art/loops/shape-relay.webp" width="640" alt="Carry one outline through a triangle, a square and a hexagon.">
</picture>

**Roundness** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `shape-relay`

[← Over and under](woven-loop.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Pinwheel →](pinwheel.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Three broad corners define the opening silhouette. |
| 1.584 s | 38 | Four corners occupy the same center. |
| 2.664 s | 64 | The contour settles into six sides. |

## Try this direction

> Resample a triangle, square and hexagon into equal point counts. Morph between matching points without moving the center. Round the corners briefly on each handoff.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#shape-relay?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show shape-relay and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview shape-relay --seconds 3.6 --level 60 --beat 2 --out shape-relay.html
~~~

</details>

**Related studies** &nbsp; [Pinwheel](pinwheel.md) · [Ribbon knot](ribbon-knot.md) · [Accordion fold](accordion.md) · [Liquid union](metaballs.md)

[View animation code](../../hype/motion/more.js#L594) · [Study data](../../skills/motion-studies/studies.json)
