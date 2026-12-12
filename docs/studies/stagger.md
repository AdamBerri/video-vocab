[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 174

# Stagger

Offset the start of each layer to turn one rotation into a traveling wave.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/stagger.webp">
  <img src="../art/loops/stagger.webp" width="640" alt="Offset the start of each layer to turn one rotation into a traveling wave.">
</picture>

**Delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `stagger`

[← Stepped motion](stepped-time.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Elastic easing →](elastic.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.216 s | 5 | The base starts to turn while the upper layers wait. |
| 1.224 s | 29 | The leading edges trace a spiral through the stack. |
| 2.448 s | 59 | Each layer reaches the same angle and the stack settles. |

## Try this direction

> Build a stack of thin enamel plates. Turn the lowest plate first, then send the same turn up the stack with an even delay between neighbors. Let the leading edges draw a spiral before they align again.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#stagger?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show stagger and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.224 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview stagger --seconds 3.6 --level 60 --beat 2 --out stagger.html
~~~

</details>

**Related studies** &nbsp; [Elastic easing](elastic.md) · [Speed ramp](speed-ramp.md) · [Bounce](bounce.md) · [Wave field](grouped-motion.md)

[View animation code](../../hype/motion/draw.js#L215) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-3) · [Notion · Window stack](https://shipscenes.com/v/notion-skills-api-skills-chatgpt-claude) · [Replit · Deliverable stack](https://shipscenes.com/v/replit-idea-live-needs-customers-launch-googleads)
