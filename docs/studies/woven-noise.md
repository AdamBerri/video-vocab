[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Generative](../catalog.md#generative) &nbsp; / &nbsp; 098

# Ribbon current

Gather many fine colored lines into a ribbon that twists across the screen.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/woven-noise.webp">
  <img src="../art/loops/woven-noise.webp" width="640" alt="Gather many fine colored lines into a ribbon that twists across the screen.">
</picture>

**Turbulence** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `woven-noise`

[← Infinite rooms](recursive-door.md) &nbsp; · &nbsp; [All generative studies](../catalog.md#generative) &nbsp; · &nbsp; [Harmonic orb →](harmonic-orb.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | A broad ribbon spans the shot. |
| 1.548 s | 37 | Its threads cross and gather into a bright waist. |
| 2.952 s | 71 | The waist moves along the ribbon and the loose end spreads out. |

## Try this direction

> Stretch thin colored paths across a dark field. Fold them over each other in one moving pinch and fan them out on both sides. Match the final flow to the first frame.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#woven-noise?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show woven-noise and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview woven-noise --seconds 3.6 --level 60 --beat 2 --out woven-noise.html
~~~

</details>

**Related studies** &nbsp; [Radial spectrum](spectrum.md) · [Dune mesh](dune-mesh.md) · [Harmonic orb](harmonic-orb.md) · [Magnetic lines](magnet-lines.md)

**Guided sets** &nbsp; [Visualize a voice assistant](../paths.md#ai-visual) · [Fill a quiet background](../paths.md#ambient)

[View animation code](../../hype/motion/scenes/generative.js#L411) · [Study data](../../skills/motion-studies/studies.json)
