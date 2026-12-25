# Test matrix

## Local merge-preparation verification — 2026-12-09

Base: `e26b398c` (fetched `origin/main`); branch: `codex/hebrew-verbs-merge-ready`. Tests use synthetic component data or static Hebrew chart data. No authenticated student session, student records, production writes, or persistent rewards were exercised. Viewport is not applicable to these server-rendered assertions; the earlier phone-width visual review is recorded separately in `docs/hebrew-verbs/README.md` and was not rerun in this pass.

| Command / check | Before and after evidence |
| --- | --- |
| `git fetch origin main` and ancestry check | Base equals remote main; no merge conflicts. |
| `pnpm verbs:validate` | Pass: 107 verbs, 642 tables, 3,531 cells; corpus sources, normalization, row keys, metadata, and colors verified. |
| `pnpm test:verbs` | Pass: ten morphology/Unicode/irregular/highlighting scenarios. |
| `pnpm test:verbs:render` | Pass: actual desktop charts and mobile cards render every expected form exactly once, 7,062 cells. Unavailable explanations and reconstruction labels preserved. |
| `node --import tsx scripts/test-hebrew-verb-rendering.ts --source-root /private/tmp/torahlev-main-baseline-e26b398c` | Expected failure on clean main: mobile past chart drops supplied red highlighting. Current component passes. |
| `pnpm test:sidebar` | Before fix: `ReferenceError: BookOpen is not defined` for course 12. After two imports: English icons, 24 course/locale contexts, and friend-only prayer gate pass. |
| `node --import tsx scripts/test-public-course-activity-browser.ts` | Pass: five prerequisite/review scenarios and all 13 scheduled activity link mappings. |
| `node --import tsx scripts/test-flashcard-scheduler.ts` | Pass. |
| Generator replay and SHA256 comparison | `python3 scripts/hebrew-verbs/build.py` leaves every chart and JSON review artifact byte-identical. |
| `pnpm lint` on branch and clean main | Both pass with zero errors and one unchanged `hooks/useSocket.ts` dependency warning. |
| `tsc --noEmit --incremental false` | Stops on pre-existing `downlevelIteration` deprecation with TypeScript 6. |
| `tsc --noEmit --incremental false --ignoreDeprecations 6.0`, branch vs clean main | Same diagnostics before sidebar fix, with generated Next types aligned. After fix: two missing-icon diagnostics removed, zero new diagnostics. Remaining baseline failures are open. |
| `pnpm build` | Initial sandbox attempt failed fetching Google Fonts. Network-enabled build passed, including a second complete build after the sidebar fix. Types are skipped by the existing Next configuration. |
| `git diff --check` | Pass. |

No live progression, persistence, concurrency, audio, or browser accessibility claim is made from the static render tests. Existing staging milestones remain below.


## Executed checks

| Check | Result |
| --- | --- |
| Introduction missing media ID, then quiz | Base fails on missing quiz link. Patched component marks introduction unavailable and links to the quiz as the next activity. |
| Working introduction pending | Patched component links to the video and keeps the quiz gated. |
| Working introduction completed | Patched component links to the quiz. |
| Disabled introduction | Patched component omits the disabled entry and links to the quiz. |
| Completed quiz with a currently unfinished introduction | Patched component links to the quiz for review. |
| Course render regression | Pass with `node --import tsx scripts/test-public-course-activity-browser.ts`. Server-rendered fixtures use the production component. |
| Scheduled URLs | Pass for all 13 activity definitions with configured fixture references. Checks route files and lesson, enrollment, activity, and return parameters. |
| Production build | Webpack compilation failed while fetching Google Fonts in the Cloud environment. |
| Flashcard scheduler suite | Pass with `node --import tsx scripts/test-flashcard-scheduler.ts`. |
| Focused ESLint | Pass on changed component and regression script. |
| Type check | Default check stops on deprecated `downlevelIteration` with TypeScript 6. Retrying with `--ignoreDeprecations 6.0` surfaces errors outside the changed files, including public-course typing. |
| Production Chrome | Blocked by `ERR_TUNNEL_CONNECTION_FAILED` while opening the homepage. |

