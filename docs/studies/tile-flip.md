[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 132

# Tile flip

Change scenes with a diagonal wave of rotating tiles.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/tile-flip.webp">
  <img src="../art/loops/tile-flip.webp" width="640" alt="Change scenes with a diagonal wave of rotating tiles.">
</picture>

**Wave delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `tile-flip`

[← Page curl](page-curl.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Ink spread →](ink-spill.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | A corner of the first design starts to flip. |
| 1.620 s | 39 | The wave crosses the middle of the grid. |
| 2.844 s | 68 | The last tiles join up to form the second design. |

## Try this direction

> Divide two designs into matching square cells. Rotate each tile around its vertical center, switching the artwork when it turns edge-on. Advance diagonally across the grid.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#tile-flip?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show tile-flip and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview tile-flip --seconds 3.6 --level 60 --beat 2 --out tile-flip.html
~~~

</details>

**Related studies** &nbsp; [Ink spread](ink-spill.md) · [Through the O](type-portal.md) · [Whip pan](whip-pan-transition.md) · [Foreground wipe](foreground-wipe.md)

[View animation code](../../hype/motion/more.js#L908) · [Study data](../../skills/motion-studies/studies.json)
