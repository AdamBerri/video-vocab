[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 105

# Split takeover

Let a second scene enter beside the first, pause and take over the frame.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/split-compare.webp">
  <img src="../art/loops/split-compare.webp" width="640" alt="Let a second scene enter beside the first, pause and take over the frame.">
</picture>

**Split point** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `split-compare`

[← Zoom through](zoom-cut.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Match on action →](match-action.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | One full-width graphic fills the shot. |
| 1.584 s | 38 | A second live graphic shares the frame across a clean seam. |
| 2.808 s | 67 | The second shot takes all the space and its subject centers itself. |

## Try this direction

> Introduce a second moving scene from the right. Resize both compositions around their own centers while the split pauses. Then collapse the first panel and center the second subject in the full frame.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#split-compare?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show split-compare and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview split-compare --seconds 3.6 --level 60 --beat 2 --out split-compare.html
~~~

</details>

**Related studies** &nbsp; [Thumbnail to detail](shared-element.md) · [Match on action](match-action.md) · [Version scrub](version-scrub.md) · [Film burn](film-burn.md)

**Guided sets** &nbsp; [Compare two versions](../paths.md#two-versions)

[View animation code](../../hype/motion/scenes/cuts.js#L303) · [Study data](../../skills/motion-studies/studies.json)
