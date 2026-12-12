[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 121

# Pendulum transfer

Pass momentum through a row of touching spheres.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/cradle.webp">
  <img src="../art/loops/cradle.webp" width="640" alt="Pass momentum through a row of touching spheres.">
</picture>

**Swing angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `cradle`

[← Gimbal rings](gimbal.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Double helix →](double-helix.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.216 s | 5 | A weight swings down from the left. |
| 0.900 s | 22 | The five weights line up at contact. |
| 1.764 s | 42 | The far weight rises while the middle weights stay still. |

## Try this direction

> Suspend five equal metal spheres on parallel strings. Release the leftmost sphere. Transfer its motion to the rightmost one at contact and reverse the exchange on the return swing.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#cradle?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show cradle and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 0.900 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview cradle --seconds 3.6 --level 60 --beat 2 --out cradle.html
~~~

</details>

**Related studies** &nbsp; [Water jet](jet-arc.md) · [Double helix](double-helix.md) · [Domino run](domino-run.md) · [Nested cubes](nested-cubes.md)

**Guided sets** &nbsp; [Show cause and effect](../paths.md#cause-effect)

[View animation code](../../hype/motion/more.js#L671) · [Study data](../../skills/motion-studies/studies.json)
