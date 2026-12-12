[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 080

# Pendulum plot

Write a two-axis waveform into a glowing knot.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/pendulum-plot.webp">
  <img src="../art/loops/pendulum-plot.webp" width="640" alt="Write a two-axis waveform into a glowing knot.">
</picture>

**Frequency** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `pendulum-plot`

[← Branch growth](branch-growth.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Infinite rooms →](recursive-door.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A moving point draws a loose arc. |
| 1.584 s | 38 | The point crosses its previous path as the two oscillations drift apart. |
| 2.808 s | 67 | The trailing lines overlap to form a luminous knot. |

## Try this direction

> Drive a dot horizontally and vertically at different frequencies. Leave a fading trail behind it. Shift the relative phase through one cycle and restore the opening curve at the end.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#pendulum-plot?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show pendulum-plot and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview pendulum-plot --seconds 3.6 --level 60 --beat 2 --out pendulum-plot.html
~~~

</details>

**Related studies** &nbsp; [Wave to words](speech-to-transcript.md) · [Infinite rooms](recursive-door.md) · [Ribbon current](woven-noise.md) · [Radial spectrum](spectrum.md)

**Guided sets** &nbsp; [Visualize a voice assistant](../paths.md#ai-visual)

[View animation code](../../hype/motion/scenes/generative.js#L326) · [Study data](../../skills/motion-studies/studies.json)
