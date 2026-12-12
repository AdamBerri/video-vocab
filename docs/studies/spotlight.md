[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 165

# Spotlight reveal

Read a hidden word by following a pool of light.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/spotlight.webp">
  <img src="../art/loops/spotlight.webp" width="640" alt="Read a hidden word by following a pool of light.">
</picture>

**Beam size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `spotlight`

[← Pool light](caustics.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Lens flare →](lens-flare.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.864 s | 21 | The left edge of the word catches the beam. |
| 1.728 s | 41 | Only the middle letters are fully illuminated. |
| 2.628 s | 63 | The last letter emerges while the first falls into darkness. |

## Try this direction

> Set a large word in nearly black ink on a dark field. Sweep a feathered spotlight across the letters. Let the edges fade into darkness as the beam moves away.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#spotlight?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show spotlight and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview spotlight --seconds 3.6 --level 60 --beat 2 --out spotlight.html
~~~

</details>

**Related studies** &nbsp; [Eclipse](eclipse.md) · [Lens flare](lens-flare.md) · [Light leak](light-leak.md) · [Volumetric rays](light-fan.md)

**Guided sets** &nbsp; [Direct attention with light](../paths.md#light-play)

[View animation code](../../hype/motion/more.js#L1231) · [Study data](../../skills/motion-studies/studies.json)
