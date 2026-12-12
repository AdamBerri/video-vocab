[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 112

# Gimbal rings

Spin three metal rings around a stationary pink sphere.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/gimbal.webp">
  <img src="../art/loops/gimbal.webp" width="640" alt="Spin three metal rings around a stationary pink sphere.">
</picture>

**Axis tilt** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `gimbal`

[← Perspective tilt](perspective-warp.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Pendulum transfer →](cradle.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | The blue and orange hoops surround the pink center. |
| 1.368 s | 33 | One hoop turns sideways until it looks like a line. |
| 2.736 s | 66 | The near side of a ring crosses in front of the sphere. |

## Try this direction

> Build three metallic hoops around a stationary pearl. Rotate each hoop on a different axis. Let the front arcs pass over the pearl while the rear arcs disappear behind it.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#gimbal?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show gimbal and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.368 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview gimbal --seconds 3.6 --level 60 --beat 2 --out gimbal.html
~~~

</details>

**Related studies** &nbsp; [Constellation](constellation.md) · [Pendulum transfer](cradle.md) · [Pleated halo](pleated-halo.md) · [Double helix](double-helix.md)

**Guided sets** &nbsp; [Create a seamless loop](../paths.md#seamless-loop)

[View animation code](../../hype/motion/more.js#L651) · [Study data](../../skills/motion-studies/studies.json)
