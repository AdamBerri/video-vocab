[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 131

# Double helix

Interlace two trails around a shared axis.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/double-helix.webp">
  <img src="../art/loops/double-helix.webp" width="640" alt="Interlace two trails around a shared axis.">
</picture>

**Turns** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `double-helix`

[← Pendulum transfer](cradle.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Nested cubes →](nested-cubes.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The strands alternate above and below the center. |
| 1.368 s | 33 | Crossbars turn toward the viewer and shorten. |
| 2.664 s | 64 | The two colors trade front and back positions. |

## Try this direction

> Wrap two colored bead chains around one horizontal axis with opposite phases. Connect matching beads by thin rods. Rotate the helix and shrink the far beads slightly.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#double-helix?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show double-helix and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.368 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview double-helix --seconds 3.6 --level 60 --beat 2 --out double-helix.html
~~~

</details>

**Related studies** &nbsp; [Nested cubes](nested-cubes.md) · [Isometric rise](isometric-rise.md) · [Orbit](revolution.md) · [Exploded view](exploded-view.md)

[View animation code](../../hype/motion/more.js#L695) · [Study data](../../skills/motion-studies/studies.json)
