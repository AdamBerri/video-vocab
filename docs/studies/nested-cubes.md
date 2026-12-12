[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 140

# Nested cubes

Rotate a series of wire boxes inside one another.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/nested-cubes.webp">
  <img src="../art/loops/nested-cubes.webp" width="640" alt="Rotate a series of wire boxes inside one another.">
</picture>

**Twist** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `nested-cubes`

[← Double helix](double-helix.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Isometric rise →](isometric-rise.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.252 s | 6 | Corners of neighboring boxes almost align. |
| 1.404 s | 34 | Rotation separates the corners into spirals. |
| 2.952 s | 71 | The edges drift back toward a common orientation. |

## Try this direction

> Draw eight wireframe cubes around the same center on a dark ground. Turn all eight once in three seconds. Twist each inner cube farther than its neighbor until the corners trace a spiral, then align the boxes again.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#nested-cubes?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show nested-cubes and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.404 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview nested-cubes --seconds 3.6 --level 60 --beat 2 --out nested-cubes.html
~~~

</details>

**Related studies** &nbsp; [Isometric rise](isometric-rise.md) · [Orbit](revolution.md) · [Exploded view](exploded-view.md) · [Card fan](card-stack.md)

[View animation code](../../hype/motion/more.js#L717) · [Study data](../../skills/motion-studies/studies.json)
