[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 018

# Meshing gears

Drive a small gear with the teeth of a larger wheel.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/gear-mesh.webp">
  <img src="../art/loops/gear-mesh.webp" width="640" alt="Drive a small gear with the teeth of a larger wheel.">
</picture>

**Turns** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `gear-mesh`

[← Cam follower](cam-follower.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Split flap →](flip-clock.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A red tooth on the left wheel turns toward the blue wheel. |
| 1.548 s | 37 | The red tooth pushes down into a gap and starts to emerge below it. |
| 2.952 s | 71 | The small wheel spins counterclockwise twice as fast as the large one. |

## Try this direction

> Place a large toothed wheel beside a smaller one. Keep their pitch circles touching and rotate them in opposite directions. Move the smaller wheel faster in proportion to the tooth count and mark one tooth on each.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#gear-mesh?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show gear-mesh and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview gear-mesh --seconds 3.6 --level 60 --beat 2 --out gear-mesh.html
~~~

</details>

**Related studies** &nbsp; [Rack and pinion](rack-pinion.md) · [Split flap](flip-clock.md) · [Scissor lift](scissor-lift.md) · [Slider crank](crank-slider.md)

**Guided sets** &nbsp; [Explain how parts fit](../paths.md#interlock)

[View animation code](../../hype/motion/scenes/mechanics.js#L88) · [Study data](../../skills/motion-studies/studies.json)
