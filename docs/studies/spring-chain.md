[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 066

# Coupled springs

Send a sideways disturbance down a chain of linked masses.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/spring-chain.webp">
  <img src="../art/loops/spring-chain.webp" width="640" alt="Send a sideways disturbance down a chain of linked masses.">
</picture>

**Damping** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `spring-chain`

[← Gravity turn](orbit-slingshot.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Buoyant rebound →](buoyancy.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The leftmost bead pushes right and squeezes the first coil. |
| 1.620 s | 39 | The beads in the middle move closer together while the first pair spread apart. |
| 2.808 s | 67 | The last bead swings back and forth as the left end comes to rest. |

## Try this direction

> Connect several equal beads with fine coils. Push the first bead toward its neighbor. Pass the compression along the row, then damp the small return swings one by one.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#spring-chain?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show spring-chain and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview spring-chain --seconds 3.6 --level 60 --beat 2 --out spring-chain.html
~~~

</details>

**Related studies** &nbsp; [Pendulum transfer](cradle.md) · [Buoyant rebound](buoyancy.md) · [Water jet](jet-arc.md) · [Taut line](tether-ball.md)

**Guided sets** &nbsp; [Show cause and effect](../paths.md#cause-effect)

[View animation code](../../hype/motion/scenes/physics.js#L206) · [Study data](../../skills/motion-studies/studies.json)
