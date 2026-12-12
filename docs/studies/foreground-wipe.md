[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 180

# Foreground wipe

Use a passing surface to hide the moment two scenes trade places.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/foreground-wipe.webp">
  <img src="../art/loops/foreground-wipe.webp" width="640" alt="Use a passing surface to hide the moment two scenes trade places.">
</picture>

**Width** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `foreground-wipe`

[← Whip pan](whip-pan-transition.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Shape mask →](clipping-mask.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.648 s | 16 | The moving surface approaches from the left. |
| 1.800 s | 43 | The surface covers the frame as the scene changes. |
| 2.772 s | 67 | Its trailing edge uncovers the new composition. |

## Try this direction

> Sweep a ribbed panel very close to the lens. Change the underlying scene only while it is fully hidden. Keep the leading and trailing edges moving at the same speed.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#foreground-wipe?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show foreground-wipe and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview foreground-wipe --seconds 3.6 --level 60 --beat 2 --out foreground-wipe.html
~~~

</details>

**Related studies** &nbsp; [Through the O](type-portal.md) · [Shape mask](clipping-mask.md) · [Ink spread](ink-spill.md) · [Graphic match](graphic-match-cut.md)

**Guided sets** &nbsp; [Hide a scene change](../paths.md#reveal-by-mask)

[View animation code](../../hype/motion/draw.js#L272) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://howtofilmschool.com/dictionary/foreground-wipe/) · [Runway · Practical wipe](https://shipscenes.com/v/if-have-notes-runway-agent-has-it-handled)
