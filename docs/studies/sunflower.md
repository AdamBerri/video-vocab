[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 032

# Seed spirals

Grow a disk from tiny seeds that settle into intersecting spirals.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/sunflower.webp">
  <img src="../art/loops/sunflower.webp" width="640" alt="Grow a disk from tiny seeds that settle into intersecting spirals.">
</picture>

**Twist** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `sunflower`

[← Rosette trace](rosette-trace.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Living mosaic →](cell-mosaic.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A few seeds cluster around a fixed center. |
| 1.584 s | 38 | Each new seed joins the expanding outer edge. |
| 2.772 s | 67 | The rows of seeds bend into a full spiral disk. |

## Try this direction

> Place evenly sized dots in order from the center out. Offset each by a little under half a turn. Ease the spacing into a dense spiral and leave a quiet rim around the disk at the end.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#sunflower?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show sunflower and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview sunflower --seconds 3.6 --level 60 --beat 2 --out sunflower.html
~~~

</details>

**Related studies** &nbsp; [Living mosaic](cell-mosaic.md) · [Magnetic lines](magnet-lines.md) · [Dune mesh](dune-mesh.md) · [Branch growth](branch-growth.md)

[View animation code](../../hype/motion/scenes/generative.js#L138) · [Study data](../../skills/motion-studies/studies.json)
