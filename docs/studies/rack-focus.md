[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 119

# Rack focus

Move the plane of sharpness between two subjects.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/rack-focus.webp">
  <img src="../art/loops/rack-focus.webp" width="640" alt="Move the plane of sharpness between two subjects.">
</picture>

**Defocus** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `rack-focus`

[← Dolly zoom](dolly-zoom.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Fly through →](fly-through.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The near subject has a sharp edge. |
| 1.656 s | 40 | Sharpness passes from the near subject to the far one. |
| 2.592 s | 62 | The distant subject is clear and the foreground is soft. |

## Try this direction

> Place a large pink sphere at the front left and a smaller violet sphere behind it on the right. Focus on pink for one second. Shift focus to violet over the next second, softening the pink edge while the framing stays fixed.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#rack-focus?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show rack-focus and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview rack-focus --seconds 3.6 --level 60 --beat 2 --out rack-focus.html
~~~

</details>

**Related studies** &nbsp; [Pull back](pull-back.md) · [Crane reveal](crane-rise.md) · [Fly through](fly-through.md) · [Exploded view](exploded-view.md)

**Guided sets** &nbsp; [Reveal a product detail](../paths.md#hero-detail) · [Give a still image depth](../paths.md#cinematic-depth)

[View animation code](../../hype/motion/more.js#L780) · [Study data](../../skills/motion-studies/studies.json)
