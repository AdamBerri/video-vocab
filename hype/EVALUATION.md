# Search and prompt evaluation

The player ranks matches locally. It uses company and product names, observed actions, technique tags and everyday language for the edit. It weights distinctive terms, favors phrases in order and treats common editing expressions as synonyms. Generic example prompts are excluded so an incidental prop cannot match an unrelated film. The browser never sends searches to a research provider.

## How to reproduce the checks

Run `node hype/evaluate.mjs` to see the counts or add `--json` for the ranked IDs. CI runs `node hype/evaluate.mjs --check` through the player checks. This also checks exact titles, all tag filters, saved results and Studio isolation. No API key is needed.

The [regression file](search-cases.json) defines acceptable shot IDs or technique IDs. A positive case needs one of those in its first three results. A negative case must stay empty. These cases informed tuning, so the counts describe regression coverage. They do not estimate performance on unseen searches.

| December 11 evaluation | Before changes | After tuning |
| --- | ---: | ---: |
| 58 editing requests and 6 empty-result controls | 15/64 | 64/64 |
| 21 editing notes from the earlier library | 11/21 on the first revision | 21/21 |
| 29 additional comparison questions | 3/29 on the first revision | 22/29 |

The broader comparison questions test whether a launch shares an old teaching technique, even if the original example concerns a physical product. They remain exploratory. For example, a request to light a bottle two ways has no direct launch reference. Returning nothing is safer than implying the film shows a bottle.

## Results for 137 launches

The current regression set contains 111 positive requests and six unrelated controls. All 111 retrieved an accepted shot or tag in the first three. The accepted result ranked first for 106. All six controls returned nothing.

Jev 1.14.0 gave an accepted result at least 0.75 on text relevance for 107 of the 111 positive requests. The remaining four need an editorial decision.

| Request | What the closest result actually shows |
| --- | --- |
| Time saved | Manual keyframe drags fall to zero. There is no elapsed-time comparison. |
| Stop scrolling | Several openers interrupt the visual pattern. The examples do not establish audience behavior. |
| Preserve a chat bubble through Send | The same wording carries through a layout change. The original speech bubble does not persist. |
| Music swelling across a cut | The Studio sound effect dips before the title appears. |

All 137 shot prompts and 79 technique prompts passed both text checks at 0.75. These scores assess the wording. The visual selections and viewing notes come from editorial inspection. The Studio timing examples use percussive effects. A score for a music-related search does not establish a soundtrack match.

## Earlier checks on 110 launches

This earlier round included eight more editing requests. Five missed the original top three. All eight now return an accepted example first, bringing the regression set to 93 cases including six empty-result controls. Jev found at least one qualifying text match in the first three for 70 of 87 positive requests. These are different measures. Seventeen positive requests still need judgment when picking a reference.

Jev also reviewed the revised 110 shot prompts and 79 technique prompts. All 189 cleared 0.75. The separate [research review](research-review.json) checks the support for each published finding and the specificity of its editing prompt. The [research index](RESEARCH.md) explains the limits of these checks.

## December 11 text review

Jev 1.14.0 compared each positive request with each returned result in its first three. A result needs 0.75 or better on the [published rubric](evaluation-rubric.json). Among the 79 positive regression requests, 63 had a result that met that threshold. The six empty-result controls are excluded. The 16 flags include audio timing, implicit time savings and transitions that are difficult to verify from still descriptions. Review the linked footage before claiming those effects.

The same evaluator checked the 100 shot directions and 79 reusable technique prompts for usefulness and alignment. It accepted 146 before revision and 178 after revision. The pool-to-turntable shot remains an editorial exception. Its physical visual metaphor is specific to that film. Scores judge supplied text and do not certify rendered output, audio or viewer preference.

## Improving the library

For a failed request, first distinguish a missing phrase from a missing example. Research the visual action and its common names through Context.dev. Keep the publisher link and verify the method against the actual shot before changing a tag. A researched reference is a lead until reviewed. Add a regression case, rerun evaluation, and preserve the existing negative controls. Use synthetic editing requests and public source material only.
