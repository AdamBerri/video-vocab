[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 129

# Comment pins

Leave a trail of numbered markers as a reviewer moves down a page.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/annotation-pins.webp">
  <img src="../art/loops/annotation-pins.webp" width="640" alt="Leave a trail of numbered markers as a reviewer moves down a page.">
</picture>

**Pin size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `annotation-pins`

[← Button to check](button-morph.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Stack to grid →](grid-fan.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | The first comment opens beside a selected line. |
| 1.404 s | 34 | A pin stays behind while the next comment opens. |
| 3.096 s | 74 | Three numbered pins mark the reviewed lines. |

## Try this direction

> Highlight the first line of a document and open a short annotation beside it. Collapse the note into a numbered pin. Repeat lower down without moving earlier markers.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#annotation-pins?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show annotation-pins and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.404 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview annotation-pins --seconds 3.6 --level 60 --beat 2 --out annotation-pins.html
~~~

</details>

**Related studies** &nbsp; [Shortlist](progressive-funnel.md) · [Stack to grid](grid-fan.md) · [Button to check](button-morph.md) · [Message merge](message-merge.md)

**Guided sets** &nbsp; [Guide a user gently](../paths.md#quiet-ui)

[View animation code](../../hype/motion/more.js#L1502) · [Study data](../../skills/motion-studies/studies.json)
