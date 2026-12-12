[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 149

# Isometric rise

Raise a wave of solid columns from a tiled floor.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/isometric-rise.webp">
  <img src="../art/loops/isometric-rise.webp" width="640" alt="Raise a wave of solid columns from a tiled floor.">
</picture>

**Height** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `isometric-rise`

[← Nested cubes](nested-cubes.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Orbit →](revolution.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A ridge climbs through the first rows. |
| 1.692 s | 41 | The tallest blocks travel through the center. |
| 2.880 s | 69 | The trailing blocks recede into the floor. |

## Try this direction

> Arrange square columns on a diamond grid. Keep the camera fixed and raise successive diagonal rows into a rolling ridge. Shade the top and both sides differently.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#isometric-rise?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show isometric-rise and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview isometric-rise --seconds 3.6 --level 60 --beat 2 --out isometric-rise.html
~~~

</details>

**Related studies** &nbsp; [Orbit](revolution.md) · [Exploded view](exploded-view.md) · [Card fan](card-stack.md) · [Path following](motion-path.md)

[View animation code](../../hype/motion/more.js#L743) · [Study data](../../skills/motion-studies/studies.json)
