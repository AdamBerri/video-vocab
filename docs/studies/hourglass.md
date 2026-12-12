[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 046

# Hourglass

Pour fine sand through a narrow neck from one chamber to the other.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/hourglass.webp">
  <img src="../art/loops/hourglass.webp" width="640" alt="Pour fine sand through a narrow neck from one chamber to the other.">
</picture>

**Flow rate** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `hourglass`

[← Billiard collision](elastic-hit.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Gravity turn →](orbit-slingshot.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A full upper cone releases the first grains. |
| 1.512 s | 36 | A thin stream feeds a growing mound below. |
| 2.844 s | 68 | Most of the sand rests in the lower bulb and the stream thins. |

## Try this direction

> Frame an hourglass from the front. Gradually lower the surface of the upper pile while grains accelerate through the opening. Raise a mound beneath the stream and let the last grains settle.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#hourglass?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show hourglass and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview hourglass --seconds 3.6 --level 60 --beat 2 --out hourglass.html
~~~

</details>

**Related studies** &nbsp; [Gravity turn](orbit-slingshot.md) · [Coupled springs](spring-chain.md) · [Buoyant rebound](buoyancy.md) · [Taut line](tether-ball.md)

[View animation code](../../hype/motion/scenes/physics.js#L138) · [Study data](../../skills/motion-studies/studies.json)
