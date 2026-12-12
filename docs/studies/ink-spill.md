[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 141

# Ink spread

Use the irregular edge of a spreading stain as a moving mask.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/ink-spill.webp">
  <img src="../art/loops/ink-spill.webp" width="640" alt="Use the irregular edge of a spreading stain as a moving mask.">
</picture>

**Edge detail** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `ink-spill`

[← Tile flip](tile-flip.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Through the O →](type-portal.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.468 s | 11 | A small blot appears near the center. |
| 1.512 s | 36 | Uneven lobes reveal sections of the second scene. |
| 2.736 s | 66 | The wet edge passes beyond the last corner. |

## Try this direction

> Grow a dark irregular spot from the middle of a print. Vary its edge with small smooth lobes and use the advancing contour to reveal a second design.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#ink-spill?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show ink-spill and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview ink-spill --seconds 3.6 --level 60 --beat 2 --out ink-spill.html
~~~

</details>

**Related studies** &nbsp; [Paper tear](paper-rip.md) · [Through the O](type-portal.md) · [Color ripple](radial-color-wipe.md) · [Whip pan](whip-pan-transition.md)

**Guided sets** &nbsp; [Hide a scene change](../paths.md#reveal-by-mask)

[View animation code](../../hype/motion/more.js#L943) · [Study data](../../skills/motion-studies/studies.json)
