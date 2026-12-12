[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 152

# Stepped motion

Compare continuous movement with a pose held for several frames.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/stepped-time.webp">
  <img src="../art/loops/stepped-time.webp" width="640" alt="Compare continuous movement with a pose held for several frames.">
</picture>

**Frame count** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `stepped-time`

[← Follow through](follow-through.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Stagger →](stagger.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Both objects leave their starting points. |
| 1.332 s | 32 | The lower object holds a pose while the upper one advances. |
| 2.592 s | 62 | The lower object jumps to catch up. |

## Try this direction

> Move two markers along parallel tracks with identical timing. Update the upper one every frame. Quantize the lower path into a few fixed poses and hold each until the next jump.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#stepped-time?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show stepped-time and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.332 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview stepped-time --seconds 3.6 --level 60 --beat 2 --out stepped-time.html
~~~

</details>

**Related studies** &nbsp; [Stagger](stagger.md) · [Elastic easing](elastic.md) · [Speed ramp](speed-ramp.md) · [Bounce](bounce.md)

[View animation code](../../hype/motion/more.js#L1057) · [Study data](../../skills/motion-studies/studies.json)
