[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Timing](../catalog.md#timing) &nbsp; / &nbsp; 196

# Wave field

Pass a delay through a grid so many small moves become one wave.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/grouped-motion.webp">
  <img src="../art/loops/grouped-motion.webp" width="640" alt="Pass a delay through a grid so many small moves become one wave.">
</picture>

**Phase lag** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `grouped-motion`

[← Bounce](bounce.md) &nbsp; · &nbsp; [All timing studies](../catalog.md#timing) &nbsp; · &nbsp; [Anticipation →](anticipation.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.504 s | 12 | A few columns rise together. |
| 1.656 s | 40 | Different heights expose the phase difference. |
| 2.844 s | 68 | The wave passes across the far side. |

## Try this direction

> Build a field of small glossy beads on a regular grid. Give every bead the same vertical displacement, delayed according to its distance from the center. Repeat the ripple without moving the camera.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#grouped-motion?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show grouped-motion and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.656 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview grouped-motion --seconds 3.6 --level 60 --beat 2 --out grouped-motion.html
~~~

</details>

**Related studies** &nbsp; [Anticipation](anticipation.md) · [Pendulum wave](pendulum-wave.md) · [Impact frame](impact-frame.md) · [Follow through](follow-through.md)

[View animation code](../../hype/motion/draw.js#L514) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://m3.material.io/styles/motion/transitions/applying-transitions) · [Motion · Many accounts to one](https://shipscenes.com/v/motion-organizations-in-motion) · [Fuser · Lift the selection into focus](https://shipscenes.com/v/fuser-big-ideas-need-serious-tooling)
