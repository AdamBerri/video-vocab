[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Transitions](../catalog.md#transitions) &nbsp; / &nbsp; 177

# Whip pan

Carry momentum across a scene change with a fast sideways sweep.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/whip-pan-transition.webp">
  <img src="../art/loops/whip-pan-transition.webp" width="640" alt="Carry momentum across a scene change with a fast sideways sweep.">
</picture>

**Blur** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `whip-pan-transition`

[← Through the O](type-portal.md) &nbsp; · &nbsp; [All transitions studies](../catalog.md#transitions) &nbsp; · &nbsp; [Foreground wipe →](foreground-wipe.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.648 s | 16 | A sharp view gives the eye a starting point. |
| 1.800 s | 43 | Horizontal streaks hide the change of scene. |
| 2.772 s | 67 | The next composition comes to a complete stop. |

## Try this direction

> Frame a red flower on yellow for one beat. Whip right across its petals in six frames. Switch to the blue flower during the fastest two frames, stretching the colors into horizontal streaks. Stop sharply and hold on blue.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#whip-pan-transition?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show whip-pan-transition and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.800 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview whip-pan-transition --seconds 3.6 --level 60 --beat 2 --out whip-pan-transition.html
~~~

</details>

**Related studies** &nbsp; [Impact frame](impact-frame.md) · [Foreground wipe](foreground-wipe.md) · [Signal tear](signal-tear.md) · [Shape mask](clipping-mask.md)

**Guided sets** &nbsp; [Open with impact](../paths.md#first-second)

[View animation code](../../hype/motion/draw.js#L271) · [Study data](../../skills/motion-studies/studies.json) · [Technique source](https://www.wevideo.com/blog/for-work/7-easy-camera-transitions-to-enhance-your-videos) · [AWS · Feedback whip](https://shipscenes.com/v/aws-got-lot-easier-to-use) · [OpenArt · Carry the sample through the pan](https://shipscenes.com/v/openart-gemini-nano-banana-3-live-on-openart)
