[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 147

# Message merge

Direct scattered message bubbles into a single conversation.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/message-merge.webp">
  <img src="../art/loops/message-merge.webp" width="640" alt="Direct scattered message bubbles into a single conversation.">
</picture>

**Separation** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `message-merge`

[← Stack to grid](grid-fan.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Code to output →](code-to-execution.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | Isolated messages occupy both sides of the screen. |
| 1.476 s | 35 | The bubbles gather along a shared vertical axis. |
| 2.592 s | 62 | Three lines settle into a single rounded panel. |

## Try this direction

> Scatter three chat bubbles across a workspace. Pull them toward one central column, then expand one panel behind them. Keep the reading order as they settle into a conversation.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#message-merge?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show message-merge and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.476 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview message-merge --seconds 3.6 --level 60 --beat 2 --out message-merge.html
~~~

</details>

**Related studies** &nbsp; [Flow map](flow-map.md) · [Code to output](code-to-execution.md) · [Route trace](route-trace.md) · [Wave to words](speech-to-transcript.md)

**Guided sets** &nbsp; [Explain a workflow](../paths.md#explain-process)

[View animation code](../../hype/motion/more.js#L1568) · [Study data](../../skills/motion-studies/studies.json)
