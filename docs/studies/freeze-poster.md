[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 067

# Freeze poster

Stop an object mid-flight and turn the frozen pose into a title card.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/freeze-poster.webp">
  <img src="../art/loops/freeze-poster.webp" width="640" alt="Stop an object mid-flight and turn the frozen pose into a title card.">
</picture>

**Hold time** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `freeze-poster`

[← Smash cut](smash-cut.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Jump sequence →](jump-sequence.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The subject crosses the first part of the frame. |
| 1.584 s | 38 | It freezes while a colored outline catches its silhouette. |
| 2.592 s | 62 | A title lands behind it before motion resumes. |

## Try this direction

> Move a bright object across the frame. Freeze at the peak of the arc, outline the silhouette and place a large title behind it. Drop the type and resume from the exact frozen pose.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#freeze-poster?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show freeze-poster and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview freeze-poster --seconds 3.6 --level 60 --beat 2 --out freeze-poster.html
~~~

</details>

**Related studies** &nbsp; [Smash cut](smash-cut.md) · [Match on action](match-action.md) · [Jump sequence](jump-sequence.md) · [Crash zoom](zoom-in.md)

**Guided sets** &nbsp; [Make the first second count](../paths.md#punch-in) · [Cut on the beat](../paths.md#rhythm)

[View animation code](../../hype/motion/scenes/cuts.js#L173) · [Study data](../../skills/motion-studies/studies.json)
