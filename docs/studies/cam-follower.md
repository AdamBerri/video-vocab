[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 103

# Cam follower

Lift a rod as an off-center disk turns beneath it.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/cam-follower.webp">
  <img src="../art/loops/cam-follower.webp" width="640" alt="Lift a rod as an off-center disk turns beneath it.">
</picture>

**Eccentricity** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `cam-follower`

[← Folding bridge](fold-bridge.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Meshing gears →](gear-mesh.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A small roller touches the low side of the cam. |
| 1.728 s | 41 | The high side moves under the roller and pushes the rod upward. |
| 2.952 s | 71 | The rod descends as the low side returns. |

## Try this direction

> Rotate a circular disk about an offset axle. Keep a follower constrained to a vertical guide with its small roller tangent to the disk. Trace one smooth rise and fall during a revolution.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#cam-follower?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show cam-follower and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview cam-follower --seconds 3.6 --level 60 --beat 2 --out cam-follower.html
~~~

</details>

**Related studies** &nbsp; [Meshing gears](gear-mesh.md) · [Split flap](flip-clock.md) · [Scissor lift](scissor-lift.md) · [Slider crank](crank-slider.md)

[View animation code](../../hype/motion/scenes/mechanics.js#L351) · [Study data](../../skills/motion-studies/studies.json)
