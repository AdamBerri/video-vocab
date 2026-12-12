[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 143

# Follow through

Let a flexible tail keep moving after its anchor stops.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/follow-through.webp">
  <img src="../art/loops/follow-through.webp" width="640" alt="Let a flexible tail keep moving after its anchor stops.">
</picture>

**Flex** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `follow-through`

[← Impact frame](impact-frame.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Stepped motion →](stepped-time.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | The tip lags behind the leading handle. |
| 1.656 s | 40 | The handle stops while the tip swings past it. |
| 2.628 s | 63 | The final bend settles back into line. |

## Try this direction

> Move a handle sideways with a flexible cord attached. Stop the handle abruptly. Let the far end continue, overshoot and settle in a diminishing wave.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#follow-through?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show follow-through and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview follow-through --seconds 3.6 --level 60 --beat 2 --out follow-through.html
~~~

</details>

**Related studies** &nbsp; [Clay press](clay-press.md) · [Stepped motion](stepped-time.md) · [Anticipation](anticipation.md) · [Stagger](stagger.md)

**Guided sets** &nbsp; [Give a landing weight](../paths.md#soft-landing)

[View animation code](../../hype/motion/more.js#L1044) · [Study data](../../skills/motion-studies/studies.json)
