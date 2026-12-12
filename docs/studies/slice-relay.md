[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 047

# Slice relay

Pass a change of scene across the frame in staggered vertical strips.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/slice-relay.webp">
  <img src="../art/loops/slice-relay.webp" width="640" alt="Pass a change of scene across the frame in staggered vertical strips.">
</picture>

**Slice delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `slice-relay`

[← Film advance](film-advance.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Smash cut →](smash-cut.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | The first tall slice starts to slide up. |
| 1.656 s | 40 | Neighboring strips show different heights of both pictures. |
| 2.808 s | 67 | The last slice joins the new image without a seam. |

## Try this direction

> Split two aligned pictures into matching thin columns. Replace the columns from the left in a short stagger, sliding the old strip upward directly ahead of the new one. End on one continuous picture.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#slice-relay?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show slice-relay and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview slice-relay --seconds 3.6 --level 60 --beat 2 --out slice-relay.html
~~~

</details>

**Related studies** &nbsp; [Freeze poster](freeze-poster.md) · [Smash cut](smash-cut.md) · [Match on action](match-action.md) · [Jump sequence](jump-sequence.md)

**Guided sets** &nbsp; [Cut on the beat](../paths.md#rhythm)

[View animation code](../../hype/motion/scenes/cuts.js#L134) · [Study data](../../skills/motion-studies/studies.json)
