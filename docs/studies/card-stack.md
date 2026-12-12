[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Space](../catalog.md#space) &nbsp; / &nbsp; 187

# Card fan

Rotate a set of cards around one shared corner.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/card-stack.webp">
  <img src="../art/loops/card-stack.webp" width="640" alt="Rotate a set of cards around one shared corner.">
</picture>

**Fan angle** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `card-stack`

[← Exploded view](exploded-view.md) &nbsp; · &nbsp; [All space studies](../catalog.md#space) &nbsp; · &nbsp; [Path following →](motion-path.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The cards sit almost flush. |
| 1.800 s | 43 | The exposed edges describe the turn around a fixed pivot. |
| 3.204 s | 77 | The cards close without drifting away from the pivot. |

## Try this direction

> Pin five printed cards near the lower edge. Fan them out around that single hinge. Preserve the depth order and cast short shadows on the cards below.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#card-stack?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show card-stack and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview card-stack --seconds 3.6 --level 60 --beat 2 --out card-stack.html
~~~

</details>

**Related studies** &nbsp; [Path following](motion-path.md) · [Perspective tilt](perspective-warp.md) · [Gimbal rings](gimbal.md) · [Pendulum transfer](cradle.md)

[View animation code](../../hype/motion/draw.js#L418) · [Study data](../../skills/motion-studies/studies.json) · [Notion · Window stack](https://shipscenes.com/v/notion-skills-api-skills-chatgpt-claude) · [Replit · Deliverable stack](https://shipscenes.com/v/replit-idea-live-needs-customers-launch-googleads)
