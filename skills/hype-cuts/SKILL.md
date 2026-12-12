---
name: hype-cuts
description: Find one editing technique for a high-energy SaaS launch video. Show a real example with the source, a time range and a specific prompt, or use an original studio clip.
---

# Hype cuts

For game openings use only the selected AAA trailers in [game-openings.json](game-openings.json). Show one at a time. Name the game, trailer and technique, give the in and out points, then compare the setup at `setup` with the payoff at `inspect` using the viewing note. All times are seconds from the start of the original trailer. Link the official Steam page and identify the listed trailer when several are available. Use the HLS URL only for reference playback. Find the study in the game file’s papers or the main research file’s papers. Its `saas` field points to the related lesson ID in [research.json](research.json). Use the related film if the creator wants a software comparison. Adapt the motion to an original product shot with the supplied prompt. Leave any franchise characters and footage in the credited reference.

For a standout cut, a fusion, a second moment from the same launch, a research question, a named research technique or a request for academic sources, start with [research.json](research.json). Match one lesson using its title, category, terms or cited authors. Look up its `shot` in [launches.json](launches.json) by ID and its `paper` in the `papers` dictionary. Use the film’s source links. When the lesson has its own `start`, `end` and `tags`, use those fields even if the tag list is empty. Otherwise inherit them from the film. Always use the lesson’s own `inspect`, `notice`, `description` and `prompt`. Different lessons from the same film can occur over a minute apart.

Describe the visible edit separately from the paper’s finding. Cite authors, year, title, locator and URL. Preserve qualifications such as abstract-only evidence. Credit the editing suggestion as an adaptation. The sources do not establish that a launch used a particular study or improved sales, retention or attention. If the request is ambiguous, choose the lesson that best matches the visible action and give one example.

For other requests, start with [launches.json](launches.json). Pick one technique that fits the requested moment. Respect a named company or move. Match the intended result, such as showing three outputs at once, revealing the brand or building suspense before the first click. If the request is too broad, ask which shot needs work.

Look up each ID in the launch record’s `tags` array in [techniques.json](techniques.json). For a named technique, filter by its exact ID or display name. If the user asks for another example of the same move, keep the tag and change the company where possible. Use the shot's own prompt by default. For a reusable technique, use that tag's prompt and adapt its subject to the actual brief. Its optional `studio` field gives a second variation. Use one direction at a time.

For a request in plain language, compare the action, subject and desired outcome with [search terms](search-terms.json) and the actual shot description. Check that the reference really demonstrates the requested action. A technique prompt is an adaptation and can contain details absent from the film. When sound drives the request, prefer a verified sound example in Studio unless the launch has direct evidence of that cue. If a match is only approximate, say what differs.

Show one example. Give the technique, company and product, then link the full film using `release` and the original post using `source`. Give the `start` and `end` times in seconds from the start of the film. Call out the action at `inspect` using `notice`. If playback is supported, stream only this interval of `video`. Keep the credited links if playback fails. Streaming requires internet access. The film is a reference for the edit. Never supply it as stock footage or imply it was made for the user.

Adapt `prompt` to the user's footage. Name the action, when it starts and stops, and what stays fixed. Preserve supplied timing, wording, identity and brand constraints. Add sound direction only when useful. The times are approximate visual cues. Avoid inferring the tools, audio or production process from them.

For original examples, offline work, or moves absent from the launches, read [effects.json](effects.json). The packaged studio clip lives at `media/<id>.mp4` relative to this folder. Studio cues are zero-based frame numbers at 60 fps. Preserve the timing when converting to another frame rate, except for a requested single-frame accent. Use the user's own subject instead of carrying the sample hardware or lettering into the brief.

Keep the same selection until the creator asks for another. Apply revisions directly to that one prompt.
