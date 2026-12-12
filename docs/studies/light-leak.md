[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 130

# Light leak

Wash one edge of the frame with a warm burst of light.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/light-leak.webp">
  <img src="../art/loops/light-leak.webp" width="640" alt="Wash one edge of the frame with a warm burst of light.">
</picture>

**Exposure** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `light-leak`

[← Prism split](prism.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Neon ignition →](neon.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | An amber glow appears near the border. |
| 1.728 s | 41 | The brightest patch washes across the landscape. |
| 2.916 s | 70 | Details return as the flare recedes. |

## Try this direction

> Let an amber glow spill in from the left of a sunset landscape. Increase exposure until the nearest shapes bleach out. Drift the glow across the image and let it fall away.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#light-leak?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show light-leak and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview light-leak --seconds 3.6 --level 60 --beat 2 --out light-leak.html
~~~

</details>

**Related studies** &nbsp; [Volumetric rays](light-fan.md) · [Bokeh pull](bokeh.md) · [Film burn](film-burn.md) · [Neon ignition](neon.md)

**Guided sets** &nbsp; [Direct attention with light](../paths.md#light-play) · [Build a night scene](../paths.md#night-light) · [Give an edit an analog feel](../paths.md#analog-cut)

[View animation code](../../hype/motion/more.js#L1125) · [Study data](../../skills/motion-studies/studies.json)
