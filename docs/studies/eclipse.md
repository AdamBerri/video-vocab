[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 111

# Eclipse

Pass a dark disc over a light source to reveal its corona.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/eclipse.webp">
  <img src="../art/loops/eclipse.webp" width="640" alt="Pass a dark disc over a light source to reveal its corona.">
</picture>

**Halo size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `eclipse`

[← Volumetric rays](light-fan.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Prism split →](prism.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 1.152 s | 28 | A dark disc moves across the bright rim. |
| 1.800 s | 43 | The discs align and only the rim glows. |
| 2.196 s | 53 | A crescent of light returns on the other side. |

## Try this direction

> Move a dark disc across a warm luminous sun. Align the centers halfway through the move. Keep the narrow corona visible during totality and let the opposite crescent emerge.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#eclipse?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show eclipse and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview eclipse --seconds 3.6 --level 60 --beat 2 --out eclipse.html
~~~

</details>

**Related studies** &nbsp; [Light leak](light-leak.md) · [Prism split](prism.md) · [Volumetric rays](light-fan.md) · [Light tracer](light-path.md)

**Guided sets** &nbsp; [Direct attention with light](../paths.md#light-play)

[View animation code](../../hype/motion/more.js#L1069) · [Study data](../../skills/motion-studies/studies.json)
