# UX research and recommendations

## Evidence and application

| Basis | Application to TorahLev | Evaluation |
| --- | --- | --- |
| NN/g status visibility, error recovery, and recognition heuristics | Label the next available action and every lock reason. Show saving, saved, retry, and session-expired states close to the submission. Keep the completion screen until the learner chooses to leave. | Measure first-attempt completion, recovery after failed saves, and successful return to the same lesson. [NN/g usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) |
| WCAG 2.2 AA | Ensure keyboard and touch alternatives for drag operations, visible and unobscured focus, adequate target size and contrast, reflow at 320 CSS pixels, and programmatically announced status messages. Mark Hebrew passages with `lang="he"` and suitable direction. Verify niqqud against the actual font and line height. | Keyboard and screen-reader runs, zoom and touch checks, and automated checks as a supplement. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [W3C language and direction](https://www.w3.org/International/questions/qa-html-dir) |
| Cognitive load and scaffolding | Keep instructions beside the interaction and provide a worked sample on unfamiliar screens. Use existing scripts and word/phrase material as supports. Remove prompts once students demonstrate familiarity. | Compare error rate and time to first correct response for novice learners. [Sweller, 1988](https://doi.org/10.1207/s15516709cog1202_4) · [Wood, Bruner and Ross, 1976](https://doi.org/10.1111/j.1469-7610.1976.tb00381.x) |
| Comprehensible input | Preserve the approved Hebrew materials and sequence. Offer access to replay, contextual cues, and optional glosses around existing listening and reading tasks. The strength of the evidence varies by implementation and learner level. | Compare immediate understanding and delayed recall. Keep glosses compatible with the intended task. [Krashen, Principles and Practice in Second Language Acquisition](https://www.sdkrashen.com/content/books/principles_and_practice.pdf) |
| Retrieval practice and distributed practice | Use existing quiz and flashcard material for a visible review entry point and opportunities to recall answers before seeing them. The literature supports retrieval and spacing broadly. Course-specific intervals and thresholds need testing. | Measure delayed recall and completion over several sessions. [Roediger and Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x) · [Cepeda et al., 2006](https://doi.org/10.1037/0033-2909.132.3.354) |
| Formative feedback | Show the target, the student's response, and a specific correction. Keep completion results actionable and avoid silently crediting an unanswered activity. | Measure whether a learner can correct the same error on a new item. [Hattie and Timperley, 2007](https://doi.org/10.3102/003465430298487) |
| Mobile-first interaction | Keep the primary control in view at narrow widths while ensuring it never hides keyboard focus or Hebrew text. Provide discoverable audio play/replay and recovery controls. | Test touch, keyboard, mobile Safari, Android Chrome, and text zoom. [W3C mobile accessibility guidance](https://www.w3.org/WAI/standards-guidelines/mobile/) |

## Comparable product patterns

This is a desk comparison based on public product descriptions and established patterns. The current signed-in implementations and their outcomes were not independently measured during this pass.

| Platform | Pattern to evaluate for TorahLev |
| --- | --- |
| Duolingo | A visible sequence with one clear next action and practice entry points. Preserve TorahLev's lesson structure and avoid treating streaks as mastery. [Duolingo learning path](https://blog.duolingo.com/new-duolingo-home-screen-design/) |
| LingQ | Audio and readable text with on-demand vocabulary lookup. Consider progressive access to glosses in existing TorahLev texts. [LingQ](https://www.lingq.com/) |
| Busuu | A plan and review surfaces that complement structured lessons. Consider a clearer return to the next scheduled TorahLev activity. [Busuu](https://www.busuu.com/) |
| Memrise | Replayable input and short review sessions. Consider reusing existing Hebrew audio with consistent play and replay controls. [Memrise](https://www.memrise.com/) |
| Khan Academy | Distinct practice and mastery signals. Separate progress messaging from rewards where the existing activity model supports it. [Khan Academy mastery system](https://support.khanacademy.org/hc/en-us/articles/115002552631-What-is-the-Khan-Academy-Mastery-System) |

Specific visual preferences, such as a compact card layout or a single-column mobile path, are design hypotheses. Compare them with the existing interface using completion, reflow, and accessibility tests. Changes to methodology, grading, or sequencing beyond recovery from missing configuration require owner approval.
