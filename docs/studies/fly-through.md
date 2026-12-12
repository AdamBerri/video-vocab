[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Camera](../catalog.md#camera) &nbsp; / &nbsp; 128

# Fly through

Travel through a twisting corridor of illuminated frames.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/fly-through.webp">
  <img src="../art/loops/fly-through.webp" width="640" alt="Travel through a twisting corridor of illuminated frames.">
</picture>

**Bank** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `fly-through`

[← Rack focus](rack-focus.md) &nbsp; · &nbsp; [All camera studies](../catalog.md#camera) &nbsp; · &nbsp; [Crane reveal →](crane-rise.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.432 s | 10 | A small opening appears at the vanishing point. |
| 1.692 s | 41 | A nearby frame rolls around the viewer. |
| 2.916 s | 70 | Its edges leave the shot and another frame takes its place. |

## Try this direction

> Move through evenly spaced luminous gates. Give successive gates a small rotation around the viewing axis. Increase their apparent velocity as they approach and pass the camera.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#fly-through?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show fly-through and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview fly-through --seconds 3.6 --level 60 --beat 2 --out fly-through.html
~~~

</details>

**Related studies** &nbsp; [Infinite rooms](recursive-door.md) · [Crane reveal](crane-rise.md) · [Zoom through](zoom-cut.md) · [Fisheye](fisheye.md)

**Guided sets** &nbsp; [Travel through an opening](../paths.md#expand-space)

[View animation code](../../hype/motion/more.js#L811) · [Study data](../../skills/motion-studies/studies.json)
