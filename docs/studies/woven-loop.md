[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 163

# Over and under

Slide orange strips over and under blue strips in a moving weave.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/woven-loop.webp">
  <img src="../art/loops/woven-loop.webp" width="640" alt="Slide orange strips over and under blue strips in a moving weave.">
</picture>

**Weave depth** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `woven-loop`

[← Contour lines](contour-lines.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Shape relay →](shape-relay.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | An orange strip covers part of a blue strip. |
| 1.476 s | 35 | At the next crossing, blue covers orange. |
| 2.592 s | 62 | The strips bend together while the order of the overlaps stays fixed. |

## Try this direction

> Run two sets of colored ribbons across each other. Alternate which strand crosses on top. Pass a wave through the weave and use contact shadows to show the order.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#woven-loop?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show woven-loop and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.476 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview woven-loop --seconds 3.6 --level 60 --beat 2 --out woven-loop.html
~~~

</details>

**Related studies** &nbsp; [Shape relay](shape-relay.md) · [Pinwheel](pinwheel.md) · [Ribbon knot](ribbon-knot.md) · [Accordion fold](accordion.md)

[View animation code](../../hype/motion/more.js#L562) · [Study data](../../skills/motion-studies/studies.json)
