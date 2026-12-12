[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 008

# Anamorphic type

Rotate a set of broken letters until the pieces align from one viewpoint.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/anamorphic.webp">
  <img src="../art/loops/anamorphic.webp" width="640" alt="Rotate a set of broken letters until the pieces align from one viewpoint.">
</picture>

**View angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `anamorphic`

[← Floor reflection](mirror-floor.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Glass caustic →](light-caustic.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | Upright panels carry disconnected slices of a title. |
| 1.656 s | 40 | A change of angle brings adjacent slices together. |
| 2.736 s | 66 | The separate panels read as one word. |

## Try this direction

> Divide large lettering across staggered panels at several depths. Track the viewpoint sideways until the slices align. Hold the complete word briefly before revealing the depth again.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#anamorphic?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show anamorphic and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview anamorphic --seconds 3.6 --level 60 --beat 2 --out anamorphic.html
~~~

</details>

**Related studies** &nbsp; [Type cylinder](type-cylinder.md) · [Glass caustic](light-caustic.md) · [Through the O](type-portal.md) · [Iris pull](iris-pull.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Build a dimensional title](../paths.md#title-depth)

[View animation code](../../hype/motion/scenes/optics.js#L282) · [Study data](../../skills/motion-studies/studies.json)
