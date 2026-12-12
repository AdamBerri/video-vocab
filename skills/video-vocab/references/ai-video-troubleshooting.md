# AI video troubleshooting

26 annotated defects and direction terms for revising a generated or composited shot. The revision examples identify the visual symptom, what to preserve, and the smallest practical change to try.

- [Diagnose a bad render](#diagnose-a-bad-render)
- [Turn vague feedback into a revision](#turn-vague-feedback-into-a-revision)
- [AI video diagnosis](#ai-video-diagnosis)
- [AI video direction](#ai-video-direction)

Use the [production and finishing glossary](video-production-vocabulary.md) for related techniques and the [glossary data](video-production-vocabulary.json) for the sources and Jev results. A linked source may use broader terminology than the revision label in this guide.

## Diagnose a bad render

1. **Watch it at speed first.** Mark the first frame or time range where the problem becomes noticeable. Then step through the first, middle, and last frames, plus any frame where hands, props, or a transition hide the subject.
2. **Pick an invariant.** Identify the exact element that must stay fixed in object space or screen space. Use the approved label artwork, a package silhouette, UI recording, camera horizon, or point of contact as the reference.
3. **Choose the smallest repair.** A stable clip with a broken logo may need a tracked overlay. A shape that changes throughout the shot may need a new constrained take or a rigged render. When the real UI must be legible, use a capture or composite.
4. **Check the repair in the final edit.** Play through adjacent shots at delivery size, inspect around occlusions, and confirm that intended highlights and movement survived.

### Turn vague feedback into a revision

| Vague feedback | Send this instead |
| --- | --- |
| “The package keeps changing.” | The front label shifts relative to the bottle between 0:01 and 0:02. Track the supplied artwork to the bottle and keep the cap, shoulder, and lettering fixed through the turn. |
| “The scene is wobbly.” | The table edge bows while the camera should be locked. Stabilize the table plane and keep the bottle’s rotation as the only motion. |
| “The demo looks fake.” | The Export button deforms before it gets clicked. Insert the actual capture, corner-pin it to the phone, and use a matte so the thumb passes over the display. |
| “She’s skating.” | The right foot slips during its planted phase. Pin the heel and toe to the floor from first contact through the weight transfer. |
| “The bottle floats.” | The darkest part of the shadow detaches when the product shifts. Anchor a contact shadow to the base and keep the larger cast shadow consistent with the light. |
| “The close-up shimmers.” | The printed texture changes every few frames during the pan. Lock the texture to the packaging and check fine lettering at delivery resolution. |

### Copy-ready repair brief

> **At 0:01.4–0:02.2**, the logo drifts and the letters warp as the bottle turns. Keep the original camera move and hand performance. Track the approved label art onto the bottle so the mark stays registered to the same surface. Preserve the underline, letter spacing, cap shape, and the natural moving highlight. Review entry, midpoint, and exit frames, then play the shot at speed.

## AI video diagnosis

- **Subject identity drift** — The same intended subject gradually changes defining visual features during or between shots. [Source](https://arxiv.org/html/2510.19193v2)
  - **Revision** · Preserve the same heel profile, eyelet count, sole shape, and stitching pattern throughout all shots.
- **Logo drift** — A mark changes position relative to the surface or mutates across frames. [Source](https://arxiv.org/abs/2505.04946v1)
  - **Revision** · Use the original logo artwork as an overlay attached to a tracked product surface. Check the first, middle, and last frames for changes in relative position, scale, or letter shapes.
- **Warped lettering** — Characters bend, swap, or become unreadable over time. [Source](https://arxiv.org/abs/2609.36598v3)
  - **Revision** · Replace the distorted words on the package with the approved label artwork. Track the label to the package so its letters stay stable, readable, and unchanged as the package moves.
- **Temporal flicker** — Brightness or appearance changes sharply between nearby frames without a motivated change. [Source](https://arxiv.org/html/2601.18340v2)
  - **Revision** · Keep exposure and the backdrop tone stable through the turn. Preserve the deliberate specular movement on the cap.
- **Texture swimming** — A surface texture appears to slide over the object instead of following its geometry. [Source](https://arxiv.org/html/2611.22673)
  - **Revision** · Lock the woodgrain to the handle so each knot stays anchored as the handle rotates.
- **Texture shimmer** — Fine details sparkle or alternate from frame to frame during motion. [Source](https://arxiv.org/html/2308.09091v2)
  - **Revision** · Stabilize the fine fabric weave through the pan, keeping its pattern and avoiding high-frequency flashing.
- **Geometry drift** — A consistent object subtly changes its size, profile, proportions, or other structural features. [Source](https://arxiv.org/html/2605.18365v1)
  - **Revision** · Keep the cap height and bottle shoulder curvature fixed as the product rotates from front to side view.
- **Object popping** — An element appears or vanishes between frames without an entrance, exit, or occlusion. [Source](https://arxiv.org/abs/2605.15185v1)
  - **Revision** · Keep all four fasteners present from the first to last frame, including after the lid moves out of their way.
- **Identity swap after occlusion** — A subject returns from behind an obstruction with different identifying features. [Source](https://arxiv.org/abs/2605.15185v1)
  - **Revision** · Keep the same navy bag and the same buckle when it emerges from behind the shelving.
- **Sliding contact shadow** — The shadow at the point of contact moves independently of the subject or floor plane. [Source](https://docs.blender.org/manual/en/4.0/render/layers/passes.html)
  - **Revision** · Anchor the shadow to the bottle’s footprint as it slides and rotates under a stationary light.
- **UI morphing** — Interface controls, labels, or panels mutate between frames without an intended change. [Source](https://arxiv.org/abs/2609.36598v3)
  - **Revision** · Swap in the actual UI capture for the whole display. Compare the control shapes and labels on the first frame and just before the click, then show only the real state change.
- **Unmotivated camera drift** — The framing, horizon, or orientation wanders during an intended lock-off. [Source](https://help.runwayml.com/hc/en-us/articles/47313504791059-Camera-Terms-Prompts-Examples)
  - **Revision** · Hold the camera and vanishing lines fixed for the whole shot while only the product rotates.
- **Background breathing** — Parts of a static backdrop slowly expand, contract, or warp across the shot. [Source](https://arxiv.org/html/2510.19193v2)
  - **Revision** · Lock the wall and shelf edges to the original plate and let only the presenter’s sleeve move.
- **Foot sliding** — A planted foot continues moving across the ground during its contact phase. [Source](https://blenderartists.org/t/how-do-i-prevent-feet-sliding-in-walk-cycle-along-path/661463)
  - **Revision** · Pin the front foot to the floor for the two contact beats and move the torso over the planted foot.
- **Edge chatter** — A keyed or masked contour jitters between frames. [Source](https://helpx.adobe.com/after-effects/desktop/roto-brush-and-refine-matte/roto-brush/roto-brush-refine-matte.html)
  - **Revision** · Stabilize the hair matte against the original plate and retain the intentionally moving strands.
- **Edge halo** — An unwanted colored or bright outline appears around a composited foreground. [Source](https://helpx.adobe.com/premiere-elements/desktop/special-effects-basics/effects-reference.html)
  - **Revision** · Remove the pale border around the bottle by correcting the matte interpretation and inspect it over dark and light.
- **Ghosting** — Blending or alignment errors leave faint duplicate shapes behind a moving subject. [Source](https://helpx.adobe.com/premiere-elements/desktop/special-effects-basics/effects-reference.html)
  - **Revision** · Remove the second faint outline on the rotating label. Use the original cadence if retiming still smears the lettering.
- **Rolling shutter wobble** — Line-by-line capture during motion can bend otherwise straight geometry. [Source](https://helpx.adobe.com/archive/en/after-effects/cc/2015/after_effects_reference.pdf)
  - **Revision** · Correct the wobble on the vertical shelf posts before tracking the label insert.
- **Stabilization warp** — Correction introduces visible distortion in areas that should remain rigid. [Source](https://helpx.adobe.com/mena_ar/after-effects/how-to/stabilize-footage.html)
  - **Revision** · Reduce the stabilizer’s corrections until the door frame stays straight across the handheld move.
- **Background continuity** — Static location and set details remain consistent across cuts or time. [Source](https://arxiv.org/html/2510.19193v2)
  - **Revision** · Match the angle and positions of the same window, table, and poster across all three cuts. Confirm no props change or disappear unless the action moves them.

## AI video direction

- **Reference image** — A supplied frame or design anchors subject identity, layout, or appearance. [Source](https://help.runwayml.com/hc/en-us/articles/40042718905875-Creating-with-Gen-4-Image-References)
  - **Prompt** · Use the clean front packshot as the visual reference for the packaging, and preserve the original proportions in the shot.
- **First-frame conditioning** — A supplied opening image anchors the starting appearance and composition of a generated shot. [Source](https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide)
  - **Prompt** · Use the approved side-angle still as the first frame, then animate only the box opening.
- **End-frame conditioning** — A supplied final image constrains the shot to reach a specified ending composition. [Source](https://help.runwayml.com/hc/en-us/articles/34170748696595-Creating-with-Keyframes-on-Gen-3)
  - **Prompt** · Supply the approved two-bottle still as the final frame reference where the tool supports it. Set the motion to settle into that layout and hold it for the final twelve frames.
- **Locked-off shot** — The viewpoint is fixed relative to the scene for the entire shot. [Source](https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide)
  - **Prompt** · Lock the camera, focal length, and horizon while the bottle turns on the fixed table.
- **Subject-only motion** — The subject moves while camera, lighting, or background cues stay fixed. [Source](https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide)
  - **Prompt** · Animate only the cap turning. Keep every background edge and light fixed through the cut.
- **Video plate** — A base clip is used behind, or as the anchor for, additional composite layers. [Source](https://www.youtube.com/watch?v=6px3JMeOQXU)
  - **Prompt** · Keep the filmed hand and package as the plate, then composite the brand label separately with a tracked matte.
