[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 156

# Code to output

Move the editor aside to make room for live output.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/code-to-execution.webp">
  <img src="../art/loops/code-to-execution.webp" width="640" alt="Move the editor aside to make room for live output.">
</picture>

**Split position** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `code-to-execution`

[← Message merge](message-merge.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Wave to words →](speech-to-transcript.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A single code pane fills the workspace. |
| 1.584 s | 38 | A dark terminal opens to the right of the code. |
| 2.808 s | 67 | Lines of output arrive while the original call stays visible. |

## Try this direction

> Frame the command in a light editor. Slide the right edge leftward to reveal a dark console. Print the result line by line while holding the source code in view.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#code-to-execution?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show code-to-execution and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview code-to-execution --seconds 3.6 --level 60 --beat 2 --out code-to-execution.html
~~~

</details>

**Related studies** &nbsp; [Wave to words](speech-to-transcript.md) · [Message merge](message-merge.md) · [Shortlist](progressive-funnel.md) · [Flow map](flow-map.md)

**Guided sets** &nbsp; [Explain a workflow](../paths.md#explain-process)

[View animation code](../../hype/motion/more.js#L1597) · [Study data](../../skills/motion-studies/studies.json)
