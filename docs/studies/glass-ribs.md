[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Materials](../catalog.md#materials) &nbsp; / &nbsp; 003

# Fluted glass

Pass a ribbed glass panel across a poster to split it into narrow strips.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/glass-ribs.webp">
  <img src="../art/loops/glass-ribs.webp" width="640" alt="Pass a ribbed glass panel across a poster to split it into narrow strips.">
</picture>

**Refraction** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `glass-ribs`

[← Silk wave](silk-wave.md) &nbsp; · &nbsp; [All materials studies](../catalog.md#materials) &nbsp; · &nbsp; [Foil fold →](foil-fold.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.756 s | 18 | A few strips bend the left side of the print. |
| 1.656 s | 40 | Each rib repeats a sliver of color through the center. |
| 2.880 s | 69 | The last clear edge restores the flat artwork. |

## Try this direction

> Keep a geometric print stationary. Slide a sheet of fluted glass from left to right over it. Refract the print through every rib and draw a fine white glint along each leading edge.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#glass-ribs?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show glass-ribs and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview glass-ribs --seconds 3.6 --level 60 --beat 2 --out glass-ribs.html
~~~

</details>

**Related studies** &nbsp; [Silk wave](silk-wave.md) · [Foil fold](foil-fold.md) · [Soap film](soap-film.md) · [Ink plume](ink-plume.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Make a surface feel tactile](../paths.md#material-test)

[View animation code](../../hype/motion/scenes/materials.js#L149) · [Study data](../../skills/motion-studies/studies.json)
