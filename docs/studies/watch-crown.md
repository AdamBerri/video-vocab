[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Product](../catalog.md#product) &nbsp; / &nbsp; 082

# Watch crown

Turn the crown of a watch and let the hands follow it.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/watch-crown.webp">
  <img src="../art/loops/watch-crown.webp" width="640" alt="Turn the crown of a watch and let the hands follow it.">
</picture>

**Turn amount** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `watch-crown`

[← Finish swap](swatch-switch.md) &nbsp; · &nbsp; [All product studies](../catalog.md#product) &nbsp; · &nbsp; [Lens stack →](lens-stack.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | The crown slides away from the case. |
| 1.656 s | 40 | Grooves travel along the crown as the minute hand turns. |
| 2.736 s | 66 | The hands stop at a new time and the crown clicks back in. |

## Try this direction

> Frame a watch face with its crown visible at the right. Draw out the crown, rotate its grooves and advance the hands in proportion. Push the crown home after the movement stops.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#watch-crown?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show watch-crown and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview watch-crown --seconds 3.6 --level 60 --beat 2 --out watch-crown.html
~~~

</details>

**Related studies** &nbsp; [Laptop hinge](laptop-open.md) · [Lens stack](lens-stack.md) · [Phone turn](phone-turn.md) · [Label swing](fabric-tag.md)

**Guided sets** &nbsp; [Give hardware a sense of weight](../paths.md#tactile-product)

[View animation code](../../hype/motion/scenes/product.js#L457) · [Study data](../../skills/motion-studies/studies.json)
