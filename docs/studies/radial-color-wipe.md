[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 168

# Color ripple

Restore color inside a circle that grows from one tap.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/radial-color-wipe.webp">
  <img src="../art/loops/radial-color-wipe.webp" width="640" alt="Restore color inside a circle that grows from one tap.">
</picture>

**Ripple width** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `radial-color-wipe`

[← Shortlist](progressive-funnel.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Thumbnail to detail →](shared-element.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A small ring marks the tap on a gray map. |
| 1.476 s | 35 | Streets and parks change color inside the expanding edge. |
| 2.772 s | 67 | The entire map has switched to color. |

## Try this direction

> Prepare gray and colored versions of the same map. Expand a circular reveal from the marked location and keep every road aligned. Add one luminous rim to separate the two states.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#radial-color-wipe?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show radial-color-wipe and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.476 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview radial-color-wipe --seconds 3.6 --level 60 --beat 2 --out radial-color-wipe.html
~~~

</details>

**Related studies** &nbsp; [Foreground wipe](foreground-wipe.md) · [Thumbnail to detail](shared-element.md) · [Through the O](type-portal.md) · [Cursor lens](cursor-magnifier.md)

**Guided sets** &nbsp; [Hide a scene change](../paths.md#reveal-by-mask)

[View animation code](../../hype/motion/more.js#L1634) · [Study data](../../skills/motion-studies/studies.json)
