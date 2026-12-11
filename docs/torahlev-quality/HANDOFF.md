# Merge preparation — 2026-12-09

Recovered the uncommitted Hebrew-verb expansion onto `codex/hebrew-verbs-merge-ready` from main `e26b398c`. Remote main was fetched and matched the base. No conflicted files were present. Before mutation, the tracked patch, untracked archive, and status were saved under `/private/tmp/torahlev-precommit-20261209`.

Recovered feature commit: `9dd43b1f` (`Complete introduced-stem Hebrew verb charts and highlighting`).

The recovered scope is the 107-verb index, 642 introduced-stem conjugation tables, shared desktop/mobile coloring, and reproducible corpus/paradigm audit. Data statuses remain 1,881 attested, 1,552 labeled reconstructions, and 98 explained unavailable cells. These labels do not certify the reconstructed Hebrew forms independently. The existing owner-approved coloring baseline and lesson/stem assignments were preserved.

A separate runtime defect on the clean main revision was reproduced: `buildSidebarSections({ activeCourseId: 12 })` threw `ReferenceError: BookOpen is not defined`. The two missing Lucide imports (`BookOpen`, `BookDashed`) are restored without changing links or restrictions. Regression coverage checks English icons, all 24 course/locale combinations, and the existing Hebrew friend-only gate.

Verification: all verb provenance/coverage checks and ten morphology tests pass; both renderers cover all 3,531 cells (7,062 rendered cells); five course activity scenarios, all 13 scheduled link types, sidebar regressions, and flashcard scheduler tests pass. Rebuilding all generated chart/audit JSON is byte-stable. Full lint has zero errors and the same pre-existing `useSocket.ts` warning as clean main. See `TEST-MATRIX.md` for exact commands and the final production build result.

The default TypeScript invocation is blocked by the pre-existing TypeScript 6 deprecation. Running with `--ignoreDeprecations 6.0`, clean main and the recovered changes had identical diagnostics; the sidebar fix removes two diagnostics and introduces none. Other existing route, course, and Supabase typing problems remain. Production configuration already skips type validation; build success is not a clean type-check claim.

Next executable milestone: owner reviews the draft PR and the documented reconstruction/unavailable labels before merging. No merge, production deployment, migration, live-data write, or new teaching-method change is authorized by this preparation. No development server was started during this pass. The wider course audit remains open below; its database/browser evidence is not supplied by these component regressions.

---

# Previous course-audit handoff

Audit started 2026-12-09 on `codex/torahlev-quality-audit` from main `2a7c5c09`. The P1 public-course dead end is reproduced and covered by five component scenarios. See the audit and matrix for details.

Next executable milestone: run the same course flow in Chromium with a disposable Postgres instance and seeded or sanitized content, adding a failing save and a valid retry before running the mobile and keyboard pass. Verify the introduction with valid media still gates new activities, then verify a missing introduction lets the quiz launch. Complete the quiz, reload, and verify review and persisted progress. Capture before and after screenshots using fixture data.

Use a read-only course export for production coverage. Join every enabled public course activity with its parent lesson, referenced video/music, and matching vocabulary set. Report missing rows, zero eligible items, duplicate or invalid order, disabled prerequisites, and counts by course and key. Export content IDs and aggregate counts only. The checked-out backup is empty.

The build could not fetch Google Fonts. A repeatable browser run needs the font resources or an approved staging environment with them available. Cloud Chrome returned `ERR_TUNNEL_CONNECTION_FAILED` for production. The environment exposes no configured database or test-account secrets. Dependencies are available in the workspace. If pnpm tries to reinstall, run the script directly with `node --import tsx`. Do not use the repository reset or production scripts as staging setup.

## Mobile learning project

The mobile onboarding and low-bandwidth work has its own [project brief](../torahlev-mobile-ux/PROJECT.md) and [research findings](../torahlev-mobile-ux/RESEARCH.md). Its initial guest-first prototype is ready for review. The next milestone is the live baseline and approved first-lesson pilot. The course-access and persistence audit above remains open.
