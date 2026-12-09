# Decisions

| Date | Decision | Rationale |
| --- | --- | --- |
| 2026-12-09 | Branch from main at `2a7c5c09`. | Remote head matched the supplied checkout. GitHub showed no open PRs and listed main and oldLessonStructure. |
| 2026-12-09 | Apply a first-activity prerequisite only when the first activity has a launch link. Keep completed activities available for review. | The previous UI blocked all follow-on activities even when the configured prerequisite could never be launched. An available, unfinished first item still gates uncompleted activities. |
| 2026-12-09 | Keep unavailable entries visible and in the existing progress totals. | Learners can identify missing content, and the application avoids silently crediting unfinished work. Required versus optional denominator policy needs a product decision. |
| 2026-12-09 | Verify with synthetic component fixtures while production access is blocked. | This establishes the rendering failure and fixes its render path without writing production data. Production occurrence and downstream completion require browser and database coverage. |
