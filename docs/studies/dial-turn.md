[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Product](../catalog.md#product) &nbsp; / &nbsp; 052

# Dial detents

Rotate a machined knob in small clicks between engraved marks.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/dial-turn.webp">
  <img src="../art/loops/dial-turn.webp" width="640" alt="Rotate a machined knob in small clicks between engraved marks.">
</picture>

**Travel** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `dial-turn`

[← Laptop hinge](laptop-open.md) &nbsp; · &nbsp; [All product studies](../catalog.md#product) &nbsp; · &nbsp; [Box reveal →](package-lift.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A small indicator starts near the leftmost mark. |
| 1.656 s | 40 | The pointer snaps from one tick to the next. |
| 2.664 s | 64 | It rests at the selected setting and a short arc glows. |

## Try this direction

> Frame a metal dial from above. Turn it through discrete detents, pausing at each mark. Leave a slim illuminated arc from the starting mark to the final position.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#dial-turn?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show dial-turn and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview dial-turn --seconds 3.6 --level 60 --beat 2 --out dial-turn.html
~~~

</details>

**Related studies** &nbsp; [Watch crown](watch-crown.md) · [Box reveal](package-lift.md) · [Laptop hinge](laptop-open.md) · [Finish swap](swatch-switch.md)

**Guided sets** &nbsp; [Give hardware a sense of weight](../paths.md#tactile-product)

[View animation code](../../hype/motion/scenes/product.js#L318) · [Study data](../../skills/motion-studies/studies.json)
