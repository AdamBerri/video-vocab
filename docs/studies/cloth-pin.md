[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 094

# Pinned cloth

Release the center of a net and let its corners carry the weight.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/cloth-pin.webp">
  <img src="../art/loops/cloth-pin.webp" width="640" alt="Release the center of a net and let its corners carry the weight.">
</picture>

**Sag** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `cloth-pin`

[← Taut line](tether-ball.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Water jet →](jet-arc.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A tight mesh hangs between four points. |
| 1.440 s | 35 | The middle descends and stretches the surrounding grid. |
| 2.772 s | 67 | The mesh rebounds lightly while the corners stay pinned. |

## Try this direction

> Suspend a square net by four corners. Release it from a flat plane, let the middle sag, then reduce the rebound over a few oscillations. Keep the supports stationary.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#cloth-pin?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show cloth-pin and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.440 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview cloth-pin --seconds 3.6 --level 60 --beat 2 --out cloth-pin.html
~~~

</details>

**Related studies** &nbsp; [Water jet](jet-arc.md) · [Domino run](domino-run.md) · [String pluck](pluck-string.md) · [Billiard collision](elastic-hit.md)

[View animation code](../../hype/motion/scenes/physics.js#L282) · [Study data](../../skills/motion-studies/studies.json)
