[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 038

# Billiard collision

Deflect a rolling ball as it transfers speed to a second ball.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/elastic-hit.webp">
  <img src="../art/loops/elastic-hit.webp" width="640" alt="Deflect a rolling ball as it transfers speed to a second ball.">
</picture>

**Impact angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `elastic-hit`

[← String pluck](pluck-string.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Hourglass →](hourglass.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | A white ball rolls right toward a stationary red ball. |
| 1.584 s | 38 | The white ball hits the lower edge of the red ball. |
| 2.772 s | 67 | The red ball moves up and right while the white ball rolls down and right. |

## Try this direction

> Roll a sphere into an identical stationary sphere on a smooth table. At contact transfer the component along the line between centers to the second sphere. Continue the first sphere along the tangent.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#elastic-hit?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show elastic-hit and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview elastic-hit --seconds 3.6 --level 60 --beat 2 --out elastic-hit.html
~~~

</details>

**Related studies** &nbsp; [Coupled springs](spring-chain.md) · [Hourglass](hourglass.md) · [Pendulum transfer](cradle.md) · [Gravity turn](orbit-slingshot.md)

**Guided sets** &nbsp; [Show cause and effect](../paths.md#cause-effect)

[View animation code](../../hype/motion/scenes/physics.js#L106) · [Study data](../../skills/motion-studies/studies.json)
