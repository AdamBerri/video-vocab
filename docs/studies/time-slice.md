[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 151

# Time slice

Show neighboring instants of the same movement in narrow slices.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/time-slice.webp">
  <img src="../art/loops/time-slice.webp" width="640" alt="Show neighboring instants of the same movement in narrow slices.">
</picture>

**Time offset** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `time-slice`

[← Channel split](channel-split.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Motion trails →](motion-trail.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The first slices lead the moving image. |
| 1.512 s | 36 | The time difference bends a straight object into a curve. |
| 2.628 s | 63 | The bend reverses as the object swings back. |

## Try this direction

> Divide the frame into fine vertical slices. Draw the same oscillating bar at a slightly later time in each successive slice. Preserve the stagger as the bar changes direction.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#time-slice?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show time-slice and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview time-slice --seconds 3.6 --level 60 --beat 2 --out time-slice.html
~~~

</details>

**Related studies** &nbsp; [Motion trails](motion-trail.md) · [Particle breakup](particle-breakup.md) · [Light sweep](light-sweep.md) · [Pixel scatter](pixel-scatter.md)

[View animation code](../../hype/motion/more.js#L1412) · [Study data](../../skills/motion-studies/studies.json)
