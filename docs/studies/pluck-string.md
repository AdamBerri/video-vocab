[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 029

# String pluck

Release a stretched string and send waves toward its fixed ends.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/pluck-string.webp">
  <img src="../art/loops/pluck-string.webp" width="640" alt="Release a stretched string and send waves toward its fixed ends.">
</picture>

**Tension** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `pluck-string`

[← Domino run](domino-run.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Billiard collision →](elastic-hit.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A single point pulls the string out of line. |
| 1.044 s | 25 | The released bend splits into two traveling waves. |
| 2.988 s | 72 | The reflections shrink while both ends stay pinned. |

## Try this direction

> Fix a string at both ends and pull it upward at one point. Release it suddenly. Reflect the traveling bends off both ends and gradually reduce their amplitude until the string settles.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#pluck-string?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show pluck-string and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.044 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview pluck-string --seconds 3.6 --level 60 --beat 2 --out pluck-string.html
~~~

</details>

**Related studies** &nbsp; [Billiard collision](elastic-hit.md) · [Hourglass](hourglass.md) · [Gravity turn](orbit-slingshot.md) · [Coupled springs](spring-chain.md)

[View animation code](../../hype/motion/scenes/physics.js#L79) · [Study data](../../skills/motion-studies/studies.json)
