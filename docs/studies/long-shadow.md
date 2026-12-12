[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 148

# Long shadow

Move the light around fixed letters to reveal their height.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/long-shadow.webp">
  <img src="../art/loops/long-shadow.webp" width="640" alt="Move the light around fixed letters to reveal their height.">
</picture>

**Shadow length** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `long-shadow`

[← Neon ignition](neon.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Light tracer →](light-path.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | Each letter casts a long shadow to one side. |
| 1.656 s | 40 | The shadows pass beneath the lettering. |
| 2.124 s | 51 | The shadows cross to the opposite side. |

## Try this direction

> Place thick upright letters on a bright matte surface. Sweep a low light in an arc across them. Anchor each shadow to its letter and stretch the shadow away from the moving light.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#long-shadow?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show long-shadow and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview long-shadow --seconds 3.6 --level 60 --beat 2 --out long-shadow.html
~~~

</details>

**Related studies** &nbsp; [Light tracer](light-path.md) · [Pool light](caustics.md) · [Spotlight reveal](spotlight.md) · [Lens flare](lens-flare.md)

[View animation code](../../hype/motion/more.js#L1164) · [Study data](../../skills/motion-studies/studies.json)
