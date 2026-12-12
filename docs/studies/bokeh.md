[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Optics](../catalog.md#optics) &nbsp; / &nbsp; 036

# Bokeh pull

Let distant points of light grow into soft overlapping disks.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/bokeh.webp">
  <img src="../art/loops/bokeh.webp" width="640" alt="Let distant points of light grow into soft overlapping disks.">
</picture>

**Blur size** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `bokeh`

[← Moiré drift](moire.md) &nbsp; · &nbsp; [All optics studies](../catalog.md#optics) &nbsp; · &nbsp; [Long exposure →](long-exposure.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | A scatter of small lights suggests a distant street. |
| 1.728 s | 41 | The lights open into colored disks with bright rims. |
| 2.844 s | 68 | They shrink back toward their original pinpoints. |

## Try this direction

> Place rows of warm and cool lights against a dark city. Ease focus away until each point becomes a translucent disk. Let overlapping edges brighten and then bring the lights back into focus.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#bokeh?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show bokeh and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.728 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview bokeh --seconds 3.6 --level 60 --beat 2 --out bokeh.html
~~~

</details>

**Related studies** &nbsp; [Long exposure](long-exposure.md) · [Neon ignition](neon.md) · [Blind shadows](blind-shadow.md) · [Floor reflection](mirror-floor.md)

**Guided sets** &nbsp; [Build a night scene](../paths.md#night-light)

[View animation code](../../hype/motion/scenes/optics.js#L109) · [Study data](../../skills/motion-studies/studies.json)
