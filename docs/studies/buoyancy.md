[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 076

# Buoyant rebound

Let a sphere dive into water and bob back to its resting level.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/buoyancy.webp">
  <img src="../art/loops/buoyancy.webp" width="640" alt="Let a sphere dive into water and bob back to its resting level.">
</picture>

**Buoyancy** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `buoyancy`

[← Coupled springs](spring-chain.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Taut line →](tether-ball.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A ball falls toward a quiet surface. |
| 1.332 s | 32 | The submerged ball slows and begins to rise. |
| 2.916 s | 70 | The ball bobs once more before floating partly above the surface. |

## Try this direction

> Drop a light ball into a tank. Slow it as the water closes around it. Reverse its direction below the surface and damp each upward rebound until it floats with a small portion above water.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#buoyancy?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show buoyancy and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.332 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview buoyancy --seconds 3.6 --level 60 --beat 2 --out buoyancy.html
~~~

</details>

**Related studies** &nbsp; [Taut line](tether-ball.md) · [Pinned cloth](cloth-pin.md) · [Water jet](jet-arc.md) · [Domino run](domino-run.md)

[View animation code](../../hype/motion/scenes/physics.js#L229) · [Study data](../../skills/motion-studies/studies.json)
