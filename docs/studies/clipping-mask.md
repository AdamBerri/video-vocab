[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 184

# Shape mask

Reveal the next scene through a growing circular window.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/clipping-mask.webp">
  <img src="../art/loops/clipping-mask.webp" width="640" alt="Reveal the next scene through a growing circular window.">
</picture>

**Aperture** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `clipping-mask`

[← Foreground wipe](foreground-wipe.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Graphic match →](graphic-match-cut.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A small opening appears in the field. |
| 1.548 s | 37 | The next image is visible only inside the circle. |
| 2.880 s | 69 | The edge has expanded beyond the frame. |

## Try this direction

> Open a circular aperture over a contrasting scene. Hold both compositions still. Expand only the mask until its edge passes the last corner, then hold the new image.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#clipping-mask?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show clipping-mask and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview clipping-mask --seconds 3.6 --level 60 --beat 2 --out clipping-mask.html
~~~

</details>

**Related studies** &nbsp; [Graphic match](graphic-match-cut.md) · [Push](push-transition.md) · [Venetian blinds](shutters.md) · [Page curl](page-curl.md)

[View animation code](../../hype/motion/draw.js#L274) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://helpx.adobe.com/photoshop/desktop/create-masks/layer-masks/create-and-manage-clipping-masks.html) · [ElevenLabs · Logo as aperture](https://shipscenes.com/v/elevenlabs-instant-soundtracks-let-elevate-any-video-music)
