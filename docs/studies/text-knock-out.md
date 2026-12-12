[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 200

# Text knockout

Use letters as windows onto a moving image.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/text-knock-out.webp">
  <img src="../art/loops/text-knock-out.webp" width="640" alt="Use letters as windows onto a moving image.">
</picture>

**Pattern speed** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `text-knock-out`

[← Line reveal](per-line-reveal.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Type cylinder →](type-cylinder.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | The word stays in one place. |
| 1.728 s | 41 | Moving bands are visible only inside the letterforms. |
| 2.988 s | 72 | The changing colors preserve the same outline. |

## Try this direction

> Cut FLOW out of a solid black matte. Slide a ribbon of blue, mint and pink behind the letters for three seconds. Repeat the color pattern at the loop boundary. Keep the outline of FLOW completely still.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#text-knock-out?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show text-knock-out and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview text-knock-out --seconds 3.6 --level 60 --beat 2 --out text-knock-out.html
~~~

</details>

**Related studies** &nbsp; [Type cylinder](type-cylinder.md) · [Tracking burst](tracking.md) · [Typewriter](typewriter-reveal.md) · [Outline echo](outline-echo.md)

[View animation code](../../hype/motion/draw.js#L565) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://helpx.adobe.com/after-effects/desktop/work-with-transparency-and-compositing/work-with-track-mattes-and-traveling-mattes/track-mattes-and-traveling-mattes.html)
