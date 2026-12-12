[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 182

# Rolling numerals

Roll three columns of numbers upward at different speeds.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/odometer.webp">
  <img src="../art/loops/odometer.webp" width="640" alt="Roll three columns of numbers upward at different speeds.">
</picture>

**Turns** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `odometer`

[← Letter cascade](per-character-animation.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Write on →](write-on.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | Three zeros start side by side in separate slots. |
| 1.512 s | 36 | Several numbers roll past on the right while just one turns on the left. |
| 2.844 s | 68 | The columns stop one after another, leaving a readable number. |

## Try this direction

> Set three large tabular digits in fixed vertical slots. Roll each column upward at a different rate, with the fastest on the right. Snap the last row into one line and hold.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#odometer?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show odometer and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview odometer --seconds 3.6 --level 60 --beat 2 --out odometer.html
~~~

</details>

**Related studies** &nbsp; [Write on](write-on.md) · [Line reveal](per-line-reveal.md) · [Text knockout](text-knock-out.md) · [Type cylinder](type-cylinder.md)

[View animation code](../../hype/motion/draw.js#L377) · [Study data](../../skills/motion-studies/studies.json) · [Motion · Countdown to zero](https://shipscenes.com/v/motion-claude-code-video-editing) · [Firecrawl · Counting into the offer](https://shipscenes.com/v/firecrawl-free-search-firecrawl-local)
