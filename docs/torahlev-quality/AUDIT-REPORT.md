# TorahLev platform assessment, first pass

## Executive summary

A missing introduction launch link can block every later activity in a public-course lesson. The vulnerability to missing configuration was reproduced with the actual course activity browser component. The correction keeps malformed content visible, allows launchable follow-on activities, and preserves gating for a configured unfinished first activity. The deployed prevalence and completion workflows are open because Cloud Chrome could not reach production, and no usable course data or test accounts were configured.

## Confirmed P1 — an unavailable first activity locks the lesson

1. On base revision `2a7c5c09`, render a public-course lesson with an enabled introduction as its first activity, a missing script video ID, and a configured quiz second. Use the regression fixture in `scripts/test-public-course-activity-browser.ts`.
2. Observe that the quiz renders without a link. The first activity also has no link and the previous next-step selector chooses it.
3. With the change, the introduction visibly reports unavailable. The quiz retains its scheduled context and carries the Start here indicator. A valid unfinished introduction still gates the quiz. Completing the configured video unlocks it, and finished work remains available for review.

Root cause: the card renderer based gating on the first enabled activity's completion, independently of whether the course URL builder could produce a launch target. The next-step selector applied a separate completion-only check. The correction uses one computed set of availability, completion, and lock states for both decisions.

Affected surface: `/courses/public/[id]`. Any lesson with this configuration can exhibit the dead end, regardless of the follow-on activity type. A synthetic Introduction → Quiz lesson establishes the failure. Live course names and impacted student counts are unknown. A stale but positive media ID is a separate case requiring data and playback checks.

## Student journeys

**Current path observed in code.** Find a course, open its activity path, set or edit a plan, launch a scheduled activity, finish or retry the activity, then return to the course path. Configured first activities can gate later cards. Individual components submit completion through either course activity progress or activity-specific actions. Public-course and study-group paths use separate scheduling surfaces.

**Proposed path.** Discover a course with an explicit preview and enrollment state. Open the next available required step, understand any prerequisite or content error in context, and receive clear feedback when a result is saved. On return, resume the same lesson and keep completed work easy to review. Verify existing content and methodology with each workflow before changing how lessons are sequenced.

## Suspected issues

The completion route performs multiple related writes sequentially and reads prior completion before awarding points. A transient error or concurrent valid submission may produce inconsistent progress or rewards. The course activity browser holds a local copy of its enrollment state, which merits a browser refresh and navigation test. Some activity definitions mark progress tracking false, while the course grid counts all enabled activities. These hypotheses need integration data and are tracked separately from the confirmed rendering defect.

## Roadmap and approval

First measure missing configuration by course, verify the corrected path with a staging student, and regression-test persistence under failure and concurrency. Next cover all activity types and accessibility, then audit the remaining site routes and performance. See the matrix and backlog. A merge, production release, change to completion requirements, or substantive redesign needs owner review. This change has no database migration. Reverting the patch restores the former rendering behavior.

## Evidence boundary

One public-course component was exercised with five render scenarios. See the test matrix for results. All 13 configured activity types passed launch-URL checks with fixture IDs. The static inventory contains 62 learner and public pages, 29 admin pages, and 68 API handlers. The production build could not fetch Google Fonts and the separate TypeScript check reported existing errors outside the changed files. Live sign-in, setup, course configuration, quiz completion, audio, Hebrew rendering, timings, assistive technology, and responsive or cross-browser behavior remain unverified. Production Chrome navigation failed at the network tunnel. No product screenshot was captured. No student records were accessed.
