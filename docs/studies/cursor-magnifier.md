[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 110

# Cursor lens

Enlarge the detail directly beneath a moving pointer.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/cursor-magnifier.webp">
  <img src="../art/loops/cursor-magnifier.webp" width="640" alt="Enlarge the detail directly beneath a moving pointer.">
</picture>

**Magnification** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `cursor-magnifier`

[← Thumbnail to detail](shared-element.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Button to check →](button-morph.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The lens approaches the first row. |
| 1.656 s | 40 | The circular boundary enlarges a single symbol. |
| 2.880 s | 69 | The original grid remains in place as the lens moves on. |

## Try this direction

> Move a circular magnifier across a grid of icons. Clip an enlarged copy of the grid to the circle and anchor the zoom to the pointer. Keep everything outside the lens still.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#cursor-magnifier?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show cursor-magnifier and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview cursor-magnifier --seconds 3.6 --level 60 --beat 2 --out cursor-magnifier.html
~~~

</details>

**Related studies** &nbsp; [Comment pins](annotation-pins.md) · [Button to check](button-morph.md) · [Shortlist](progressive-funnel.md) · [Stack to grid](grid-fan.md)

**Guided sets** &nbsp; [Guide a user gently](../paths.md#quiet-ui)

[View animation code](../../hype/motion/more.js#L1421) · [Study data](../../skills/motion-studies/studies.json)
