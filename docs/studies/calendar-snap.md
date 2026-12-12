[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Workflows](../catalog.md#workflows) &nbsp; / &nbsp; 053

# Calendar snap

Drag a meeting into a free hour between two busy calendar slots.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/calendar-snap.webp">
  <img src="../art/loops/calendar-snap.webp" width="640" alt="Drag a meeting into a free hour between two busy calendar slots.">
</picture>

**Snap distance** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `calendar-snap`

[← Code change](diff-view.md) &nbsp; · &nbsp; [All workflows studies](../catalog.md#workflows) &nbsp; · &nbsp; [Live cursors →](multiplayer.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A loose event floats above the timetable. |
| 1.656 s | 40 | A dotted outline shows the free slot under the event. |
| 2.736 s | 66 | The event snaps to the hour and fills the gap. |

## Try this direction

> Show three hour marks and two occupied times. Drag a shorter meeting into the free hour. Highlight the exact landing area, align both edges with the rules and drop the shadow on release.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#calendar-snap?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show calendar-snap and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview calendar-snap --seconds 3.6 --level 60 --beat 2 --out calendar-snap.html
~~~

</details>

**Related studies** &nbsp; [Live cursors](multiplayer.md) · [Upload complete](upload-confirm.md) · [Timeline trim](timeline-trim.md) · [Version scrub](version-scrub.md)

[View animation code](../../hype/motion/scenes/workflows.js#L269) · [Study data](../../skills/motion-studies/studies.json)
