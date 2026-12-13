[← Animated gallery](../README.md)

# Play the launch scenes

Download the [repository ZIP](https://github.com/AdamBerri/video-vocab/archive/refs/heads/main.zip), extract it and open **`examples/launch/index.html`** in Chrome. Keep the folders together so the player can load the fonts and drawings. No install, account or server is required.

The player draws eight silent Canvas scenes one at a time. Pick a scene, drag the timeline or choose quarter speed. Use **Space** to play or pause, **← →** to step a frame and **[ ]** to change scenes. Reduced motion starts each scene paused. The site walkthrough between the fourth choice and the prompt was a separate screen recording. Its link below opens the illustrated example in the live player.

| Scene and source | Original time | Editing idea |
| --- | --- | --- |
| [The opening question](art.js#L481) | 0.00–3.47s | A mountain sunrise gives way to a question that loses its letters. |
| [The spellbook](art.js#L705) | 3.47–6.93s | Use the passing pages to reveal a wall of moving examples. |
| [Whip pan](art.js#L857) | 6.93–8.67s | Hide the palette swap in the fastest part of the sideways move. |
| [Paper tear](art.js#L930) | 8.67–10.40s | Split both edges along one jagged line and carry the type with the paper. |
| [Ink spread](art.js#L1015) | 10.40–12.13s | Let a growing ink mask expose the next title. |
| [Through the O](art.js#L1058) | 12.13–13.87s | Center the hollow letter, then move the viewer through it. |
| [Player walkthrough](https://frametricks.com/#type-portal?level=70&seconds=2) | 13.87–19.07s | Try the filmed settings at 70% zoom speed and a two-second loop. |
| [Into the sunrise](art.js#L1184) | 19.07–24.27s | Make the O in the instruction open onto a moving mountain landscape. |
| [The closing mark](art.js#L1353) | 24.27–27.73s | Settle on the brand and draw an underline beneath the destination. |

## Adapt the effect

For the sunrise, change the text around the O in [the prompt scene](art.js#L1184). Keep the letter as the last character of its line. The center of the O determines both the mask and the start of the push. Adjust the [landscape](art.js#L325) to change the view behind it.

[Scene timings](scenes.js) use zero-based frames at 60 fps and exclude the end frame. GitHub previews sample every fourth frame. [Playback controls](player.js) handle looping and seeking. The filmstrip and the gallery reuse the [main drawing functions](../../hype/motion/draw.js) and [additional scenes](../../hype/motion/scenes/).
