[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 012

# Stack to grid

Deal a pile of cards into precise rows and columns.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/grid-fan.webp">
  <img src="../art/loops/grid-fan.webp" width="640" alt="Deal a pile of cards into precise rows and columns.">
</picture>

**Spacing** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `grid-fan`

[← Comment pins](annotation-pins.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Message merge →](message-merge.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A few card edges show beneath the top print. |
| 1.260 s | 30 | Each print peels away on its own path. |
| 2.448 s | 59 | The prints settle into a tidy grid. |

## Try this direction

> Start nine colored prints in a single overlapping pile. Slide the top prints toward their assigned cells first. Straighten their angles as they arrive and hold the finished contact sheet.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#grid-fan?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show grid-fan and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.260 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview grid-fan --seconds 3.6 --level 60 --beat 2 --out grid-fan.html
~~~

</details>

**Related studies** &nbsp; [Message merge](message-merge.md) · [Code to output](code-to-execution.md) · [Wave to words](speech-to-transcript.md) · [Shortlist](progressive-funnel.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights)

[View animation code](../../hype/motion/more.js#L1530) · [Study data](../../skills/motion-studies/studies.json)
