[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Effects](../catalog.md#effects) &nbsp; / &nbsp; 123

# Water ripple

Distort a pattern with rings expanding from a single point.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/ripple.webp">
  <img src="../art/loops/ripple.webp" width="640" alt="Distort a pattern with rings expanding from a single point.">
</picture>

**Refraction** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `ripple`

[← Signal tear](signal-tear.md) &nbsp; · &nbsp; [All effects studies](../catalog.md#effects) &nbsp; · &nbsp; [Halftone →](halftone.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.324 s | 8 | A small ripple forms near the center. |
| 1.440 s | 35 | A circular wave bends the lines around it. |
| 2.664 s | 64 | The distortion reaches the outer edges and dissipates. |

## Try this direction

> Send a circular wave through a regular field of stripes. Displace the lines along the wave normal and leave the region behind the ripple nearly still. Fade the outer rings.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#ripple?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show ripple and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.440 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview ripple --seconds 3.6 --level 60 --beat 2 --out ripple.html
~~~

</details>

**Related studies** &nbsp; [Halftone](halftone.md) · [Channel split](channel-split.md) · [Time slice](time-slice.md) · [Motion trails](motion-trail.md)

[View animation code](../../hype/motion/more.js#L1363) · [Study data](../../skills/motion-studies/studies.json)
