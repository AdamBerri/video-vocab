[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 117

# Accordion fold

Compress a striped sheet along alternating creases.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/accordion.webp">
  <img src="../art/loops/accordion.webp" width="640" alt="Compress a striped sheet along alternating creases.">
</picture>

**Fold depth** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `accordion`

[← Ribbon knot](ribbon-knot.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Liquid union →](metaballs.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.216 s | 5 | The sheet opens into a broad strip. |
| 1.044 s | 25 | Neighboring panels tilt in opposite directions. |
| 1.944 s | 47 | The exposed width shrinks as the folds deepen. |

## Try this direction

> Score a rectangular sheet into equal panels. Fold alternate hinges forward and backward. Keep each panel the same physical width and darken the faces turned away from the light.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#accordion?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show accordion and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.044 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview accordion --seconds 3.6 --level 60 --beat 2 --out accordion.html
~~~

</details>

**Related studies** &nbsp; [Liquid union](metaballs.md) · [Radial bloom](bloom.md) · [Squircle](supershape.md) · [Möbius strip](mobius.md)

[View animation code](../../hype/motion/more.js#L423) · [Study data](../../skills/motion-studies/studies.json)
