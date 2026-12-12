[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 073

# Upload complete

Turn a file dropped into a target into a completed upload.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/upload-confirm.webp">
  <img src="../art/loops/upload-confirm.webp" width="640" alt="Turn a file dropped into a target into a completed upload.">
</picture>

**Fill speed** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `upload-confirm`

[← Live cursors](multiplayer.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Timeline trim →](timeline-trim.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A file rises above the dashed target. |
| 1.548 s | 37 | The file drops in and a progress bar starts filling. |
| 2.844 s | 68 | A check replaces the bar once it reaches the end. |

## Try this direction

> Carry a file into a dashed upload target. Compress the target into a row, fill its progress track from the left and wait for full coverage before showing the completed state.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#upload-confirm?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show upload-confirm and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview upload-confirm --seconds 3.6 --level 60 --beat 2 --out upload-confirm.html
~~~

</details>

**Related studies** &nbsp; [Command palette](command-palette.md) · [Timeline trim](timeline-trim.md) · [Live filter](search-filter.md) · [Version scrub](version-scrub.md)

**Guided sets** &nbsp; [Demo a new feature](../paths.md#app-walkthrough)

[View animation code](../../hype/motion/scenes/workflows.js#L334) · [Study data](../../skills/motion-studies/studies.json)
