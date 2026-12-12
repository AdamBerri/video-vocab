[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Materials](../catalog.md#materials) &nbsp; / &nbsp; 011

# Foil fold

Fold a reflective foil print along one diagonal, then open it again.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/foil-fold.webp">
  <img src="../art/loops/foil-fold.webp" width="640" alt="Fold a reflective foil print along one diagonal, then open it again.">
</picture>

**Crease** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `foil-fold`

[← Fluted glass](glass-ribs.md) &nbsp; · &nbsp; [All materials studies](../catalog.md#materials) &nbsp; · &nbsp; [Soap film →](soap-film.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A diagonal highlight separates the two faces. |
| 1.584 s | 38 | The right face folds toward the other side, catching a sharp reflection. |
| 2.844 s | 68 | The sheet opens again as the highlight narrows. |

## Try this direction

> Place a rectangular foil print on a dark ground. Hinge one half on a diagonal axis. Sweep a tight silver reflection over the moving half as it folds and reveal the underside on the return.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#foil-fold?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show foil-fold and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview foil-fold --seconds 3.6 --level 60 --beat 2 --out foil-fold.html
~~~

</details>

**Related studies** &nbsp; [Soap film](soap-film.md) · [Liquid metal](liquid-metal.md) · [Ink plume](ink-plume.md) · [Fluted glass](glass-ribs.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Make a surface feel tactile](../paths.md#material-test)

[View animation code](../../hype/motion/scenes/materials.js#L213) · [Study data](../../skills/motion-studies/studies.json)
