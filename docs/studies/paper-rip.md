[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Materials](../catalog.md#materials) &nbsp; / &nbsp; 002

# Paper tear

Split a printed sheet along an uneven edge to uncover a second layer.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/paper-rip.webp">
  <img src="../art/loops/paper-rip.webp" width="640" alt="Split a printed sheet along an uneven edge to uncover a second layer.">
</picture>

**Roughness** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `paper-rip`

[← Clay press](clay-press.md) &nbsp; · &nbsp; [All materials studies](../catalog.md#materials) &nbsp; · &nbsp; [Sand drawing →](sand-trace.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.648 s | 16 | A notch opens near the top of the page. |
| 1.512 s | 36 | The torn edges separate, exposing the color below. |
| 2.808 s | 67 | The two pieces slide clear of the word underneath. |

## Try this direction

> Rip a poster vertically from its top edge. Match the irregular boundaries on the two pieces, leave a narrow strip of torn white fiber and pull them apart to uncover the title.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#paper-rip?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show paper-rip and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview paper-rip --seconds 3.6 --level 60 --beat 2 --out paper-rip.html
~~~

</details>

**Related studies** &nbsp; [Color ripple](radial-color-wipe.md) · [Halftone](halftone.md) · [Page curl](page-curl.md) · [Sand drawing](sand-trace.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Hide a scene change](../paths.md#reveal-by-mask) · [Give a graphic a print texture](../paths.md#analog-print) · [Give an edit an analog feel](../paths.md#analog-cut)

[View animation code](../../hype/motion/scenes/materials.js#L502) · [Study data](../../skills/motion-studies/studies.json)