## Coverage still needed

| Area | Activity or workflow | Current status |
| --- | --- | --- |
| Catalog and roles | Guest, anonymous sign-in, non-enrolled, enrolled, group member, group owner, admin | Source entry points identified. Runtime blocked by access and fixture data. |
| Scheduled media | Introduction (script), Part B, Review, Video, Song | Introduction gate tested with render fixtures. End-to-end media and completion pending for all five. |
| Scheduled vocabulary and practice | Words, Phrases, Flashcards, Quiz, Matchup, Opposites, Spelling, Scramble | Quiz card launch eligibility tested. Actual submissions, scoring, and course mapping pending for all eight. Flashcard scheduler unit checks passed. |
| Persistence | Enrollment updates, resume, reload, retry, repeated/concurrent completion, expiry, return from activity | Pending disposable database and test users. |
| Content | Missing scripts, stale IDs, zero vocabulary matches, optional and disabled entries, live per-course inventory | Missing ID and disabled fixtures tested. Live course rows unavailable. |
| Browser and accessibility | Chrome desktop, Firefox, WebKit, mobile portrait/landscape, keyboard, screen reader, zoom/text size, mixed RTL, niqqud, reduced motion | Pending runnable browser app and representative course content. |
| Broader site | Links, errors, CRUD, touch and keyboard, response time, media loading | Route inventory only. Runtime sweep pending. |

## Route inventory

Generated from tracked App Router page and handler entry points. Route groups are omitted. Treat this as a static inventory of implemented entry files. Runtime visibility and role requirements remain to be verified.

### Learner and public pages (62)

- `/`
- `/auth/signin`
- `/buttons`
- `/calendar`
- `/courses`
- `/courses/public/[id]`
- `/courses/study-group/[studyGroupId]/[courseId]`
- `/curriculum`
- `/dev-roadmap`
- `/he/construct-absolute`
- `/he/construct-absolute/conversion`
- `/he/construct-absolute/identify-form`
- `/he/construct-absolute/word-sort`
- `/he/dashboard`
- `/he/dictionary`
- `/he/flashcards`
- `/he/grammar-lessons`
- `/he/introduction`
- `/he/leaderboard`
- `/he/learn`
- `/he/letter-quiz`
- `/he/matchup`
- `/he/memorize`
- `/he/mistaken`
- `/he/music`
- `/he/music/[id]`
- `/he/number-quiz`
- `/he/opposites`
- `/he/prayer`
- `/he/prayer/[id]`
- `/he/quiz`
- `/he/scramble`
- `/he/scripture`
- `/he/scripture/[id]`
- `/he/sentence-builder`
- `/he/speed-quiz`
- `/he/spelling`
- `/he/stories`
- `/he/stories/[id]`
- `/he/syllables`
- `/he/tanakh-books`
- `/he/verbs`
- `/he/verbs/[binyan]/[id]`
- `/he/videos`
- `/he/videos/[id]`
- `/he/vocabulary`
- `/he/vowel-quiz`
- `/he/vowels`
- `/he/vowels/historic-short`
- `/he/vowels/sorting`
- `/help`
- `/learn`
- `/learnssss`
- `/lesson`
- `/lesson/[lessonId]`
- `/market`
- `/progress`
- `/study-group/[id]`
- `/study-group/[id]/messages`
- `/study-group/[id]/settings`
- `/test`
- `/timer`

### Admin pages (29)

