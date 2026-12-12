[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 056

# Gravity turn

Bend a fast path around a heavy body without stopping at the turn.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/orbit-slingshot.webp">
  <img src="../art/loops/orbit-slingshot.webp" width="640" alt="Bend a fast path around a heavy body without stopping at the turn.">
</picture>

**Closest pass** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `orbit-slingshot`

[← Hourglass](hourglass.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Coupled springs →](spring-chain.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A small traveler approaches from far away. |
| 1.764 s | 42 | It moves fastest as it rounds the central body. |
| 2.952 s | 71 | It leaves along a new direction with a curved trail behind it. |

## Try this direction

> Hold a luminous planet still. Fly a small point past it on an open curved path. Speed the point up near closest approach, slow it as it recedes and fade its trail after it clears the frame.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#orbit-slingshot?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show orbit-slingshot and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.764 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview orbit-slingshot --seconds 3.6 --level 60 --beat 2 --out orbit-slingshot.html
~~~

</details>

**Related studies** &nbsp; [Coupled springs](spring-chain.md) · [Buoyant rebound](buoyancy.md) · [Taut line](tether-ball.md) · [Pinned cloth](cloth-pin.md)

[View animation code](../../hype/motion/scenes/physics.js#L172) · [Study data](../../skills/motion-studies/studies.json)
