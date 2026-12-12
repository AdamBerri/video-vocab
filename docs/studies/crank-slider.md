[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 045

# Slider crank

Turn circular motion into the back and forth travel of a slider.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/crank-slider.webp">
  <img src="../art/loops/crank-slider.webp" width="640" alt="Turn circular motion into the back and forth travel of a slider.">
</picture>

**Crank radius** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `crank-slider`

[← Scissor lift](scissor-lift.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Conveyor →](belt-feed.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A pin on the rim begins pulling a connecting rod. |
| 1.692 s | 41 | The slider approaches the near end of its track. |
| 2.952 s | 71 | The pin circles back and pushes the slider away. |

## Try this direction

> Connect an off-center pin on a rotating wheel to a slider on a horizontal rail. Keep the rod length fixed and let the slider slow naturally at the ends of its stroke. Complete one turn.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#crank-slider?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show crank-slider and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview crank-slider --seconds 3.6 --level 60 --beat 2 --out crank-slider.html
~~~

</details>

**Related studies** &nbsp; [Lens stack](lens-stack.md) · [Conveyor](belt-feed.md) · [Meshing gears](gear-mesh.md) · [Rack and pinion](rack-pinion.md)

**Guided sets** &nbsp; [Explain how parts fit](../paths.md#interlock)

[View animation code](../../hype/motion/scenes/mechanics.js#L161) · [Study data](../../skills/motion-studies/studies.json)