- `/admin`
- `/admin/[...slug]`
- `/admin/challenge/[[...slug]]`
- `/admin/challengeOption/[[...slug]]`
- `/admin/challengeOptions`
- `/admin/challengeOptions/[...slug]`
- `/admin/challenges`
- `/admin/challenges/[...slug]`
- `/admin/construct-absolute-words`
- `/admin/construct-absolute-words/[...slug]`
- `/admin/course/[[...slug]]`
- `/admin/courses`
- `/admin/courses/[...slug]`
- `/admin/el-lesson-scripts`
- `/admin/el-lesson-scripts/[...slug]`
- `/admin/english-lesson-scripts/[[...slug]]`
- `/admin/generate-challenges`
- `/admin/grammar-lessons`
- `/admin/grammar-lessons/[...slug]`
- `/admin/lesson/[[...slug]]`
- `/admin/lessons`
- `/admin/lessons/[...slug]`
- `/admin/unit/[[...slug]]`
- `/admin/units`
- `/admin/units/[...slug]`
- `/admin/vocab-entries`
- `/admin/vocab-entries/[...slug]`
- `/admin/vocab-intros`
- `/admin/vocab-relations`

### API handlers (68)

- `/api/admin/impersonation`
- `/api/auth/[...nextauth]`
- `/api/award-points`
- `/api/challengeOptions`
- `/api/challengeOptions/[challengeOptionId]`
- `/api/challenges`
- `/api/challenges/[challengeId]`
- `/api/construct-absolute-words`
- `/api/construct-absolute-words/[id]`
- `/api/curriculum`
- `/api/curriculum/[courseId]`
- `/api/curriculum/[courseId]/lessons`
- `/api/el-lesson-scripts`
- `/api/el-lesson-scripts/[lessonScriptId]`
- `/api/english-lesson-scripts`
- `/api/english-lesson-scripts/[lessonScriptId]`
- `/api/flashcards/history`
- `/api/flashcards/review`
- `/api/flashcards/session`
- `/api/flashcards/settings`
- `/api/flashcards/status`
- `/api/flashcards/update`
- `/api/generate-challenges`
- `/api/grammar-lessons`
- `/api/grammar-lessons/[grammarLessonId]`
- `/api/guest`
- `/api/guest-course`
- `/api/he-lesson-scripts`
- `/api/he-lesson-scripts/[lessonScriptId]`
- `/api/he-music-library`
- `/api/he-stories`
- `/api/he-stories/[storyId]`
- `/api/lessons`
- `/api/lessons/[lessonId]`
- `/api/lessons/[lessonId]/challenges`
- `/api/preview-challenges`
- `/api/public-course-activity-options`
- `/api/public-course-activity-progress`
- `/api/public-courses`
- `/api/public-courses/[courseId]`
- `/api/public-courses/[courseId]/enrollment`
- `/api/public-courses/[courseId]/lessons`
- `/api/public/curriculum`
- `/api/public/curriculum/[courseId]/lessons`
- `/api/public/lessons`
- `/api/public/lessons/[lessonId]`
- `/api/public/lessons/by-ids`
- `/api/public/units`
- `/api/reduce-course-heart`
- `/api/spelling-completion`
- `/api/study-groups/[id]/courses`
- `/api/study-groups/[id]/courses/[courseId]`
- `/api/study-groups/[id]/join`
- `/api/study-groups/[id]/members`
- `/api/study-groups/[id]/messages`
- `/api/study-groups/[id]/schedule`
- `/api/study-groups/[id]/schedule/[scheduleId]`
- `/api/study-groups/[id]/schedule/options`
- `/api/units`
- `/api/units/[unitId]`
- `/api/upload`
- `/api/video-media-upload`
- `/api/videos`
- `/api/videos/[videoId]`
- `/api/vocab-entries`
- `/api/vocab-entries/[id]`
- `/api/vocab-media-upload`
- `/api/vocab-relations`

### Eretz farm · feat/eretz after d91b2571

Guest /he/eretz, Aleph with Beth Lesson 1, 390×844 touch Chromium. Previously the guest Listen control used speech synthesis. The farm now plays the six bundled recordings (IDs 15–20). Browser playback events matched all six MP3s on the compiled preview. Replay, wrong choice, hint, six care actions, return, reload with 2 wool and 1 wheat, and muted text mode passed. No database writes. The sheep recording replaces a prompt for wool, which lacked a matching recording.

