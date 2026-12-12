[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 113

# Venetian blinds

Flip parallel strips to exchange two pictures.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/shutters.webp">
  <img src="../art/loops/shutters.webp" width="640" alt="Flip parallel strips to exchange two pictures.">
</picture>

**Slat count** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `shutters`

[← Push](push-transition.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Page curl →](page-curl.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The first strip begins to tilt. |
| 1.548 s | 37 | Successive strips show alternating faces and edges. |
| 2.844 s | 68 | All strips turn to the second image. |

## Try this direction

> Divide a poster into horizontal slats. Turn them in a short cascade from top to bottom. Put the replacement poster on the back faces and realign the image at the end.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#shutters?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show shutters and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview shutters --seconds 3.6 --level 60 --beat 2 --out shutters.html
~~~

</details>

**Related studies** &nbsp; [Page curl](page-curl.md) · [Tile flip](tile-flip.md) · [Ink spread](ink-spill.md) · [Through the O](type-portal.md)

[View animation code](../../hype/motion/more.js#L907) · [Study data](../../skills/motion-studies/studies.json)
