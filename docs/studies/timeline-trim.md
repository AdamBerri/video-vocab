[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 083

# Timeline trim

Trim both ends of a clip and close the gap on the timeline.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/timeline-trim.webp">
  <img src="../art/loops/timeline-trim.webp" width="640" alt="Trim both ends of a clip and close the gap on the timeline.">
</picture>

**Trim length** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `timeline-trim`

[← Upload complete](upload-confirm.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Version scrub →](version-scrub.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | Two handles frame one long clip. |
| 1.548 s | 37 | Each handle pulls inward, dimming the unused frames. |
| 2.844 s | 68 | The kept footage slides left to meet the previous clip. |

## Try this direction

> Place a strip of illustrated frames on an editing timeline. Pull the handles inward, dim the outlying frames and remove them. Slide the remaining strip into contact with the first clip.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#timeline-trim?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show timeline-trim and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview timeline-trim --seconds 3.6 --level 60 --beat 2 --out timeline-trim.html
~~~

</details>

**Related studies** &nbsp; [Version scrub](version-scrub.md) · [Inbox zero](inbox-zero.md) · [Command palette](command-palette.md) · [Live filter](search-filter.md)

[View animation code](../../hype/motion/scenes/workflows.js#L385) · [Study data](../../skills/motion-studies/studies.json)
