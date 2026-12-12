[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 172

# Thumbnail to detail

Keep an image in view as it expands from a row into a detail page.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/shared-element.webp">
  <img src="../art/loops/shared-element.webp" width="640" alt="Keep an image in view as it expands from a row into a detail page.">
</picture>

**Lift** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `shared-element`

[← Color ripple](radial-color-wipe.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Cursor lens →](cursor-magnifier.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The small cover sits inside a list. |
| 1.512 s | 36 | The selected image grows while the row slips away. |
| 2.628 s | 63 | The cover anchors a larger detail view. |

## Try this direction

> Select a cover in a list. Animate its bounds directly into the hero image of a detail page. Keep the artwork continuous and reveal the new text only as the cover lands.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#shared-element?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show shared-element and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview shared-element --seconds 3.6 --level 60 --beat 2 --out shared-element.html
~~~

</details>

**Related studies** &nbsp; [Cursor lens](cursor-magnifier.md) · [Version scrub](version-scrub.md) · [Comment pins](annotation-pins.md) · [Code change](diff-view.md)

**Guided sets** &nbsp; [Guide a user gently](../paths.md#quiet-ui) · [Compare two versions](../paths.md#two-versions)

[View animation code](../../hype/motion/more.js#L1686) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://m3.material.io/blog/android-material-motion) · [Granola · Keycap typography](https://shipscenes.com/v/granola-does-voice-typing) · [Anthropic · Notification to conversation](https://shipscenes.com/v/anthropic-opening-research-preview-claude-duet-new-app)
