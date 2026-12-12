[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Materials](../catalog.md#materials) &nbsp; / &nbsp; 078

# Clay press

Flatten a soft ball into a puck under a moving plate.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/clay-press.webp">
  <img src="../art/loops/clay-press.webp" width="640" alt="Flatten a soft ball into a puck under a moving plate.">
</picture>

**Compression** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `clay-press`

[← Liquid metal](liquid-metal.md) &nbsp; · &nbsp; [All materials studies](../catalog.md#materials) &nbsp; · &nbsp; [Paper tear →](paper-rip.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The plate approaches a round lump of clay. |
| 1.800 s | 43 | The clay spreads sideways as the plate presses down. |
| 2.844 s | 68 | The top plate lifts and the clay slowly recovers its height. |

## Try this direction

> Lower a steel plate onto a colored ball of clay. Lock the contact with the floor and increase the width as height decreases. Lift the plate before the clay springs back.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#clay-press?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show clay-press and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview clay-press --seconds 3.6 --level 60 --beat 2 --out clay-press.html
~~~

</details>

**Related studies** &nbsp; [Anticipation](anticipation.md) · [Paper tear](paper-rip.md) · [Bounce](bounce.md) · [Sand drawing](sand-trace.md)

**Guided sets** &nbsp; [Give a landing weight](../paths.md#soft-landing)

[View animation code](../../hype/motion/scenes/materials.js#L441) · [Study data](../../skills/motion-studies/studies.json)
