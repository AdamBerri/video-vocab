[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 004

# Harmonic orb

Pulse a glowing sphere of threads like a voice assistant answering.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/harmonic-orb.webp">
  <img src="../art/loops/harmonic-orb.webp" width="640" alt="Pulse a glowing sphere of threads like a voice assistant answering.">
</picture>

**Wave height** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `harmonic-orb`

[← Ribbon current](woven-noise.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Rosette trace →](rosette-trace.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Thin lines wrap a round core. |
| 1.404 s | 34 | The strands bulge outward in several places at once. |
| 2.664 s | 64 | The high points roll around to the opposite side. |

## Try this direction

> Build a dark sphere from many narrow light trails. Run a low wave across the surface and turn it slowly around a second axis. Keep the back strands dimmer than the front as the shape returns.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#harmonic-orb?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show harmonic-orb and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.404 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview harmonic-orb --seconds 3.6 --level 60 --beat 2 --out harmonic-orb.html
~~~

</details>

**Related studies** &nbsp; [Pendulum plot](pendulum-plot.md) · [Rosette trace](rosette-trace.md) · [Wave to words](speech-to-transcript.md) · [Seed spirals](sunflower.md)

**Guided sets** &nbsp; [Watch the highlights](../paths.md#highlights) · [Visualize a voice assistant](../paths.md#ai-visual)

[View animation code](../../hype/motion/scenes/generative.js#L39) · [Study data](../../skills/motion-studies/studies.json)
