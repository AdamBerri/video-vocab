[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 181

# Speed ramp

Speed up a silver ball midway around an orbit, then slow it back down.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/speed-ramp.webp">
  <img src="../art/loops/speed-ramp.webp" width="640" alt="Speed up a silver ball midway around an orbit, then slow it back down.">
</picture>

**Contrast** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `speed-ramp`

[← Elastic easing](elastic.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Bounce →](bounce.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A silver ball glides around the front of a larger red ball. |
| 1.800 s | 43 | It races around the back of the orbit. |
| 3.132 s | 75 | It slows as it returns to the front. |

## Try this direction

> Send a polished satellite around a tilted track. Concentrate most of the revolution into the middle beat. Keep the orbit continuous and allow a long, slow coast on either side.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#speed-ramp?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show speed-ramp and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview speed-ramp --seconds 3.6 --level 60 --beat 2 --out speed-ramp.html
~~~

</details>

**Related studies** &nbsp; [Bounce](bounce.md) · [Wave field](grouped-motion.md) · [Anticipation](anticipation.md) · [Pendulum wave](pendulum-wave.md)

[View animation code](../../hype/motion/draw.js#L234) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/time-stretching-and-time-remapping/time-stretching-time-remapping.html)
