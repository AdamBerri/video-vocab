[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 074

# Floor reflection

Let a floating object approach a reflection that breaks into strips.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/mirror-floor.webp">
  <img src="../art/loops/mirror-floor.webp" width="640" alt="Let a floating object approach a reflection that breaks into strips.">
</picture>

**Roughness** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `mirror-floor`

[← Waterline](waterline.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Anamorphic type →](anamorphic.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A bright object hangs above a dim inverted copy. |
| 1.764 s | 42 | The object drops close to the floor and its reflection sharpens. |
| 2.952 s | 71 | The gap opens again as the reflected light scatters. |

## Try this direction

> Reflect a bright sculptural form in a dark polished floor. Bring the real form down close to the surface. Compress the ripples near contact and scatter the reflection again as it rises.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#mirror-floor?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show mirror-floor and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.764 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview mirror-floor --seconds 3.6 --level 60 --beat 2 --out mirror-floor.html
~~~

</details>

**Related studies** &nbsp; [Light leak](light-leak.md) · [Anamorphic type](anamorphic.md) · [Bokeh pull](bokeh.md) · [Glass caustic](light-caustic.md)

**Guided sets** &nbsp; [Build a night scene](../paths.md#night-light)

[View animation code](../../hype/motion/scenes/optics.js#L238) · [Study data](../../skills/motion-studies/studies.json)
