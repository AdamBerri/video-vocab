[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 028

# Split flap

Flip a mechanical digit down over its center seam to show the next number.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/flip-clock.webp">
  <img src="../art/loops/flip-clock.webp" width="640" alt="Flip a mechanical digit down over its center seam to show the next number.">
</picture>

**Flip speed** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `flip-clock`

[← Meshing gears](gear-mesh.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Scissor lift →](scissor-lift.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A horizontal seam divides a line of digits. |
| 1.728 s | 41 | The upper flap tips toward the seam and reveals part of the next digit. |
| 2.772 s | 67 | The new lower half rests flush with the number above it. |

## Try this direction

> Frame a mechanical counter. Hinge the top half of one numeral downward about the center seam. Show the new top while the flap falls, then land the matching lower half with a short shadow.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#flip-clock?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show flip-clock and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview flip-clock --seconds 3.6 --level 60 --beat 2 --out flip-clock.html
~~~

</details>

**Related studies** &nbsp; [Scissor lift](scissor-lift.md) · [Slider crank](crank-slider.md) · [Conveyor](belt-feed.md) · [Rack and pinion](rack-pinion.md)

[View animation code](../../hype/motion/scenes/mechanics.js#L98) · [Study data](../../skills/motion-studies/studies.json)
