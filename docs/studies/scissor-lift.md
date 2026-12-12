[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Mechanics](../catalog.md#mechanics) &nbsp; / &nbsp; 037

# Scissor lift

Raise a platform by narrowing the base of its crossed arms.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/scissor-lift.webp">
  <img src="../art/loops/scissor-lift.webp" width="640" alt="Raise a platform by narrowing the base of its crossed arms.">
</picture>

**Height** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `scissor-lift`

[← Split flap](flip-clock.md) &nbsp; · &nbsp; [All mechanics studies](../catalog.md#mechanics) &nbsp; · &nbsp; [Slider crank →](crank-slider.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.288 s | 7 | Two pairs of bars lie almost flat under the deck. |
| 1.692 s | 41 | The lower pivots move together as the crossed bars stand up. |
| 2.736 s | 66 | The deck reaches full height while the load stays level. |

## Try this direction

> Connect two tiers of equal crossed arms at central pivots. Bring their feet together along a track to lift the platform vertically. Keep the payload level until the lift pauses at its top position.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#scissor-lift?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show scissor-lift and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.692 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview scissor-lift --seconds 3.6 --level 60 --beat 2 --out scissor-lift.html
~~~

</details>

**Related studies** &nbsp; [Slider crank](crank-slider.md) · [Lens stack](lens-stack.md) · [Conveyor](belt-feed.md) · [Meshing gears](gear-mesh.md)

**Guided sets** &nbsp; [Explain how parts fit](../paths.md#interlock)

[View animation code](../../hype/motion/scenes/mechanics.js#L138) · [Study data](../../skills/motion-studies/studies.json)
