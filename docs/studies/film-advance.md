[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 039

# Film advance

Jump to the next shot by pulling a film strip up exactly one frame.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/film-advance.webp">
  <img src="../art/loops/film-advance.webp" width="640" alt="Jump to the next shot by pulling a film strip up exactly one frame.">
</picture>

**Gate bounce** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `film-advance`

[← Film burn](film-burn.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Slice relay →](slice-relay.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A frame sits between two rows of perforations. |
| 1.584 s | 38 | A black divider crosses as the next image rises. |
| 2.664 s | 64 | The strip overshoots and settles with the new image centered. |

## Try this direction

> Frame a vertical film strip with sprocket holes at the sides. Advance exactly one image in a quick pull. Let the new frame jiggle vertically once and settle between the same guides.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#film-advance?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show film-advance and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview film-advance --seconds 3.6 --level 60 --beat 2 --out film-advance.html
~~~

</details>

**Related studies** &nbsp; [Slice relay](slice-relay.md) · [Paper tear](paper-rip.md) · [Freeze poster](freeze-poster.md) · [Page curl](page-curl.md)

**Guided sets** &nbsp; [Cut on the beat](../paths.md#rhythm) · [Give an edit an analog feel](../paths.md#analog-cut)

[View animation code](../../hype/motion/scenes/cuts.js#L117) · [Study data](../../skills/motion-studies/studies.json)
