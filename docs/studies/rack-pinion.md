[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 065

# Rack and pinion

Translate a straight toothed bar by turning a single gear.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/rack-pinion.webp">
  <img src="../art/loops/rack-pinion.webp" width="640" alt="Translate a straight toothed bar by turning a single gear.">
</picture>

**Travel** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `rack-pinion`

[← Conveyor](belt-feed.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Counterweight →](pulley.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.360 s | 9 | The yellow marker on the rail starts to the left of the wheel. |
| 1.512 s | 36 | Teeth on the turning wheel pull the rail to the right. |
| 2.808 s | 67 | The wheel stops and the yellow marker now sits to its right. |

## Try this direction

> Set a gear on a toothed rail. Slide the rail by one tooth pitch for every tooth that passes through contact. Ease both to a stop, then roll back along the same track.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#rack-pinion?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show rack-pinion and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.512 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview rack-pinion --seconds 3.6 --level 60 --beat 2 --out rack-pinion.html
~~~

</details>

**Related studies** &nbsp; [Scissor lift](scissor-lift.md) · [Counterweight](pulley.md) · [Slider crank](crank-slider.md) · [Click mechanism](click-pen.md)

**Guided sets** &nbsp; [Explain how parts fit](../paths.md#interlock)

[View animation code](../../hype/motion/scenes/mechanics.js#L229) · [Study data](../../skills/motion-studies/studies.json)
