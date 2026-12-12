[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 124

# Pendulum wave

Let a row of pendulums drift out of sync and meet again.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/pendulum-wave.webp">
  <img src="../art/loops/pendulum-wave.webp" width="640" alt="Let a row of pendulums drift out of sync and meet again.">
</picture>

**Phase spread** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `pendulum-wave`

[← Anticipation](anticipation.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Impact frame →](impact-frame.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.144 s | 3 | The weights start almost in line. |
| 1.512 s | 36 | The neighboring swings form a traveling wave. |
| 3.348 s | 80 | The wave unwinds into a single row. |

## Try this direction

> Suspend a row of polished beads on fine strings. Begin the swings together, vary the phase gradually along the row and bring the phases back together at the loop boundary.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#pendulum-wave?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show pendulum-wave and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview pendulum-wave --seconds 3.6 --level 60 --beat 2 --out pendulum-wave.html
~~~

</details>

**Related studies** &nbsp; [Impact frame](impact-frame.md) · [Follow through](follow-through.md) · [Stepped motion](stepped-time.md) · [Stagger](stagger.md)

[View animation code](../../hype/motion/more.js#L996) · [Study data](../../skills/motion-studies/studies.json)
