---
name: video-vocab
description: Turn an informal video creation or editing request into an actionable prompt. Find relevant visual or audible examples, show an A/B comparison in chat, and translate the creator's choice into editing language.
---

# Video Vocab

Read the creator's note in context. Preserve their subject, footage, timestamps, aspect ratio, audio, timing and negative constraints. If they describe several edits, separate them and clarify the consequential uncertainty first. An explicit direction such as “hear the waves before we see the beach” already selects a J-cut. Name it and write the prompt directly unless they want a comparison.

Start with the offline catalog. From this directory run `node scripts/direct.mjs --list`, select the closest pair and inspect it with `node scripts/direct.mjs --card ID`. Run `node scripts/direct.mjs --pick ID B` with the chosen side to get an example prompt. Say when you chose a pair yourself. Preserve the creator's subject, duration and constraints.

For an optional model suggestion, use `node scripts/direct.mjs --live "EDITING NOTE"` only when the user has opted into sending that note to TypeSafe. The first Jev choice selects a family and the second selects a pair. Accept each choice only at probability 0.45 or higher, with a lead of at least 0.12 over the next option and a result other than `other`. For `clarify-scope`, ask a focused question. For `show-comparison`, describe the two options and wait for the creator's choice.

The [web index](references/web-comparisons.json) includes all 112 comparisons. Its preview URLs use the [local archive server](https://github.com/AdamBerri/video-vocab/blob/main/ARCHIVE.md#run-locally) on port 8080. The [studio collection](references/studio-vocabulary.json) contains the 64 new prompts and definitions, including 16 sound techniques. The [reading list](references/further-reading.json) provides additional sources by term.

For the 11 locally illustrated comparisons, locate `scripts/clarify.mjs` relative to this skill. Pass the editing note as a single argument using a process argument array or safely quoted shell input. Send only the description needed to select examples.

For paid social, product animation, software demos, and branded motion graphics, start with the relevant section of the [animation and digital marketing glossary](references/marketing-animation-vocabulary.md). Use its definitions and examples to make the requested shot or edit concrete. If the note could mean two techniques, describe what the viewer would see in each and use a comparison card when the catalog has the right pair. Preserve the creator's exact brand assets, approved claims, and placement constraints when adapting an example.

Use the [production and finishing glossary](references/video-production-vocabulary.md) for animation looks, lighting, compositing, review materials, and delivery variants. For feedback on a render, open the [AI video troubleshooting guide](references/ai-video-troubleshooting.md). Identify the affected element and time range, state what should stay consistent, and write the smallest practical repair. When exact product artwork or UI text must survive, use the supplied art or screen recording as a tracked insert when the workflow supports it.

In an MCP Apps host, call `show_video_comparison` with `comparison_id` to open a pair locally. Passing only `note` uses optional live routing. The displayed card plays both examples together and offers sound for audio comparisons. Wait for the creator's card selection or typed reply. The host may deliver a click as a new message or include it as context with their next message. Use that selected term and any qualification to write the prompt in step 4. For a scope question or provider error, use the text result. When the client only displays text, use the inline media path below.

1. Choose an illustrated pair with `node scripts/clarify.mjs --list`, then run `node scripts/clarify.mjs --card title-motion` with its ID. With permission and a configured key, `--live "Make the title pop when it slides in."` can suggest a comparison from an editing note.
2. When a card includes a preview, embed the returned `preview` **in the conversation** using the client's image syntax and absolute local path. For an audio pair, link or embed `listen` as well. Say what to watch or listen for and ask one short question in the creator's words. Keep the A/B labels consistent with the picture. Accept “neither,” a combination, or a change such as “B, but softer.” In text-only clients, describe the two observable changes. If a returned comparison conflicts with an explicit constraint, use a better example or ask for the missing detail.
3. For `clarify-scope`, ask what part of the video they want to change or what should happen at a particular moment. Use `possible_dimensions` only when relevant. For an uncovered effect, acknowledge the gap and translate the user's description directly if possible. Avoid manufacturing a close match.
4. After the choice, use `node scripts/clarify.mjs --pick title-motion B` with the actual pair and selection. Return a copy-ready instruction naming the technique, its subject, the change over time, and its endpoint. The example settings in the catalog belong to the illustrated scene. Adapt them to the user's footage, duration and feedback. When an engine is specified, use its units and project frame rate. When only flat footage is available, describe the practical approximation or the extra material a true camera move needs.
5. For a prompt-writing request, finish with the prompt. For a requested edit, carry the clarified direction into the existing editing workflow.

## Provider and offline paths

The helper uses Node 22+ and reads `TYPESAFE_API_KEY` from the environment only for live requests. These requests use the configured account’s quota. The `--request NOTE` command emits the exact typed question and criteria. An alternative decision model can answer it and pass a JSON response to `--result FILE NOTE` containing a model identifier and `answers.comparison` with `type: "choice"`, `choice` and a probability for each option in `probabilities`. If the decision model is unavailable, say that you selected the examples yourself, run `--list`, then `--card ID` and show the resulting media. The card also includes a link to a publisher's worked example for anyone who wants to see the technique in context.

The catalog at [references/catalog.json](references/catalog.json) contains source links, definitions, sample prompts and the fixed A/B order. It travels with the skill and all examples work locally.
