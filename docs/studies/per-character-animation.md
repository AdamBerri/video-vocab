[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 178

# Letter cascade

Reveal WAVES one letter at a time, from left to right.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/per-character-animation.webp">
  <img src="../art/loops/per-character-animation.webp" width="640" alt="Reveal WAVES one letter at a time, from left to right.">
</picture>

**Spacing** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `per-character-animation`

[← Kinetic type](kinetic-typography.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Rolling numerals →](odometer.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | The W rises from below the invisible line. |
| 1.296 s | 31 | The A has cleared the line while the S is still hidden. |
| 2.628 s | 63 | The five letters settle into a single word. |

## Try this direction

> Reveal a single bold word from below a clipping line. Offset the letters from left to right and let each rise slightly past its baseline before settling. Keep the final word still.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#per-character-animation?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show per-character-animation and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.296 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview per-character-animation --seconds 3.6 --level 60 --beat 2 --out per-character-animation.html
~~~

</details>

**Related studies** &nbsp; [Tracking burst](tracking.md) · [Rolling numerals](odometer.md) · [Type cylinder](type-cylinder.md) · [Write on](write-on.md)

**Guided sets** &nbsp; [Give words a rhythm](../paths.md#flowing-type)

[View animation code](../../hype/motion/draw.js#L310) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html) · [tldraw · Character lettering](https://shipscenes.com/v/tldraw-flash-animate-hand-drawn-ideas-on-canvas)
