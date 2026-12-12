[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 085

# Taut line

Switch from free fall to a swing when a loose cord pulls tight.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/tether-ball.webp">
  <img src="../art/loops/tether-ball.webp" width="640" alt="Switch from free fall to a swing when a loose cord pulls tight.">
</picture>

**Rope length** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `tether-ball`

[← Buoyant rebound](buoyancy.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Pinned cloth →](cloth-pin.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A slack cord curves below its falling weight. |
| 1.512 s | 36 | The cord straightens and turns the falling weight into an arc. |
| 2.880 s | 69 | The weight slows as it climbs the opposite side. |

## Try this direction

> Pin one end of a slack cord. Release the weight on the other end and let it fall freely until the cord straightens. Preserve the sideways speed through the swing and ease into the high point.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#tether-ball?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show tether-ball and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview tether-ball --seconds 3.6 --level 60 --beat 2 --out tether-ball.html
~~~

</details>

**Related studies** &nbsp; [Pinned cloth](cloth-pin.md) · [Water jet](jet-arc.md) · [Domino run](domino-run.md) · [String pluck](pluck-string.md)

[View animation code](../../hype/motion/scenes/physics.js#L256) · [Study data](../../skills/motion-studies/studies.json)
