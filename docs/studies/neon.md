[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 139

# Neon ignition

Light a tube in short pulses before it holds a steady glow.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/neon.webp">
  <img src="../art/loops/neon.webp" width="640" alt="Light a tube in short pulses before it holds a steady glow.">
</picture>

**Afterglow** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `neon`

[← Light leak](light-leak.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Long shadow →](long-shadow.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A faint outline shows the unlit sign. |
| 1.116 s | 27 | Short bands of light chase across the tubes. |
| 2.484 s | 60 | The full sign shines against the dark background. |

## Try this direction

> Draw a continuous neon outline on a dark wall. Bring sections to life in a short left-to-right chase. Hold the full sign, with a white core and colored light spilling onto the wall.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#neon?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show neon and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.116 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview neon --seconds 3.6 --level 60 --beat 2 --out neon.html
~~~

</details>

**Related studies** &nbsp; [Floor reflection](mirror-floor.md) · [Long shadow](long-shadow.md) · [Light leak](light-leak.md) · [Light tracer](light-path.md)

**Guided sets** &nbsp; [Build a night scene](../paths.md#night-light)

[View animation code](../../hype/motion/more.js#L1145) · [Study data](../../skills/motion-studies/studies.json)
