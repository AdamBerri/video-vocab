[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 114

# Signal tear

Displace narrow horizontal bands for a brief interruption.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/signal-tear.webp">
  <img src="../art/loops/signal-tear.webp" width="640" alt="Displace narrow horizontal bands for a brief interruption.">
</picture>

**Displacement** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `signal-tear`

[← Polarity switch](polarity-switch.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Water ripple →](ripple.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | A clean image establishes the original alignment. |
| 1.656 s | 40 | Horizontal strips slip out of register. |
| 2.916 s | 70 | The picture reconnects as the offsets collapse. |

## Try this direction

> Slice a bold graphic into uneven horizontal bands. Shift a few strips sideways at a time, reaching maximum displacement in the middle. Bring every row back into register.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#signal-tear?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show signal-tear and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview signal-tear --seconds 3.6 --level 60 --beat 2 --out signal-tear.html
~~~

</details>

**Related studies** &nbsp; [Camera shake](camera-shake.md) · [Water ripple](ripple.md) · [Kinetic type](kinetic-typography.md) · [Halftone](halftone.md)

**Guided sets** &nbsp; [Open with impact](../paths.md#first-second)

[View animation code](../../hype/motion/more.js#L1353) · [Study data](../../skills/motion-studies/studies.json)
