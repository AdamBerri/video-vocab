[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 063

# Live cursors

Show two collaborators working on the same design.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/multiplayer.webp">
  <img src="../art/loops/multiplayer.webp" width="640" alt="Show two collaborators working on the same design.">
</picture>

**Pointer speed** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `multiplayer`

[← Calendar snap](calendar-snap.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Upload complete →](upload-confirm.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | Two labeled pointers enter a shared canvas. |
| 1.656 s | 40 | One moves a shape while the other changes the title. |
| 2.808 s | 67 | Both pointers stop and the updated design stays visible. |

## Try this direction

> Move two cursors with distinct names and colors across a design board. Have one drag a colored disk into place as the other selects and changes the copy. Park both pointers clear of the final artwork.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#multiplayer?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show multiplayer and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview multiplayer --seconds 3.6 --level 60 --beat 2 --out multiplayer.html
~~~

</details>

**Related studies** &nbsp; [Upload complete](upload-confirm.md) · [Timeline trim](timeline-trim.md) · [Version scrub](version-scrub.md) · [Inbox zero](inbox-zero.md)

[View animation code](../../hype/motion/scenes/workflows.js#L305) · [Study data](../../skills/motion-studies/studies.json)