Passed node_modules/.bin/tsx scripts/test-eretz.ts, scoped ESLint and Next webpack build with local font substitutes. Existing project type errors remain outside Eretz. Next verify perceived volume on iPhone and signed-in lesson recordings with staged course data.

### Eretz pasture · feat/eretz after 13fc2c51

Guest /he/eretz, Lesson 1. Replaced the static photo grid with six illustrated animals. Chromium at 390×844 verified changing positions, a moving cow touch, pause, disabled early milking, all 15 tasks and recorded playback events for the six names plus food, milk and water. Returned to the village and refreshed with 2 milk and 2 wool (1 starting wool). The completion screen waited for input. Reviewed the 1100×750 layout. Shearing repeats the sheep recording because no wool recording was found. Verify volume and tap comfort on a physical iPhone next.

Passed scripts/test-eretz.ts via tsx, scoped ESLint, and Next webpack build with local fallback fonts. Existing repository type errors remain outside Eretz. Private preview only.

### Eretz villagers · feat/eretz after 4df8eb8a

Guest /he/eretz, compiled private preview. Replaced static inhabitants with four interactive workers. Chromium touch at 390×844 verified moving baker selection, pausing, all four Hebrew conversations, English toggle, incorrect and correct replies, follow-ups and linked activities. Nine distinct recording paths played. Walking resumed after opening all six landmarks. Reduced motion held positions fixed. Reviewed the 1200×800 village and repeated farm care through save and restore. Physical iPhone tap comfort and volume remain for owner feedback.

Passed tsx scripts/test-eretz.ts, scoped ESLint and Next webpack build with local font substitutes. Project type checks still report unrelated errors. No production changes.

### Eretz match rotation · feat/eretz after 30feffb3

Guest, /he/eretz, Chromium touch 390×844. Previously each village destination displayed a text question. Verified audio, illustrated and text matches on three successive visits to each of the six landmarks and Build. Verified seven playback events, Well rotation across reload and three water awards, muted picture/text rotation, and no bread for practice with insufficient ingredients. Reviewed all three Well layouts. Passed tsx scripts/test-eretz.ts, scoped ESLint and Next webpack build with fallback fonts. Existing project type errors outside Eretz remain. Next check signed-in lesson recordings with staged course data.

### Eretz village lessons 1–20

- Next webpack build with local fallback fonts, scoped ESLint and scripts/test-eretz.ts passed. The repository type check still reports unrelated errors outside Eretz.
- Chromium mobile 390×844 initially reproduced a missing task moving from Lesson 9 to the shorter Lesson 10. Closed the previous task before switching lessons. Replayed all 98 tasks successfully with no page errors, including Hebrew ordering, hints, retries, saved progress, reward protection and the 14 herd rounds. Inspected mobile and desktop (1240×810) layouts.
- At 375×720 an older guest save retained wool and chores. Flock, Market, villager and Well links, Lesson 14 undo, water award and reload passed.
- Next verify signed-in lesson selection using a local test account and check audio on a physical iPhone. Six herd size phrases remain reading practice pending recordings.

### Eretz Hebrew print

Replaced inconsistent system fallbacks with locally served Tinos Hebrew including vowel marks. Webpack build, Eretz lint and 98-task data checks passed. Chromium verified font loading and no horizontal overflow in sampled Lessons 7, 14 and 20 at widths 320, 390 and 1200. Visually inspected Lesson 20 at 320. Next check vowel readability with beginning students on iPhone.

### Eretz • road campaign through 55

Feature branch feat/eretz, from f01814e7, guest /he/eretz. Webpack build with local font substitutes, scoped ESLint and both scripts/test-eretz.ts and scripts/test-eretz-roads.ts passed. Repository-wide TypeScript still reports unrelated failures, no Eretz diagnostic. All 254 numbered tasks (116 phrase builders) completed in 390×800 Chromium with retries and hints. The final task stayed on screen until dismissed. No page errors or failed audio requests. Lessons 43 and 44 have ten reading-only targets. Independent route tests caught and verified the fix for skipped Jericho on the way north from the Salt Sea. All 121 ordered stop pairs pass, including free return. Recorded audio paths for greeting and crossing were corrected locally.

