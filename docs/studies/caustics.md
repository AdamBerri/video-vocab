[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 161

# Pool light

Project a moving web of concentrated light onto blue water.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/caustics.webp">
  <img src="../art/loops/caustics.webp" width="640" alt="Project a moving web of concentrated light onto blue water.">
</picture>

**Refraction** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `caustics`

[← Light tracer](light-path.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Spotlight reveal →](spotlight.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Thin highlights outline a network of cells. |
| 1.512 s | 36 | The moving boundaries collect into bright intersections. |
| 2.664 s | 64 | The cells stretch as the highlights drift apart. |

## Try this direction

> Project two thin white grids onto a turquoise surface. Bend each shared grid corner in a slow circle over three seconds. Offset the second grid by half a cell and brighten the places where their lines intersect.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#caustics?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show caustics and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview caustics --seconds 3.6 --level 60 --beat 2 --out caustics.html
~~~

</details>

**Related studies** &nbsp; [Spotlight reveal](spotlight.md) · [Lens flare](lens-flare.md) · [Volumetric rays](light-fan.md) · [Eclipse](eclipse.md)

[View animation code](../../hype/motion/more.js#L1198) · [Study data](../../skills/motion-studies/studies.json)
