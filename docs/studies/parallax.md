[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 199

# Parallax

Slide nearby layers faster than the horizon to suggest travel.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/parallax.webp">
  <img src="../art/loops/parallax.webp" width="640" alt="Slide nearby layers faster than the horizon to suggest travel.">
</picture>

**Depth** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `parallax`

[← Pull back](pull-back.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Dolly zoom →](dolly-zoom.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | The separate silhouettes overlap. |
| 1.800 s | 43 | The closest ridge crosses the scene fastest. |
| 3.276 s | 79 | The distant sun has barely shifted. |

## Try this direction

> Separate a landscape into a foreground ridge, hills and distant sun. Track horizontally, moving the ridge several times farther than the hills. Keep the horizon level and the sun nearly fixed.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#parallax?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show parallax and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview parallax --seconds 3.6 --level 60 --beat 2 --out parallax.html
~~~

</details>

**Related studies** &nbsp; [Rack focus](rack-focus.md) · [Dolly zoom](dolly-zoom.md) · [Crane reveal](crane-rise.md) · [Fly through](fly-through.md)

**Guided sets** &nbsp; [Give a still image depth](../paths.md#cinematic-depth)

[View animation code](../../hype/motion/draw.js#L480) · [Study data](../../skills/motion-studies/studies.json)
