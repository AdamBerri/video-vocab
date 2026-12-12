[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 137

# Outline echo

Repeat thin contours behind a solid word to suggest depth.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/outline-echo.webp">
  <img src="../art/loops/outline-echo.webp" width="640" alt="Repeat thin contours behind a solid word to suggest depth.">
</picture>

**Echo depth** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `outline-echo`

[← Typewriter](typewriter-reveal.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Kinetic type →](kinetic-typography.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A few outlines separate from the face of the type. |
| 1.656 s | 40 | The copies form a deep stack of letterforms. |
| 2.844 s | 68 | The outlines slide back beneath the face. |

## Try this direction

> Place 17 thin outlines of ECHO behind a solid yellow word. Move each copy two pixels farther along a shared diagonal. Rotate that diagonal over one turn, bringing all the copies back together on the last beat.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#outline-echo?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show outline-echo and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview outline-echo --seconds 3.6 --level 60 --beat 2 --out outline-echo.html
~~~

</details>

**Related studies** &nbsp; [Letter cascade](per-character-animation.md) · [Waterline](waterline.md) · [Kinetic type](kinetic-typography.md) · [Tracking burst](tracking.md)

**Guided sets** &nbsp; [Give words a rhythm](../paths.md#flowing-type) · [Build a dimensional title](../paths.md#title-depth)

[View animation code](../../hype/motion/more.js#L1332) · [Study data](../../skills/motion-studies/studies.json)
