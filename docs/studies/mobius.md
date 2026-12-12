[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 154

# Möbius strip

Follow a single surface through a half twist.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/mobius.webp">
  <img src="../art/loops/mobius.webp" width="640" alt="Follow a single surface through a half twist.">
</picture>

**Band width** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `mobius`

[← Squircle](supershape.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Contour lines →](contour-lines.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A wide face turns toward the viewer. |
| 1.404 s | 34 | The ribbon narrows to an edge at the twist. |
| 2.628 s | 63 | The opposite edge becomes the near side. |

## Try this direction

> Give a broad ribbon half a twist before joining the ends. Rotate the loop under a soft light. Shade each face according to its angle so the reversal remains readable.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#mobius?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show mobius and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.404 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview mobius --seconds 3.6 --level 60 --beat 2 --out mobius.html
~~~

</details>

**Related studies** &nbsp; [Gimbal rings](gimbal.md) · [Contour lines](contour-lines.md) · [Constellation](constellation.md) · [Over and under](woven-loop.md)

**Guided sets** &nbsp; [Create a seamless loop](../paths.md#seamless-loop)

[View animation code](../../hype/motion/more.js#L508) · [Study data](../../skills/motion-studies/studies.json)
