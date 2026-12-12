[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 126

# Liquid union

Join two moving drops through a neck of liquid.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/metaballs.webp">
  <img src="../art/loops/metaballs.webp" width="640" alt="Join two moving drops through a neck of liquid.">
</picture>

**Attraction** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `metaballs`

[← Accordion fold](accordion.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Radial bloom →](bloom.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Two separate drops approach one another. |
| 1.044 s | 25 | A narrow bridge begins to connect the surfaces. |
| 1.800 s | 43 | The two lobes merge into one rounded body. |

## Try this direction

> Move two glossy drops toward each other on a fixed axis. Stretch a thin liquid bridge between their nearest edges, widen it into one body, then pull them apart until it breaks.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#metaballs?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show metaballs and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.044 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview metaballs --seconds 3.6 --level 60 --beat 2 --out metaballs.html
~~~

</details>

**Related studies** &nbsp; [Radial bloom](bloom.md) · [Squircle](supershape.md) · [Möbius strip](mobius.md) · [Contour lines](contour-lines.md)

[View animation code](../../hype/motion/more.js#L443) · [Study data](../../skills/motion-studies/studies.json)
