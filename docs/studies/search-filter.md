[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 026

# Live filter

Narrow a list while a search query appears letter by letter.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/search-filter.webp">
  <img src="../art/loops/search-filter.webp" width="640" alt="Narrow a list while a search query appears letter by letter.">
</picture>

**Filter lag** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `search-filter`

[← Command palette](command-palette.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Card handoff →](kanban-drop.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A caret waits above a full list of results. |
| 1.800 s | 43 | A typed prefix removes rows that no longer match. |
| 2.736 s | 66 | One result remains under the completed query. |

## Try this direction

> Type a short search into a fixed field. Drop any row that stops matching and smoothly close its space. Finish with the full query above one surviving row.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#search-filter?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show search-filter and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview search-filter --seconds 3.6 --level 60 --beat 2 --out search-filter.html
~~~

</details>

**Related studies** &nbsp; [Card handoff](kanban-drop.md) · [Upload complete](upload-confirm.md) · [Code change](diff-view.md) · [Command palette](command-palette.md)

**Guided sets** &nbsp; [Demo a new feature](../paths.md#app-walkthrough)

[View animation code](../../hype/motion/scenes/workflows.js#L174) · [Study data](../../skills/motion-studies/studies.json)
