[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 198

# Polarity switch

Exchange foreground and background values along a moving seam.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/polarity-switch.webp">
  <img src="../art/loops/polarity-switch.webp" width="640" alt="Exchange foreground and background values along a moving seam.">
</picture>

**Wipe angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `polarity-switch`

[← Pixel scatter](pixel-scatter.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Signal tear →](signal-tear.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.540 s | 13 | Light letters sit on a dark field. |
| 1.800 s | 43 | The seam inverts only the area it has crossed. |
| 2.952 s | 71 | The entire design has reversed contrast. |

## Try this direction

> Set a bold word against a contrasting field. Advance one diagonal boundary through the frame. Swap the background and ink on the far side of the boundary without moving the word.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#polarity-switch?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show polarity-switch and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview polarity-switch --seconds 3.6 --level 60 --beat 2 --out polarity-switch.html
~~~

</details>

**Related studies** &nbsp; [Prism split](prism.md) · [Signal tear](signal-tear.md) · [Kaleidoscope](kaleidoscope.md) · [Water ripple](ripple.md)

**Guided sets** &nbsp; [Shift the color palette](../paths.md#color-play)

[View animation code](../../hype/motion/draw.js#L544) · [Study data](../../skills/motion-studies/studies.json) · [Stripe · Polarity cut](https://shipscenes.com/v/stripe-pay-instant-business-to-business-transfers) · [Motion · Countdown to zero](https://shipscenes.com/v/motion-claude-code-video-editing)
