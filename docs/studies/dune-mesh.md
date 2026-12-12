[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 060

# Dune mesh

Ride over neon wireframe hills as they roll toward the camera.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/dune-mesh.webp">
  <img src="../art/loops/dune-mesh.webp" width="640" alt="Ride over neon wireframe hills as they roll toward the camera.">
</picture>

**Relief** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `dune-mesh`

[← Magnetic lines](magnet-lines.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Branch growth →](branch-growth.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A low ridge forms near the horizon. |
| 1.620 s | 39 | Its crest lifts the lines at the center of the mesh. |
| 2.844 s | 68 | The near edge rises as another ridge forms in the distance. |

## Try this direction

> Project a regular grid into deep perspective. Raise its vertices in broad waves that advance toward the camera. Shade distant ridges softly and hide lines behind each crest as it passes.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#dune-mesh?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show dune-mesh and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview dune-mesh --seconds 3.6 --level 60 --beat 2 --out dune-mesh.html
~~~

</details>

**Related studies** &nbsp; [Magnetic lines](magnet-lines.md) · [Branch growth](branch-growth.md) · [Flow field](current-field.md) · [Pendulum plot](pendulum-plot.md)

**Guided sets** &nbsp; [Fill a quiet background](../paths.md#ambient)

[View animation code](../../hype/motion/scenes/generative.js#L255) · [Study data](../../skills/motion-studies/studies.json)
