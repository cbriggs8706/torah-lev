# Handoff

Audit started 2026-12-09 on `codex/torahlev-quality-audit` from main `2a7c5c09`. The P1 public-course dead end is reproduced and covered by five component scenarios. See the audit and matrix for details.

Next executable milestone: run the same course flow in Chromium with a disposable Postgres instance and seeded or sanitized content, adding a failing save and a valid retry before running the mobile and keyboard pass. Verify the introduction with valid media still gates new activities, then verify a missing introduction lets the quiz launch. Complete the quiz, reload, and verify review and persisted progress. Capture before and after screenshots using fixture data.

Use a read-only course export for production coverage. Join every enabled public course activity with its parent lesson, referenced video/music, and matching vocabulary set. Report missing rows, zero eligible items, duplicate or invalid order, disabled prerequisites, and counts by course and key. Export content IDs and aggregate counts only. The checked-out backup is empty.

The build could not fetch Google Fonts. A repeatable browser run needs the font resources or an approved staging environment with them available. Cloud Chrome returned `ERR_TUNNEL_CONNECTION_FAILED` for production. The environment exposes no configured database or test-account secrets. Dependencies are available in the workspace. If pnpm tries to reinstall, run the script directly with `node --import tsx`. Do not use the repository reset or production scripts as staging setup.
