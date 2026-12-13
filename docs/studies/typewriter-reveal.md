[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 127

# Typewriter

Type out a sentence one character at a time behind a moving caret.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/typewriter-reveal.webp">
  <img src="../art/loops/typewriter-reveal.webp" width="640" alt="Type out a sentence one character at a time behind a moving caret.">
</picture>

**Cadence** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `typewriter-reveal`

[← Tracking burst](tracking.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Outline echo →](outline-echo.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The first characters appear beside the cursor. |
| 1.548 s | 37 | The caret advances across the line. |
| 2.808 s | 67 | The complete phrase holds with the caret at its end. |

## Try this direction

> Type a short command in monospace on a dark field. Advance the caret by one fixed character width per key. Pause on the complete line before erasing from the end.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#typewriter-reveal?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show typewriter-reveal and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview typewriter-reveal --seconds 3.6 --level 60 --beat 2 --out typewriter-reveal.html
~~~

</details>

**Related studies** &nbsp; [Outline echo](outline-echo.md) · [Letter cascade](per-character-animation.md) · [Kinetic type](kinetic-typography.md) · [Tracking burst](tracking.md)

**Guided sets** &nbsp; [Give words a rhythm](../paths.md#flowing-type)

[View animation code](../../hype/motion/more.js#L1313) · [Study data](../../skills/motion-studies/studies.json) · [Notion · Waveform to wordmark](https://shipscenes.com/v/notion-notetaker-introducing-capture-every-idea-decision) · [Clerk · Stop a tool list on a single caret](https://shipscenes.com/v/clerk-where-going-we-dont-need-dashboards)
