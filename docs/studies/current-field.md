[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 135

# Flow field

Watch rows of short dashes bend into a moving wave.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/current-field.webp">
  <img src="../art/loops/current-field.webp" width="640" alt="Watch rows of short dashes bend into a moving wave.">
</picture>

**Turbulence** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `current-field`

[← Starburst](starburst.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Depth drift →](snow-globe.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | Dashes in the same row point in similar directions. |
| 1.548 s | 37 | A high bend travels through the green rows. |
| 2.736 s | 66 | The dashes tilt the other way as the wave passes. |

## Try this direction

> Arrange 29 horizontal rows of short green dashes on dark teal. Push a crest from left to right over three seconds. Rotate each dash to line up with the local slope and keep the top and bottom rows level.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#current-field?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show current-field and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview current-field --seconds 3.6 --level 60 --beat 2 --out current-field.html
~~~

</details>

**Related studies** &nbsp; [Blind shadows](blind-shadow.md) · [Depth drift](snow-globe.md) · [Ribbon current](woven-noise.md) · [Constellation](constellation.md)

**Guided sets** &nbsp; [Fill a quiet background](../paths.md#ambient)

[View animation code](../../hype/motion/more.js#L263) · [Study data](../../skills/motion-studies/studies.json)
