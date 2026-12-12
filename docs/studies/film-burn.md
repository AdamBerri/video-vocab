[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Cuts](../catalog.md#cuts) &nbsp; / &nbsp; 030

# Film burn

Burn an uneven hole through one film frame to expose a different scene.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/film-burn.webp">
  <img src="../art/loops/film-burn.webp" width="640" alt="Burn an uneven hole through one film frame to expose a different scene.">
</picture>

**Heat** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `film-burn`

[← Match on action](match-action.md) &nbsp; · &nbsp; [All cuts studies](../catalog.md#cuts) &nbsp; · &nbsp; [Film advance →](film-advance.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A hot patch appears near a corner of the first shot. |
| 1.620 s | 39 | A bright ragged edge travels across both images. |
| 2.808 s | 67 | The last dark fleck clears to reveal the new shot. |

## Try this direction

> Start with one bright pinhole near the edge of a film frame. Expand it into an uneven orange rim with a white center. Expose the next shot through the hole and let the rim clear the picture.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#film-burn?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show film-burn and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.620 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview film-burn --seconds 3.6 --level 60 --beat 2 --out film-burn.html
~~~

</details>

**Related studies** &nbsp; [Film advance](film-advance.md) · [Paper tear](paper-rip.md) · [Slice relay](slice-relay.md) · [Page curl](page-curl.md)

**Guided sets** &nbsp; [Give an edit an analog feel](../paths.md#analog-cut)

[View animation code](../../hype/motion/scenes/cuts.js#L87) · [Study data](../../skills/motion-studies/studies.json)
