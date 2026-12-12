[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Materials](../catalog.md#materials) &nbsp; / &nbsp; 096

# Sand drawing

Drag a groove through a bed of sand and pile grains along its edges.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/sand-trace.webp">
  <img src="../art/loops/sand-trace.webp" width="640" alt="Drag a groove through a bed of sand and pile grains along its edges.">
</picture>

**Grain** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `sand-trace`

[← Paper tear](paper-rip.md) &nbsp; · &nbsp; [All materials studies](../catalog.md#materials) &nbsp; · &nbsp; [Pleated halo →](pleated-halo.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.576 s | 14 | The first dark groove appears in the sand. |
| 1.656 s | 40 | A bright ridge of displaced grains follows the moving tip. |
| 2.880 s | 69 | The finished curve holds while loose grains settle. |

## Try this direction

> Trace a looping curve through a warm bed of fine grains. Darken the groove and push a few grains outward along its normal. Leave an uneven highlight beside the path after the tip passes.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#sand-trace?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show sand-trace and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview sand-trace --seconds 3.6 --level 60 --beat 2 --out sand-trace.html
~~~

</details>

**Related studies** &nbsp; [Pleated halo](pleated-halo.md) · [Silk wave](silk-wave.md) · [Fluted glass](glass-ribs.md) · [Foil fold](foil-fold.md)

[View animation code](../../hype/motion/scenes/materials.js#L530) · [Study data](../../skills/motion-studies/studies.json)
