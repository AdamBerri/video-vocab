[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 169

# Lens flare

Line up colored reflections opposite a moving light source.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/lens-flare.webp">
  <img src="../art/loops/lens-flare.webp" width="640" alt="Line up colored reflections opposite a moving light source.">
</picture>

**Ghost size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `lens-flare`

[← Spotlight reveal](spotlight.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Volumetric rays →](light-fan.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A bright source sits near one edge. |
| 0.900 s | 22 | The colored reflections gather near the center. |
| 1.872 s | 45 | The reflections spread out on the opposite diagonal. |

## Try this direction

> Move a bright blue light from the right edge to the left in two seconds. Draw a line through the light and frame center. Space ten translucent discs along it, moving the largest ghost toward the right as the source moves left.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#lens-flare?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show lens-flare and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 0.900 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview lens-flare --seconds 3.6 --level 60 --beat 2 --out lens-flare.html
~~~

</details>

**Related studies** &nbsp; [Volumetric rays](light-fan.md) · [Eclipse](eclipse.md) · [Prism split](prism.md) · [Light leak](light-leak.md)

[View animation code](../../hype/motion/more.js#L1239) · [Study data](../../skills/motion-studies/studies.json)
