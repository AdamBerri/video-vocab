[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 176

# Motion trails

Leave a fading trace that shows the direction and speed of a move.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/motion-trail.webp">
  <img src="../art/loops/motion-trail.webp" width="640" alt="Leave a fading trace that shows the direction and speed of a move.">
</picture>

**Persistence** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `motion-trail`

[← Time slice](time-slice.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Particle breakup →](particle-breakup.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The bright end is the newest position. |
| 1.584 s | 38 | A tight curve packs successive marks closer together. |
| 2.880 s | 69 | The older positions fade to the background. |

## Try this direction

> Move a luminous point along a smooth figure eight. Stamp its previous positions along the trajectory at equal time intervals. Shrink and dim the oldest stamps first.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#motion-trail?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show motion-trail and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview motion-trail --seconds 3.6 --level 60 --beat 2 --out motion-trail.html
~~~

</details>

**Related studies** &nbsp; [Particle breakup](particle-breakup.md) · [Light sweep](light-sweep.md) · [Pixel scatter](pixel-scatter.md) · [Polarity switch](polarity-switch.md)

[View animation code](../../hype/motion/draw.js#L256) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://www.youtube.com/watch?v=eB24MMeiz28) · [Linear · Light path](https://shipscenes.com/v/linear-loops-trigger-projects-cycles)
