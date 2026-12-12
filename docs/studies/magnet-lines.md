[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 050

# Magnetic lines

Bend a family of fine paths between moving poles.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/magnet-lines.webp">
  <img src="../art/loops/magnet-lines.webp" width="640" alt="Bend a family of fine paths between moving poles.">
</picture>

**Separation** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `magnet-lines`

[← Living mosaic](cell-mosaic.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Dune mesh →](dune-mesh.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | Lines leave the first pole in different directions. |
| 1.476 s | 35 | The poles drift apart and the central lines pull taut. |
| 2.664 s | 64 | As the gap shrinks the outer lines curl back around the ends. |

## Try this direction

> Place two opposing poles against black. Run continuous arcs from one to the other. Move the poles apart and back, letting bright flecks travel along the arcs in one direction.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#magnet-lines?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show magnet-lines and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.476 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview magnet-lines --seconds 3.6 --level 60 --beat 2 --out magnet-lines.html
~~~

</details>

**Related studies** &nbsp; [Flow field](current-field.md) · [Dune mesh](dune-mesh.md) · [Blind shadows](blind-shadow.md) · [Branch growth](branch-growth.md)

**Guided sets** &nbsp; [Fill a quiet background](../paths.md#ambient)

[View animation code](../../hype/motion/scenes/generative.js#L206) · [Study data](../../skills/motion-studies/studies.json)
