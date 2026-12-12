[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 070

# Branch growth

Grow a branching silhouette one generation at a time.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/branch-growth.webp">
  <img src="../art/loops/branch-growth.webp" width="640" alt="Grow a branching silhouette one generation at a time.">
</picture>

**Branch angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `branch-growth`

[← Dune mesh](dune-mesh.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Pendulum plot →](pendulum-plot.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A central stem grows upward from the base. |
| 1.548 s | 37 | Two forks split into four thinner branches. |
| 2.916 s | 70 | The smallest twigs finish and bright buds open at the ends. |

## Try this direction

> Draw a trunk from the bottom of the shot. Split each tip into two shorter branches after it stops. Repeat with narrower strokes and finish with a tiny colored bud at every outer tip.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#branch-growth?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show branch-growth and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview branch-growth --seconds 3.6 --level 60 --beat 2 --out branch-growth.html
~~~

</details>

**Related studies** &nbsp; [Pendulum plot](pendulum-plot.md) · [Infinite rooms](recursive-door.md) · [Ribbon current](woven-noise.md) · [Harmonic orb](harmonic-orb.md)

[View animation code](../../hype/motion/scenes/generative.js#L281) · [Study data](../../skills/motion-studies/studies.json)
