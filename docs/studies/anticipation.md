[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 115

# Anticipation

Move backward briefly to make a forward leap feel stronger.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/anticipation.webp">
  <img src="../art/loops/anticipation.webp" width="640" alt="Move backward briefly to make a forward leap feel stronger.">
</picture>

**Windup** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `anticipation`

[← Wave field](grouped-motion.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Pendulum wave →](pendulum-wave.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | The object waits on the left. |
| 0.972 s | 23 | It compresses and pulls away from the destination. |
| 2.232 s | 54 | The stored motion releases into a long leap. |

## Try this direction

> Slide a bright ball a short distance backward and flatten it slightly. Launch it forward in an arc. Let it recover its shape on the way up and compress briefly on landing.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#anticipation?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show anticipation and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 0.972 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview anticipation --seconds 3.6 --level 60 --beat 2 --out anticipation.html
~~~

</details>

**Related studies** &nbsp; [Bounce](bounce.md) · [Pendulum wave](pendulum-wave.md) · [Elastic easing](elastic.md) · [Impact frame](impact-frame.md)

**Guided sets** &nbsp; [Give a landing weight](../paths.md#soft-landing)

[View animation code](../../hype/motion/more.js#L976) · [Study data](../../skills/motion-studies/studies.json)
