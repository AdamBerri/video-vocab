[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Product](../catalog.md#product) &nbsp; / &nbsp; 072

# Finish swap

Sweep a selected color across a pair of headphones without moving them.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/swatch-switch.webp">
  <img src="../art/loops/swatch-switch.webp" width="640" alt="Sweep a selected color across a pair of headphones without moving them.">
</picture>

**Paint delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `swatch-switch`

[← Box reveal](package-lift.md) &nbsp; · &nbsp; [All product studies](../catalog.md#product) &nbsp; · &nbsp; [Watch crown →](watch-crown.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | Three finish samples sit below the first colorway. |
| 1.548 s | 37 | The selection ring reaches the next sample and color crosses the shell. |
| 2.808 s | 67 | The new finish covers the whole shell while its markings stay put. |

## Try this direction

> Show a product in a fixed pose with three color chips below it. Move a thin ring to the next chip. Sweep its color across the surface and preserve the same shadows, trim and label.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#swatch-switch?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show swatch-switch and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview swatch-switch --seconds 3.6 --level 60 --beat 2 --out swatch-switch.html
~~~

</details>

**Related studies** &nbsp; [Box reveal](package-lift.md) · [Polarity switch](polarity-switch.md) · [Watch crown](watch-crown.md) · [Label swing](fabric-tag.md)

**Guided sets** &nbsp; [Show a new collection](../paths.md#commerce) · [Shift the color palette](../paths.md#color-play)

[View animation code](../../hype/motion/scenes/product.js#L408) · [Study data](../../skills/motion-studies/studies.json)
