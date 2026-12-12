[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 142

# Channel split

Slide color channels apart along opposite paths.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/channel-split.webp">
  <img src="../art/loops/channel-split.webp" width="640" alt="Slide color channels apart along opposite paths.">
</picture>

**Separation** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `channel-split`

[← Halftone](halftone.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Time slice →](time-slice.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The colored copies nearly coincide. |
| 1.692 s | 41 | Colored fringes spread out on both sides of the word. |
| 2.880 s | 69 | The separated channels return toward white. |

## Try this direction

> Draw the same heavy word in red, green and blue with additive blending. Offset the red and blue copies in opposite directions and keep green centered. Realign the channels to restore white.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#channel-split?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show channel-split and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview channel-split --seconds 3.6 --level 60 --beat 2 --out channel-split.html
~~~

</details>

**Related studies** &nbsp; [Time slice](time-slice.md) · [Motion trails](motion-trail.md) · [Particle breakup](particle-breakup.md) · [Light sweep](light-sweep.md)

[View animation code](../../hype/motion/more.js#L1397) · [Study data](../../skills/motion-studies/studies.json)
