[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Interface](../catalog.md#interface) &nbsp; / &nbsp; 160

# Wave to words

Turn a pulse of audio bars into a line of captions on the same baseline.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/speech-to-transcript.webp">
  <img src="../art/loops/speech-to-transcript.webp" width="640" alt="Turn a pulse of audio bars into a line of captions on the same baseline.">
</picture>

**Wave height** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `speech-to-transcript`

[← Code to output](code-to-execution.md) &nbsp; · &nbsp; [All interface studies](../catalog.md#interface) &nbsp; · &nbsp; [Shortlist →](progressive-funnel.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | Audio bars pulse at different heights. |
| 1.512 s | 36 | The bars collapse toward a shared baseline. |
| 2.592 s | 62 | The spoken phrase fills their place from left to right. |

## Try this direction

> Build a centered strip of animated sound bars. Collapse each bar toward the baseline, then reveal the corresponding words in its place. Hold the sentence before restoring the sound bars.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#speech-to-transcript?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show speech-to-transcript and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview speech-to-transcript --seconds 3.6 --level 60 --beat 2 --out speech-to-transcript.html
~~~

</details>

**Related studies** &nbsp; [Message merge](message-merge.md) · [Ribbon current](woven-noise.md) · [Shortlist](progressive-funnel.md) · [Flow map](flow-map.md)

**Guided sets** &nbsp; [Explain a workflow](../paths.md#explain-process) · [Visualize a voice assistant](../paths.md#ai-visual)

[View animation code](../../hype/motion/more.js#L1620) · [Study data](../../skills/motion-studies/studies.json)
