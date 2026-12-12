[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Physics](../catalog.md#physics) &nbsp; / &nbsp; 019

# Domino run

Tip the first tile and transfer the fall along a row.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/domino-run.webp">
  <img src="../art/loops/domino-run.webp" width="640" alt="Tip the first tile and transfer the fall along a row.">
</picture>

**Start delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `domino-run`

[← Water jet](jet-arc.md) &nbsp; · &nbsp; [All physics studies](../catalog.md#physics) &nbsp; · &nbsp; [String pluck →](pluck-string.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A red ball rolls toward the leftmost domino. |
| 1.656 s | 40 | The falling dominoes tilt to the right, knocking over the next upright one. |
| 2.880 s | 69 | The last domino lies flat on the floor. All the others lean on their neighbors. |

## Try this direction

> Line up identical standing tiles on a flat surface. Roll a small ball into the first. Start each next tilt at contact, accelerate it downward and settle the row into a staggered stack.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#domino-run?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show domino-run and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview domino-run --seconds 3.6 --level 60 --beat 2 --out domino-run.html
~~~

</details>

**Related studies** &nbsp; [Billiard collision](elastic-hit.md) · [String pluck](pluck-string.md) · [Coupled springs](spring-chain.md) · [Pendulum transfer](cradle.md)

**Guided sets** &nbsp; [Show cause and effect](../paths.md#cause-effect)

[View animation code](../../hype/motion/scenes/physics.js#L43) · [Study data](../../skills/motion-studies/studies.json)
