[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Product](../catalog.md#product) &nbsp; / &nbsp; 043

# Laptop hinge

Lift a lid from a thin wedge to reveal an illuminated workspace.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/laptop-open.webp">
  <img src="../art/loops/laptop-open.webp" width="640" alt="Lift a lid from a thin wedge to reveal an illuminated workspace.">
</picture>

**Lid angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `laptop-open`

[← Can spin](can-spin.md) &nbsp; · &nbsp; [All product studies](../catalog.md#product) &nbsp; · &nbsp; [Dial detents →](dial-turn.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The closed screen leaves a slim line above the keyboard. |
| 1.440 s | 35 | The lid rises and the first colored light falls across the deck. |
| 2.628 s | 63 | The upright screen reveals the whole graphic. |

## Try this direction

> Place a laptop on a dark table. Keep the rear hinge fixed as the lid opens in perspective. Increase the reflected light across the keys and hold the screen facing the camera.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#laptop-open?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show laptop-open and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.440 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview laptop-open --seconds 3.6 --level 60 --beat 2 --out laptop-open.html
~~~

</details>

**Related studies** &nbsp; [Phone turn](phone-turn.md) · [Dial detents](dial-turn.md) · [Key travel](key-travel.md) · [Box reveal](package-lift.md)

**Guided sets** &nbsp; [Give hardware a sense of weight](../paths.md#tactile-product)

[View animation code](../../hype/motion/scenes/product.js#L275) · [Study data](../../skills/motion-studies/studies.json)
