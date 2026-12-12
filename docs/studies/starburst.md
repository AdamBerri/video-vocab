[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 125

# Starburst

Send sparks flying from a single point at different speeds.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/starburst.webp">
  <img src="../art/loops/starburst.webp" width="640" alt="Send sparks flying from a single point at different speeds.">
</picture>

**Reach** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `starburst`

[← Magnetic type](magnetic-type.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Flow field →](current-field.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A bright cluster gathers at the center. |
| 1.152 s | 28 | Fast sparks stretch beyond the slower ones. |
| 2.376 s | 57 | The outer streaks fade as the burst expands. |

## Try this direction

> Start with a tight cluster of light. Throw several hundred sparks radially outward. Decelerate the long trails and let their tips dim at different times while the camera holds.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#starburst?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show starburst and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.152 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview starburst --seconds 3.6 --level 60 --beat 2 --out starburst.html
~~~

</details>

**Related studies** &nbsp; [Flow field](current-field.md) · [Depth drift](snow-globe.md) · [Constellation](constellation.md) · [Particle fountain](fountain.md)

[View animation code](../../hype/motion/more.js#L239) · [Study data](../../skills/motion-studies/studies.json)
