[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 179

# Elastic easing

Travel beyond the destination, then settle in smaller and smaller swings.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/elastic.webp">
  <img src="../art/loops/elastic.webp" width="640" alt="Travel beyond the destination, then settle in smaller and smaller swings.">
</picture>

**Overshoot** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `elastic`

[← Stagger](stagger.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Speed ramp →](speed-ramp.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.216 s | 5 | The object starts far from its target. |
| 0.684 s | 16 | The first overshoot crosses the destination. |
| 2.556 s | 61 | Damping consumes the remaining energy. |

## Try this direction

> Slide a glossy object into place. Overshoot the end point once, bounce back with a shorter excursion, then use a damped spring to come to rest. Keep the camera still.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#elastic?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show elastic and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 0.684 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview elastic --seconds 3.6 --level 60 --beat 2 --out elastic.html
~~~

</details>

**Related studies** &nbsp; [Follow through](follow-through.md) · [Speed ramp](speed-ramp.md) · [Clay press](clay-press.md) · [Bounce](bounce.md)

**Guided sets** &nbsp; [Give a landing weight](../paths.md#soft-landing)

[View animation code](../../hype/motion/draw.js#L367) · [Study data](../../skills/motion-studies/studies.json)
