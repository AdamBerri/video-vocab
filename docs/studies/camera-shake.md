[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 155

# Camera shake

Add a short, decaying camera jolt at the instant of a landing.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/camera-shake.webp">
  <img src="../art/loops/camera-shake.webp" width="640" alt="Add a short, decaying camera jolt at the instant of a landing.">
</picture>

**Kick** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `camera-shake`

[← Fisheye](fisheye.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Crash zoom →](zoom-in.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.612 s | 15 | The subject drops toward a level floor. |
| 1.404 s | 34 | The entire view jolts at contact. |
| 2.448 s | 59 | The background steadies as the vibration dies away. |

## Try this direction

> Drop a solid object onto a marked floor. At contact, displace the entire camera in both axes and add a tiny roll. Reduce the oscillation rapidly until the horizon is level again.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#camera-shake?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show camera-shake and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.404 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview camera-shake --seconds 3.6 --level 60 --beat 2 --out camera-shake.html
~~~

</details>

**Related studies** &nbsp; [Kinetic type](kinetic-typography.md) · [Crash zoom](zoom-in.md) · [Whip pan](whip-pan-transition.md) · [Camera roll](dutch-angle.md)

**Guided sets** &nbsp; [Open with impact](../paths.md#first-second)

[View animation code](../../hype/motion/more.js#L879) · [Study data](../../skills/motion-studies/studies.json)
