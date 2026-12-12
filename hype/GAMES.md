# AAA game trailer openings

Each opening has a cue in the publisher’s launch or release trailer, a related software example and a prompt for adapting the move. Open the game’s Steam page and select the trailer named below. The player starts at the relevant beat, which can follow a rating or studio card.

[Build the player](../README.md#play-it) · [Source records](../skills/hype-cuts/game-openings.json) · [Review scores](game-review.json) · [Method](#how-we-selected-openings)

[Forza Horizon 6](#game-257270546) · [Resident Evil Requiem](#game-257293410) · [Indiana Jones and the Great Circle](#game-257076561) · [Star Wars Outlaws](#game-257058467)

<a id="game-257270546"></a>

## Forza Horizon 6 · Hide a cut in the bridge

[Forza Horizon 6](https://store.steampowered.com/app/2483190/) · Forza Horizon 6 Launch Trailer · 13.45–20.89s

**Foreground wipe** · Setup 16.34s → Payoff 19.68s

The camera races sideways past a service station. Bridge beams fill the foreground, then slide clear to reveal a skyline. A low angle puts the yellow car right on top of us.

The yellow car is now large in the foreground. Scrub back three seconds and watch how little of the road was visible behind the beams.

Try it in software with [Smear past the shelves](RESEARCH.md#smear-past-the-shelves), [Runway · Runway Agent](https://shipscenes.com/v/if-have-notes-runway-agent-has-it-handled) at 13.50s.

> Track right past a row of project cards. Push a divider close enough to cover the lens for three frames. Switch workspaces under that cover, keep the same speed, then drop to a low angle as the selected card races toward us.

The authors describe a wipe as a boundary revealing the next scene. That boundary can take a geometric shape. [Wipe Scene Change Detection in Video Sequences](https://research-information.bris.ac.uk/ws/files/3015445/Fernando2_IEEE_ICIP_1999.pdf) · Fernando et al. (1999) · §3 · Wiping

<a id="game-257293410"></a>

## Resident Evil Requiem · Bring the file photo to life

[Resident Evil Requiem](https://store.steampowered.com/app/3764200/) · 07_RE9_LaunchPV_Multi_US_FullHD_ESRB.mp4 · 9.62–12.91s

**Portrait match** · Setup 11.34s → Payoff 11.98s

A portrait on a computer screen fills the frame. The cut lands on the same woman looking up, now in the room. The bright screen gives way to deep shadow.

The face is still close to the center, but the edge of the document is gone.

Try it in software with [Billboard pullback](RESEARCH.md#billboard-pullback), [MiniMax · H3 Image](https://shipscenes.com/v/minimax-official-meet-minimax-h3-image) at 13.33s.

> Push into a profile portrait until the eyes fill the middle third. Match their size and position in a filmed portrait. Cut on the still pose, remove the interface and let the first blink start the next shot.

A match cut can connect different scenes through similar framing or composition. [Match Cutting: Finding Cuts with Smooth Visual Transitions](https://arxiv.org/abs/2210.05766) · Chen et al. (2022) · Abstract · matched framing

<a id="game-257076561"></a>

## Indiana Jones and the Great Circle · Carry the light between worlds

[Indiana Jones and the Great Circle](https://store.steampowered.com/app/2677660/) · Launch Trailer EN · 2.62–9.47s

**Cross-dissolve** · Setup 4.35s → Payoff 6.17s

A shaft of light in a dark ruin dissolves into a sunlit desert. A walking figure fades across the distant buildings before the image returns to a green canopy.

The walker is translucent. The roofline of the next shot is already visible through the torso.

Try it in software with [Color-code a location cut](RESEARCH.md#color-code-a-location-cut), [Perplexity · Teammates](https://shipscenes.com/v/perplexity-teammates-introducing-work-they-take-jobs) at 52.83s.

> Place a narrow shaft of light above the desk. Dissolve it into the same bright area on an open canvas. Overlap the operator’s silhouette with the canvas for twelve frames, then return to a darker wide view with the highlight still in place.

Piet shows the dominant colors of a whole video separately from a timeline of scene colors. [Piet: Facilitating Color Authoring for Motion Graphics Video](https://arxiv.org/abs/2403.02199) · Shi et al. (2024) · §4.1 · Scene Palette

<a id="game-257058467"></a>

## Star Wars Outlaws · Cut from ignition to a speck

[Star Wars Outlaws](https://store.steampowered.com/app/2842040/) · Launch Trailer · 10.47–15.72s

**Extreme scale cut** · Setup 13.12s → Payoff 13.96s

A rider fills the open doorway. A bright exhaust flare launches the vehicle out of the shadow. The next shot makes the rider a tiny moving point under a mountain.

Look near the bottom of the frame. The scale of the mountain makes the movement read as a thin trail.

Try it in software with [Rooftop giant](RESEARCH.md#rooftop-giant), [Figma · Weave with Marble](https://shipscenes.com/v/figma-weave-marble) at 11.83s.

> Fill the frame with the item leaving its queue. On the first acceleration, cut to a wide map of the entire pipeline. Continue the move in the same direction as a single bright point, leaving a thin trail for two seconds.

Familiar objects can supply a reference for interpreting unfamiliar sizes in a constructed scene. [Cinematic Techniques in Narrative Visualization](https://arxiv.org/abs/2301.03109) · Conlen et al. (2023) · §3.1 · Resolution of scale

## How we selected openings

We use AAA as an editorial label for major studio releases. We did not estimate production budgets. We used Context.dev to find launch and release trailers on Steam and sampled the first 24 seconds of 34 new candidates at three frames per second. Some Steam titles are internal filenames. Gemini Decision 1 scored 33 openings for composition, visual progression, movement and routine footage. One opening went unscored.

We inspected 12 short sequences separately. For each one, Gemini Decision 1 had to score the visible action at least 0.75, the cinematic composition at least 0.80 and the usefulness of the technique for a software launch at least 0.55. Jev 1.14.0 had to score both the academic summary and the specificity of the software prompt at least 0.75. Four passed. The pairings are editorial comparisons. These scores do not measure audience response.

Game footage streams from Steam. Audio can be enabled in the player. This review used silent frame samples. The prompts describe original software shots. The skill and site contain no copies of the trailers.
