[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 075

# Counterweight

Move two suspended weights in opposite directions over a pulley.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/pulley.webp">
  <img src="../art/loops/pulley.webp" width="640" alt="Move two suspended weights in opposite directions over a pulley.">
</picture>

**Lift distance** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `pulley`

[← Rack and pinion](rack-pinion.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Click mechanism →](click-pen.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The blue block hangs low on the left side of the rope. |
| 1.728 s | 41 | The rope passes over the wheel and both blocks cross at mid height. |
| 2.880 s | 69 | The left block rises as far as the other one falls. |

## Try this direction

> Loop one rope over a fixed pulley. Tie a different block to each end and raise the first as the other descends. Rotate the wheel by the distance the rope travels and keep the rope taut.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#pulley?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show pulley and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview pulley --seconds 3.6 --level 60 --beat 2 --out pulley.html
~~~

</details>

**Related studies** &nbsp; [Click mechanism](click-pen.md) · [Folding bridge](fold-bridge.md) · [Cam follower](cam-follower.md) · [Meshing gears](gear-mesh.md)

[View animation code](../../hype/motion/scenes/mechanics.js#L257) · [Study data](../../skills/motion-studies/studies.json)
