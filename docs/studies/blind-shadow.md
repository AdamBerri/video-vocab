[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 054

# Blind shadows

Slide bands of sunlight across a still poster.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/blind-shadow.webp">
  <img src="../art/loops/blind-shadow.webp" width="640" alt="Slide bands of sunlight across a still poster.">
</picture>

**Slat width** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `blind-shadow`

[← Long exposure](long-exposure.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Waterline →](waterline.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Thin lit stripes cross the top of the print. |
| 1.584 s | 38 | The light spreads between moving shadows. |
| 2.808 s | 67 | The bands slip past the title and narrow again. |

## Try this direction

> Fix a typographic poster to a warm wall. Project parallel shadows from a window blind at an angle. Move them together and slowly open the gaps so a wider wash of light passes over the title.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#blind-shadow?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show blind-shadow and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview blind-shadow --seconds 3.6 --level 60 --beat 2 --out blind-shadow.html
~~~

</details>

**Related studies** &nbsp; [Ribbon current](woven-noise.md) · [Waterline](waterline.md) · [Dune mesh](dune-mesh.md) · [Floor reflection](mirror-floor.md)

**Guided sets** &nbsp; [Fill a quiet background](../paths.md#ambient)

[View animation code](../../hype/motion/scenes/optics.js#L182) · [Study data](../../skills/motion-studies/studies.json)
