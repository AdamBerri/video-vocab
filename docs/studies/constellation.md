[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Particles](../catalog.md#particles) &nbsp; / &nbsp; 153

# Constellation

Draw connections only when two drifting points get close.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/constellation.webp">
  <img src="../art/loops/constellation.webp" width="640" alt="Draw connections only when two drifting points get close.">
</picture>

**Link range** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `constellation`

[← Depth drift](snow-globe.md) &nbsp; · &nbsp; [All particles studies](../catalog.md#particles) &nbsp; · &nbsp; [Particle fountain →](fountain.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | A few short lines connect neighboring lights. |
| 1.440 s | 35 | Watch a new triangle form as points converge. |
| 2.700 s | 65 | Lines thin out as their endpoints drift apart. |

## Try this direction

> Drift a field of bright nodes on independent circular paths. Connect nearby pairs with a fine line whose opacity falls with distance. Fade links away before they stretch too far.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#constellation?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show constellation and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.440 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview constellation --seconds 3.6 --level 60 --beat 2 --out constellation.html
~~~

</details>

**Related studies** &nbsp; [Pleated halo](pleated-halo.md) · [Particle fountain](fountain.md) · [Ribbon knot](ribbon-knot.md) · [Star tunnel](warp-speed.md)

**Guided sets** &nbsp; [Create a seamless loop](../paths.md#seamless-loop)

[View animation code](../../hype/motion/more.js#L314) · [Study data](../../skills/motion-studies/studies.json)
