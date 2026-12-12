[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 118

# Tracking burst

Move the letters of SPACE apart, keeping the A in the middle.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/tracking.webp">
  <img src="../art/loops/tracking.webp" width="640" alt="Move the letters of SPACE apart, keeping the A in the middle.">
</picture>

**Tracking** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `tracking`

[← Type cylinder](type-cylinder.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Typewriter →](typewriter-reveal.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | The five letters begin close together. |
| 1.728 s | 41 | Watch the S and E slide outward while the A stays still. |
| 2.988 s | 72 | The letters move back toward the A without shrinking. |

## Try this direction

> Set a short five-letter word on one baseline. Pin the middle character and increase the distance between every pair evenly. Let the letters return without changing their scale.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#tracking?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show tracking and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview tracking --seconds 3.6 --level 60 --beat 2 --out tracking.html
~~~

</details>

**Related studies** &nbsp; [Type cylinder](type-cylinder.md) · [Typewriter](typewriter-reveal.md) · [Outline echo](outline-echo.md) · [Kinetic type](kinetic-typography.md)

**Guided sets** &nbsp; [Give words a rhythm](../paths.md#flowing-type)

[View animation code](../../hype/motion/more.js#L1307) · [Study data](../../skills/motion-studies/studies.json)
