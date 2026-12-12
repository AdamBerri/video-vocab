[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 027

# Moiré drift

Overlay two fine gratings to produce much larger traveling bands.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/moire.webp">
  <img src="../art/loops/moire.webp" width="640" alt="Overlay two fine gratings to produce much larger traveling bands.">
</picture>

**Pitch offset** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `moire`

[← Kaleidoscope](kaleidoscope.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Bokeh pull →](bokeh.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Two layers of closely spaced lines overlap. |
| 1.584 s | 38 | A slight turn creates broad diagonal bands across the surface. |
| 2.736 s | 66 | The bands fan outward as the two grids line up again. |

## Try this direction

> Overlay two black line screens on ivory. Rotate one screen by a few degrees while shifting it sideways. Let broad dark waves move across the fine lines and finish near alignment.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#moire?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show moire and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview moire --seconds 3.6 --level 60 --beat 2 --out moire.html
~~~

</details>

**Related studies** &nbsp; [Bokeh pull](bokeh.md) · [Long exposure](long-exposure.md) · [Blind shadows](blind-shadow.md) · [Waterline](waterline.md)

[View animation code](../../hype/motion/scenes/optics.js#L90) · [Study data](../../skills/motion-studies/studies.json)
