[Frame Tricks](../../README.md) &nbsp; / &nbsp; [Product](../catalog.md#product) &nbsp; / &nbsp; 025

# Key travel

Send a wave of presses along a row of raised keys.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="../art/posters/key-travel.webp">
  <img src="../art/loops/key-travel.webp" width="640" alt="Send a wave of presses along a row of raised keys.">
</picture>

**Travel** &nbsp; 60% &nbsp; · &nbsp; **Loop** &nbsp; 3.6 s &nbsp; · &nbsp; `key-travel`

[← Phone turn](phone-turn.md) &nbsp; · &nbsp; [All product studies](../catalog.md#product) &nbsp; · &nbsp; [Can spin →](can-spin.md)

## Where to pause

| Time | Frame at 24 fps | What changes |
| --- | --- | --- |
| 0.396 s | 10 | The first key sinks toward the base. |
| 1.584 s | 38 | A key near the center lights up as its neighbor rises. |
| 2.736 s | 66 | The last key springs back into line. |

## Try this direction

> Set five sculpted keys in a row. Press them in order, dipping the top faces toward the deck. Light each legend on contact and give each key a short spring return.

## Open the study

In the [downloadable player](https://github.com/AdamBerri/video-vocab/releases/latest/download/Motion-Explorer.html), paste `#key-travel?level=60&seconds=3.6` into search. With the [agent skill](../agents.md), try this request.

~~~text
Use $motion-studies to show key-travel and two related approaches. Keep this shot at 3.6 seconds. Explain what to watch at 1.584 seconds.
~~~

<details><summary>Generate a tuned player from a checkout</summary>

~~~sh
node skills/motion-studies/scripts/motion.mjs preview key-travel --seconds 3.6 --level 60 --beat 2 --out key-travel.html
~~~

</details>

**Related studies** &nbsp; [Dial detents](dial-turn.md) · [Can spin](can-spin.md) · [Watch crown](watch-crown.md) · [Laptop hinge](laptop-open.md)

**Guided sets** &nbsp; [Give hardware a sense of weight](../paths.md#tactile-product)

[View animation code](../../hype/motion/scenes/product.js#L114) · [Study data](../../skills/motion-studies/studies.json)
