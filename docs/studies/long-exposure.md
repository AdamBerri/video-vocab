[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 007

# Long exposure

Stretch moving headlights into ribbons on a curving road.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/long-exposure.webp">
  <img src="../art/loops/long-exposure.webp" width="640" alt="Stretch moving headlights into ribbons on a curving road.">
</picture>

**Shutter time** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `long-exposure`

[← Bokeh pull](bokeh.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Blind shadows →](blind-shadow.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Bright points round the distant bend. |
| 1.584 s | 38 | The trails lengthen along both sides of the road. |
| 2.808 s | 67 | The lights reach the foreground and the older streaks fade. |

## Try this direction

> Frame a curving road from above at night. Move pairs of warm and cool lights in opposing lanes. Accumulate the last few moments of each path into a bright tapering trail and fade the oldest end.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#long-exposure?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show long-exposure and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview long-exposure --seconds 3.6 --level 60 --beat 2 --out long-exposure.html
~~~

</details>

**Related studies** &nbsp; [Neon ignition](neon.md) · [Blind shadows](blind-shadow.md) · [Floor reflection](mirror-floor.md) · [Waterline](waterline.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Build a night scene](../paths.md#night-light)

[View animation code](../../hype/motion/scenes/optics.js#L136) · [Study data](../../skills/motion-studies/studies.json)
