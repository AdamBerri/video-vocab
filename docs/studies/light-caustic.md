[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 092

# Glass caustic

Gather scattered rays into a moving patch of intense light.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/light-caustic.webp">
  <img src="../art/loops/light-caustic.webp" width="640" alt="Gather scattered rays into a moving patch of intense light.">
</picture>

**Focus radius** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `light-caustic`

[← Anamorphic type](anamorphic.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Iris pull →](iris-pull.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A fan of fine beams enters a round piece of glass. |
| 1.548 s | 37 | The beams bend toward a narrow bright zone on the far side. |
| 2.844 s | 68 | The spot shifts as the glass moves through the beam. |

## Try this direction

> Send evenly spaced rays through a transparent round lens. Bend them toward a common point just beyond the glass. Move the lens slowly sideways and follow the bright concentration across the dark field.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#light-caustic?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show light-caustic and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview light-caustic --seconds 3.6 --level 60 --beat 2 --out light-caustic.html
~~~

</details>

**Related studies** &nbsp; [Iris pull](iris-pull.md) · [Kaleidoscope](kaleidoscope.md) · [Moiré drift](moire.md) · [Bokeh pull](bokeh.md)

[View animation code](../../hype/motion/scenes/optics.js#L321) · [Study data](../../skills/motion-studies/studies.json)