Next verify signed-in starting lessons and the 31 reconstructed captions against spoken audio with a Hebrew reviewer. Test a physical phone with an interrupted trade, verify map landmarks against a historical atlas, and review 12b counting against its video before publishing. No production progress writes.

Final build guest checks passed on port 3000. At 320×800 an older save retained 17 water, a cancelled trade kept its wool, a journey resumed at Jericho and curing produced two shared meals. At 390×800 all 16 companion challenges supported retry and explicit dismissal without main progress, and trading produced the third slot, tent, lamp and cakes. Inspected the improved village at 390 and 1240. The old Well, Market, Flock and villager shortcuts passed at 375×720. Seed browser test saves before app initialization to avoid racing the running village timer.

### Shared atlas, navigation and site icons

On feat/eretz after integrating main 5793f2a3, guest Chromium at 320×720, 390×844, 1024×768 and 1366×820 verified the sidebar toggle, zoom, Hebrew labels, search, Hebron gazetteer entry and travel, Salt Sea route via Jericho, return and standalone /atlas timeline. /he/eretz retained its URL and /atlas showed no game markers. A 375px playthrough verified cancellation, the earlier guest save, reload at Jericho, cargo and curing. Verified served SVG, ICO and all PNG sizes against the new assets. Webpack with local fallback fonts, 13 atlas tests and Eretz task and route checks passed.

Before merge check a signed-in learner on iOS Safari with the sidebar in both locales, the add-to-home-screen icon and pinch zoom. Game-only points are illustrative. Keep the gazetteer authoritative for shared names and coordinates.

### Eretz • east-up Hebrew map

Replaced the game’s explicit north-up English override with the atlas defaults. The game compass is fixed east-up. Guest Chromium at 320×720, 390×844 and 1366×820 verified Kinneret to the left of Beersheba (north is screen left), Hebrew serif markers and route names, the destination list, language switching, reopening, Hebron search and departure. The standalone atlas retained rotation. Webpack build, scoped lint, 14 atlas tests, 121 route pairs and 254 lesson task checks passed. Next verify the native Hebrew destination picker on iOS.

### Eretz • regional conversations

Chromium at 390px visited all ten destinations with local guest fixtures. Tapped all 30 moving residents, replayed prompts, retried incorrect replies, completed both turns and confirmed each offer. Verified the inventory change at each stop. Also passed Jericho at 320px and Hebron at desktop width, plus a beginner handoff, lesson switch and missing-wool block. The build, scoped lint, 121 routes and 254 lesson tasks passed. Repository type checking still reports unrelated errors outside Eretz. Next verify recorded speech and moving targets on physical iOS.

### TorahLev typography • Eretz preview

Guest /he/eretz at da80dd33 rendered mixed English and pointed Hebrew in Liberation Serif because the preview substituted a shared font. Rebuilt with actual font files from Fontsource after clearing the preview webpack cache. Chromium at 390×800 and 1366×800 reported Nunito for default Latin and Tinos for Hebrew in default, Nunito, sans and Arial mixed labels. Inspected the desktop sidebar and mobile header. Build, layout/config lint, 14 atlas tests and 121 travel route pairs passed. Next verify pointed Hebrew on physical iOS. Keep local previews on real font files.

### Eretz sidebar access

At f94a44ca the shared Hebrew sidebar skipped Eretz and displayed English Introduction. Added אֶרֶץ below מָבוֹא for Hebrew courses 6, 11 and 14. Passed node_modules/.bin/tsx scripts/test-sidebar-data.ts (24 contexts), scoped ESLint and next build --webpack. Guest Chromium at 390×820 and 1366×820 confirmed both labels and opened /he/eretz from /atlas. Next check a signed-in learner with a saved locale preference.
