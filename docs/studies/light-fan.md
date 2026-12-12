[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Light](../catalog.md#light) &nbsp; / &nbsp; 173

# Volumetric rays

Open a fan of light through drifting haze.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/light-fan.webp">
  <img src="../art/loops/light-fan.webp" width="640" alt="Open a fan of light through drifting haze.">
</picture>

**Beam spread** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `light-fan`

[← Lens flare](lens-flare.md) &nbsp; · &nbsp; [All light studies](../catalog.md#light) &nbsp; · &nbsp; [Eclipse →](eclipse.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | Narrow beams emerge from a single source. |
| 1.656 s | 40 | The glowing shafts spread into a wide fan. |
| 2.880 s | 69 | Dust catches the light as the shafts draw back together. |

## Try this direction

> Place a small light above the frame. Open several soft shafts through a field of floating dust. Fade the shafts with distance and reveal particles as they cross the beams.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#light-fan?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show light-fan and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview light-fan --seconds 3.6 --level 60 --beat 2 --out light-fan.html
~~~

</details>

**Related studies** &nbsp; [Light tracer](light-path.md) · [Eclipse](eclipse.md) · [Spotlight reveal](spotlight.md) · [Prism split](prism.md)

**Guided sets** &nbsp; [Direct attention with light](../paths.md#light-play)

[View animation code](../../hype/motion/more.js#L1257) · [Study data](../../skills/motion-studies/studies.json)
