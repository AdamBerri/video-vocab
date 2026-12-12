[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 093

# Folding bridge

Unfold a chain of linked panels into one level surface.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/fold-bridge.webp">
  <img src="../art/loops/fold-bridge.webp" width="640" alt="Unfold a chain of linked panels into one level surface.">
</picture>

**Fold angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `fold-bridge`

[← Click mechanism](click-pen.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Cam follower →](cam-follower.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The panels stand close together in a zigzag. |
| 1.512 s | 36 | Each hinge opens while the left end stays fixed. |
| 2.844 s | 68 | The free end reaches the far support and the deck becomes flat. |

## Try this direction

> Attach alternating rigid panels at their ends. Pin the first edge and open every fold at the same rate. Let the last edge meet the opposite support as the hinges flatten.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#fold-bridge?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show fold-bridge and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview fold-bridge --seconds 3.6 --level 60 --beat 2 --out fold-bridge.html
~~~

</details>

**Related studies** &nbsp; [Cam follower](cam-follower.md) · [Meshing gears](gear-mesh.md) · [Split flap](flip-clock.md) · [Scissor lift](scissor-lift.md)

[View animation code](../../hype/motion/scenes/mechanics.js#L321) · [Study data](../../skills/motion-studies/studies.json)
