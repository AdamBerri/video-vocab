[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 035

# Card handoff

Carry a task into the next column and make room before it lands.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/kanban-drop.webp">
  <img src="../art/loops/kanban-drop.webp" width="640" alt="Carry a task into the next column and make room before it lands.">
</picture>

**Arc height** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `kanban-drop`

[← Live filter](search-filter.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Code change →](diff-view.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The cursor takes hold of a task in the left column. |
| 1.584 s | 38 | The lifted card crosses the gap as a space opens on the right. |
| 2.808 s | 67 | The card settles flat in its new slot and the pointer leaves. |

## Try this direction

> Use two fixed columns of tasks. Lift the top task with a cursor. Move it in an arc to the other column, shift the destination cards out of its way and release it into the empty space.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#kanban-drop?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show kanban-drop and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview kanban-drop --seconds 3.6 --level 60 --beat 2 --out kanban-drop.html
~~~

</details>

**Related studies** &nbsp; [Upload complete](upload-confirm.md) · [Code change](diff-view.md) · [Command palette](command-palette.md) · [Calendar snap](calendar-snap.md)

**Guided sets** &nbsp; [Demo a new feature](../paths.md#app-walkthrough)

[View animation code](../../hype/motion/scenes/workflows.js#L210) · [Study data](../../skills/motion-studies/studies.json)
