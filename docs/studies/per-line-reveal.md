[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Type](../catalog.md#type) &nbsp; / &nbsp; 192

# Line reveal

Lift successive lines through stationary masks.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/per-line-reveal.webp">
  <img src="../art/loops/per-line-reveal.webp" width="640" alt="Lift successive lines through stationary masks.">
</picture>

**Line delay** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `per-line-reveal`

[← Write on](write-on.md) &nbsp; · &nbsp; [All type studies](../catalog.md#type) &nbsp; · &nbsp; [Text knockout →](text-knock-out.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | The first line rises past its boundary. |
| 1.332 s | 32 | The second line follows while the third waits. |
| 2.700 s | 65 | All three lines are readable. |

## Try this direction

> Stack three short lines of bold type. Give each one a fixed clipping rectangle. Slide the words up behind those rectangles with a half-beat gap between lines.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#per-line-reveal?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show per-line-reveal and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.332 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview per-line-reveal --seconds 3.6 --level 60 --beat 2 --out per-line-reveal.html
~~~

</details>

**Related studies** &nbsp; [Text knockout](text-knock-out.md) · [Type cylinder](type-cylinder.md) · [Tracking burst](tracking.md) · [Typewriter](typewriter-reveal.md)

[View animation code](../../hype/motion/draw.js#L311) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://helpx.adobe.com/after-effects/desktop/animating-text/text-animation/animating-text.html) · [Motion · Delayed headline payoff](https://shipscenes.com/v/motion-mcp-codex-make-launch-videos) · [Replit · Receipt to sign-off](https://shipscenes.com/v/replit-agent-buy-things-business)
