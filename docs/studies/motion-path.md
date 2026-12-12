[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 190

# Path following

Turn a moving object to follow the tangent of its path.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/motion-path.webp">
  <img src="../art/loops/motion-path.webp" width="640" alt="Turn a moving object to follow the tangent of its path.">
</picture>

**Curvature** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `motion-path`

[← Card fan](card-stack.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Perspective tilt →](perspective-warp.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | The arrow enters the path. |
| 1.800 s | 43 | The arrow turns to follow the steepest part of the bend. |
| 3.240 s | 78 | The object leaves on a level trajectory. |

## Try this direction

> Move a small arrow along an S curve. Rotate its nose to follow the tangent at every point. Leave a thin path underneath so the change of direction is easy to read.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#motion-path?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show motion-path and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview motion-path --seconds 3.6 --level 60 --beat 2 --out motion-path.html
~~~

</details>

**Related studies** &nbsp; [Perspective tilt](perspective-warp.md) · [Gimbal rings](gimbal.md) · [Pendulum transfer](cradle.md) · [Double helix](double-helix.md)

[View animation code](../../hype/motion/draw.js#L456) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/assorted-animation-tools/assorted-animation-tools.html) · [Krea · Collaborative lettering](https://shipscenes.com/v/krea-multiplayer-in-krea-nodes) · [Linear · Light path](https://shipscenes.com/v/linear-loops-trigger-projects-cycles)
