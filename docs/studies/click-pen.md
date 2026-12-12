[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 084

# Click mechanism

Compress a spring under a push button and latch it into a lower position.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/click-pen.webp">
  <img src="../art/loops/click-pen.webp" width="640" alt="Compress a spring under a push button and latch it into a lower position.">
</picture>

**Spring travel** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `click-pen`

[← Counterweight](pulley.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Folding bridge →](fold-bridge.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A raised cap rests over an extended spring. |
| 1.368 s | 33 | The cap pushes down and the coils bunch together. |
| 2.664 s | 64 | The cap lifts slightly as a catch holds it at the new height. |

## Try this direction

> Draw a cutaway of a spring-loaded push button. Lower the plunger to compress the coil, slide a small catch underneath its shoulder, then let the cap rise until the shoulder meets the catch.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#click-pen?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show click-pen and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.368 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview click-pen --seconds 3.6 --level 60 --beat 2 --out click-pen.html
~~~

</details>

**Related studies** &nbsp; [Folding bridge](fold-bridge.md) · [Cam follower](cam-follower.md) · [Meshing gears](gear-mesh.md) · [Split flap](flip-clock.md)

[View animation code](../../hype/motion/scenes/mechanics.js#L288) · [Study data](../../skills/motion-studies/studies.json)
