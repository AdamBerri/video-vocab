[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 101

# Inbox zero

Clear a list of messages one row at a time as the unread count drops.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/inbox-zero.webp">
  <img src="../art/loops/inbox-zero.webp" width="640" alt="Clear a list of messages one row at a time as the unread count drops.">
</picture>

**Collapse delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `inbox-zero`

[← Version scrub](version-scrub.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Command palette →](command-palette.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A badge shows four unread messages. |
| 1.656 s | 40 | The top rows slide away and the remaining messages rise. |
| 2.952 s | 71 | The count reaches zero and the empty inbox displays a check. |

## Try this direction

> Animate four messages leaving a compact inbox in sequence. Reduce the unread badge after each row clears the frame. Slide the remaining rows up and hold on a single empty state with a checkmark.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#inbox-zero?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show inbox-zero and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview inbox-zero --seconds 3.6 --level 60 --beat 2 --out inbox-zero.html
~~~

</details>

**Related studies** &nbsp; [Command palette](command-palette.md) · [Live filter](search-filter.md) · [Card handoff](kanban-drop.md) · [Code change](diff-view.md)

[View animation code](../../hype/motion/scenes/workflows.js#L481) · [Study data](../../skills/motion-studies/studies.json)
