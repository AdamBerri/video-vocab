[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 044

# Code change

Highlight the removed line in red and the new code in green in the same file.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/diff-view.webp">
  <img src="../art/loops/diff-view.webp" width="640" alt="Highlight the removed line in red and the new code in green in the same file.">
</picture>

**Line gap** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `diff-view`

[← Card handoff](kanban-drop.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Calendar snap →](calendar-snap.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A red mark singles out the old line. |
| 1.584 s | 38 | A green replacement slides in below it. |
| 2.880 s | 69 | The old line disappears and the file closes the gap. |

## Try this direction

> Start with a short function in an editor. Mark one line for removal and introduce its replacement directly underneath in green. Withdraw the old line and renumber the remaining lines.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#diff-view?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show diff-view and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview diff-view --seconds 3.6 --level 60 --beat 2 --out diff-view.html
~~~

</details>

**Related studies** &nbsp; [Split takeover](split-compare.md) · [Calendar snap](calendar-snap.md) · [Thumbnail to detail](shared-element.md) · [Live cursors](multiplayer.md)

**Guided sets** &nbsp; [Compare two versions](../paths.md#two-versions)

[View animation code](../../hype/motion/scenes/workflows.js#L238) · [Study data](../../skills/motion-studies/studies.json)
