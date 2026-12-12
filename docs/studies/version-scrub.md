[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 091

# Version scrub

Scrub between two revisions with a movable divider.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/version-scrub.webp">
  <img src="../art/loops/version-scrub.webp" width="640" alt="Scrub between two revisions with a movable divider.">
</picture>

**Wipe width** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `version-scrub`

[← Timeline trim](timeline-trim.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Inbox zero →](inbox-zero.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A narrow strip of the new design appears on the left. |
| 1.692 s | 41 | The divider crosses the middle of the unchanged layout. |
| 2.844 s | 68 | The new version fills the preview while the old one recedes. |

## Try this direction

> Align two versions of a poster exactly. Push a vertical comparison handle from left to right to reveal the new treatment. Keep the common title pinned to the same location throughout.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#version-scrub?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show version-scrub and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview version-scrub --seconds 3.6 --level 60 --beat 2 --out version-scrub.html
~~~

</details>

**Related studies** &nbsp; [Code change](diff-view.md) · [Inbox zero](inbox-zero.md) · [Split takeover](split-compare.md) · [Command palette](command-palette.md)

**Guided sets** &nbsp; [Compare two versions](../paths.md#two-versions)

[View animation code](../../hype/motion/scenes/workflows.js#L446) · [Study data](../../skills/motion-studies/studies.json)
