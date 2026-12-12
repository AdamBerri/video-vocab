[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 104

# Water jet

Bend a stream of droplets into an arc under gravity.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/jet-arc.webp">
  <img src="../art/loops/jet-arc.webp" width="640" alt="Bend a stream of droplets into an arc under gravity.">
</picture>

**Launch angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `jet-arc`

[← Pinned cloth](cloth-pin.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [Domino run →](domino-run.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The first drops leave a nozzle together. |
| 1.656 s | 40 | They slow at the top of the arc, then fall toward a tray. |
| 2.736 s | 66 | The stream lands and small droplets bounce away from the impact. |

## Try this direction

> Send a narrow stream of water from a fixed nozzle. Keep the horizontal speed steady as gravity bends the stream downward. Break the landing into smaller droplets that fall back onto the tray.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#jet-arc?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show jet-arc and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview jet-arc --seconds 3.6 --level 60 --beat 2 --out jet-arc.html
~~~

</details>

**Related studies** &nbsp; [Domino run](domino-run.md) · [Billiard collision](elastic-hit.md) · [String pluck](pluck-string.md) · [Coupled springs](spring-chain.md)

**Guided sets** &nbsp; [Show cause and effect](../paths.md#cause-effect)

[View animation code](../../hype/motion/scenes/physics.js#L314) · [Study data](../../skills/motion-studies/studies.json)
