[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 122

# Page curl

Roll a printed sheet off the next page.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/page-curl.webp">
  <img src="../art/loops/page-curl.webp" width="640" alt="Roll a printed sheet off the next page.">
</picture>

**Curl radius** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `page-curl`

[← Venetian blinds](shutters.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Tile flip →](tile-flip.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The right side of a poster begins to curl. |
| 1.692 s | 41 | A bright fold and its shadow travel across the page. |
| 2.880 s | 69 | The second print is exposed as the first one clears. |

## Try this direction

> Peel a poster from its right edge. Send a rolling fold to the left, with a bright paper back and a narrow shadow on the next page. Reveal the new print behind it.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#page-curl?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show page-curl and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview page-curl --seconds 3.6 --level 60 --beat 2 --out page-curl.html
~~~

</details>

**Related studies** &nbsp; [Paper tear](paper-rip.md) · [Light leak](light-leak.md) · [Tile flip](tile-flip.md) · [Halftone](halftone.md)

**Guided sets** &nbsp; [Give a graphic a print texture](../paths.md#analog-print) · [Give an edit an analog feel](../paths.md#analog-cut)

[View animation code](../../hype/motion/more.js#L933) · [Study data](../../skills/motion-studies/studies.json)
