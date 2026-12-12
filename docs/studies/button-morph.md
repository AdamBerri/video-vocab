[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 010

# Button to check

Turn a submit button into a progress ring and a check mark.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/button-morph.webp">
  <img src="../art/loops/button-morph.webp" width="640" alt="Turn a submit button into a progress ring and a check mark.">
</picture>

**Corner radius** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `button-morph`

[← Cursor lens](cursor-magnifier.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Comment pins →](annotation-pins.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The button label fades as the sides move inward. |
| 1.548 s | 37 | A rotating arc replaces the text. |
| 2.772 s | 67 | A check draws across the completed circle. |

## Try this direction

> Collapse a wide submit button into a circle. Draw a progress arc around its edge. Replace the completed arc with a check drawn in two strokes, then return to the button.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#button-morph?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show button-morph and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview button-morph --seconds 3.6 --level 60 --beat 2 --out button-morph.html
~~~

</details>

**Related studies** &nbsp; [Thumbnail to detail](shared-element.md) · [Comment pins](annotation-pins.md) · [Cursor lens](cursor-magnifier.md) · [Stack to grid](grid-fan.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Guide a user gently](../paths.md#quiet-ui)

[View animation code](../../hype/motion/more.js#L1470) · [Study data](../../skills/motion-studies/studies.json)
