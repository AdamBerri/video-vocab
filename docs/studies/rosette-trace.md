[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 023

# Rosette trace

Trace a pointed flower with the tip of a pen attached to a rolling wheel.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/rosette-trace.webp">
  <img src="../art/loops/rosette-trace.webp" width="640" alt="Trace a pointed flower with the tip of a pen attached to a rolling wheel.">
</picture>

**Petal length** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `rosette-trace`

[← Harmonic orb](harmonic-orb.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Seed spirals →](sunflower.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A blue wheel rolls along the inside of a circle and leaves a red line. |
| 1.548 s | 37 | The pen traces several petals that cross in the middle. |
| 2.880 s | 69 | The last red petal joins the first and the blue wheel fades away. |

## Try this direction

> Roll one small circle inside a larger guide. Place a bright pen off center on the inner wheel. Trace every loop without lifting the pen and stop when it reaches the opening point.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#rosette-trace?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show rosette-trace and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview rosette-trace --seconds 3.6 --level 60 --beat 2 --out rosette-trace.html
~~~

</details>

**Related studies** &nbsp; [Seed spirals](sunflower.md) · [Living mosaic](cell-mosaic.md) · [Magnetic lines](magnet-lines.md) · [Dune mesh](dune-mesh.md)

[View animation code](../../hype/motion/scenes/generative.js#L105) · [Study data](../../skills/motion-studies/studies.json)
