[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 005

# Kinetic type

Make the words carry the beat with a sequence of hard stops.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/kinetic-typography.webp">
  <img src="../art/loops/kinetic-typography.webp" width="640" alt="Make the words carry the beat with a sequence of hard stops.">
</picture>

**Travel** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `kinetic-typography`

[← Outline echo](outline-echo.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Letter cascade →](per-character-animation.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The first word holds long enough to read. |
| 1.044 s | 25 | A second word shoves the first one out of frame. |
| 2.736 s | 66 | The last word gets the longest hold. |

## Try this direction

> Set the copy in heavy upright capitals. Move one word at a time up through a fixed mask, each word pushing the previous one out. Hold the final word for an extra beat.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#kinetic-typography?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show kinetic-typography and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.044 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview kinetic-typography --seconds 3.6 --level 60 --beat 2 --out kinetic-typography.html
~~~

</details>

**Related studies** &nbsp; [Whip pan](whip-pan-transition.md) · [Letter cascade](per-character-animation.md) · [Impact frame](impact-frame.md) · [Rolling numerals](odometer.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Open with impact](../paths.md#first-second)

[View animation code](../../hype/motion/draw.js#L219) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-1) · [Notion · Waveform to wordmark](https://shipscenes.com/v/notion-notetaker-introducing-capture-every-idea-decision) · [Anthropic · Inline product chips](https://shipscenes.com/v/anthropic-claude-decks-docs-designs-in-chat)
