[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 157

# Light tracer

Chase a bright point around a curved path with a fading tail.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/light-path.webp">
  <img src="../art/loops/light-path.webp" width="640" alt="Chase a bright point around a curved path with a fading tail.">
</picture>

**Tail length** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `light-path`

[← Long shadow](long-shadow.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Pool light →](caustics.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The leading dot enters the first curve. |
| 1.548 s | 37 | A ribbon of light follows the tight bend. |
| 2.700 s | 65 | The oldest section dissolves behind the tip. |

## Try this direction

> Guide a white point around a continuous curved path. Leave a bright colored trail that gets thinner and darker toward the tail. Keep the point sharper than the glow.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#light-path?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show light-path and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.548 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview light-path --seconds 3.6 --level 60 --beat 2 --out light-path.html
~~~

</details>

**Related studies** &nbsp; [Spotlight reveal](spotlight.md) · [Pool light](caustics.md) · [Eclipse](eclipse.md) · [Light leak](light-leak.md)

**Guided sets** &nbsp; [Direct attention with light](../paths.md#light-play)

[View animation code](../../hype/motion/more.js#L1173) · [Study data](../../skills/motion-studies/studies.json)
