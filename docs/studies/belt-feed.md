[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 055

# Conveyor

Carry a row of objects around the end of a moving belt.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/belt-feed.webp">
  <img src="../art/loops/belt-feed.webp" width="640" alt="Carry a row of objects around the end of a moving belt.">
</picture>

**Spacing** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `belt-feed`

[← Slider crank](crank-slider.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Rack and pinion →](rack-pinion.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | An orange block travels right along the top of the belt. |
| 1.764 s | 42 | The orange block tilts sideways as it rounds the right wheel. |
| 2.808 s | 67 | The block moves left along the underside, upside down. |

## Try this direction

> Stretch a continuous belt over two equal wheels. Space bright markers along its surface and move them at constant speed. Keep each marker tangent as it rounds the rollers and returns underneath.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#belt-feed?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show belt-feed and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.764 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview belt-feed --seconds 3.6 --level 60 --beat 2 --out belt-feed.html
~~~

</details>

**Related studies** &nbsp; [Rack and pinion](rack-pinion.md) · [Counterweight](pulley.md) · [Click mechanism](click-pen.md) · [Folding bridge](fold-bridge.md)

[View animation code](../../hype/motion/scenes/mechanics.js#L181) · [Study data](../../skills/motion-studies/studies.json)
