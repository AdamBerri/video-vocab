[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 020

# Match on action

Carry a moving subject across a hard cut without breaking its path.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/match-action.webp">
  <img src="../art/loops/match-action.webp" width="640" alt="Carry a moving subject across a hard cut without breaking its path.">
</picture>

**Cut point** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `match-action`

[← Split takeover](split-compare.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Film burn →](film-burn.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | An orange ball starts a left-to-right arc. |
| 1.800 s | 43 | The setting changes while the ball continues at the same speed. |
| 2.808 s | 67 | The ball completes its arc in the second scene. |

## Try this direction

> Make one object travel left to right on a readable arc. Cut from the first set to the second in mid flight. Match the object's position and velocity across the cut and let it land in the new setting.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#match-action?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show match-action and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview match-action --seconds 3.6 --level 60 --beat 2 --out match-action.html
~~~

</details>

**Related studies** &nbsp; [Jump sequence](jump-sequence.md) · [Film burn](film-burn.md) · [Film advance](film-advance.md) · [Slice relay](slice-relay.md)

**Guided sets** &nbsp; [Cut on the beat](../paths.md#rhythm)

[View animation code](../../hype/motion/scenes/cuts.js#L60) · [Study data](../../skills/motion-studies/studies.json)
