[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 064

# Waterline

Raise a rippling boundary that offsets everything below it.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/waterline.webp">
  <img src="../art/loops/waterline.webp" width="640" alt="Raise a rippling boundary that offsets everything below it.">
</picture>

**Displacement** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `waterline`

[← Blind shadows](blind-shadow.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Floor reflection →](mirror-floor.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A thin wave touches the bottom of the type. |
| 1.620 s | 39 | The wet half of each letter shifts sideways. |
| 2.628 s | 63 | Most of the word bends beneath the waterline. |

## Try this direction

> Keep a bold title still and bring a wavering surface up from below. Refract the submerged portion in uneven horizontal strips. Trace a narrow glint along the boundary and lower it after the letters bend.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#waterline?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show waterline and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview waterline --seconds 3.6 --level 60 --beat 2 --out waterline.html
~~~

</details>

**Related studies** &nbsp; [Anamorphic type](anamorphic.md) · [Floor reflection](mirror-floor.md) · [Type cylinder](type-cylinder.md) · [Through the O](type-portal.md)

**Guided sets** &nbsp; [Build a dimensional title](../paths.md#title-depth)

[View animation code](../../hype/motion/scenes/optics.js#L208) · [Study data](../../skills/motion-studies/studies.json)
