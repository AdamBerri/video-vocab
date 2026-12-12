[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 109

# Dolly zoom

Keep a subject the same size while the space behind it stretches.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/dolly-zoom.webp">
  <img src="../art/loops/dolly-zoom.webp" width="640" alt="Keep a subject the same size while the space behind it stretches.">
</picture>

**Lens change** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `dolly-zoom`

[← Parallax](parallax.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Rack focus →](rack-focus.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A row of doorways recedes behind the sphere. |
| 1.728 s | 41 | The distant doors shrink while the sphere holds still. |
| 2.952 s | 71 | The doorways return toward their original proportions. |

## Try this direction

> Line up a row of purple doorways behind an orange ball. Move the camera toward the ball for two seconds while zooming out by the same ratio. Lock the diameter of the ball on screen and let the doors shrink toward the center.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#dolly-zoom?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show dolly-zoom and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview dolly-zoom --seconds 3.6 --level 60 --beat 2 --out dolly-zoom.html
~~~

</details>

**Related studies** &nbsp; [Light sweep](light-sweep.md) · [Perspective tilt](perspective-warp.md) · [Rack focus](rack-focus.md) · [Parallax](parallax.md)

**Guided sets** &nbsp; [Reveal a product detail](../paths.md#hero-detail) · [Give a still image depth](../paths.md#cinematic-depth)

[View animation code](../../hype/motion/more.js#L764) · [Study data](../../skills/motion-studies/studies.json)
