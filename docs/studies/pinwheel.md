[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Forms](../catalog.md#forms) &nbsp; / &nbsp; 171

# Pinwheel

Fold curved vanes around a shared hub like a camera aperture.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/pinwheel.webp">
  <img src="../art/loops/pinwheel.webp" width="640" alt="Fold curved vanes around a shared hub like a camera aperture.">
</picture>

**Blade sweep** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `pinwheel`

[← Shape relay](shape-relay.md) &nbsp; · &nbsp; [All forms studies](../catalog.md#forms) &nbsp; · &nbsp; [Ribbon knot →](ribbon-knot.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.252 s | 6 | The curled blades leave an open center. |
| 1.368 s | 33 | Each tip rotates into the space ahead of it. |
| 2.124 s | 51 | The overlapping blades nearly close the opening. |

## Try this direction

> Arrange curved blades around a common hub. Pivot them together until their tips almost meet. Hold the closing shape briefly, then rotate them back out.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#pinwheel?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show pinwheel and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.368 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview pinwheel --seconds 3.6 --level 60 --beat 2 --out pinwheel.html
~~~

</details>

**Related studies** &nbsp; [Ribbon knot](ribbon-knot.md) · [Accordion fold](accordion.md) · [Liquid union](metaballs.md) · [Radial bloom](bloom.md)

[View animation code](../../hype/motion/more.js#L621) · [Study data](../../skills/motion-studies/studies.json)
