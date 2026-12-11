# Agent Preferences

- Completion screens must never auto-redirect or auto-restart.
- Once a completion screen appears, it stays visible until the user presses a button.
- Use the shared reusable completion screen for activities that award points, hearts, or tribe points.
- Heart changes must update the central `userCourseProgress.hearts` value and should be reflected immediately in the sidebar/footer.
- Do not add local or duplicate heart counters in activity UIs unless the user explicitly asks for them.
- Keep completion UI consistent across activities unless the user asks for a specific exception.
- New routes must use the shared Torah scroll loader (`components/hebrew/hebrew-loader.tsx`) in `loading.tsx`; never use a simple spinner for route loading screens.

## TorahLev product and engineering work

- Read `docs/torahlev-quality/HANDOFF.md`, `BACKLOG.md`, and `QA-STANDARDS.md` before starting quality work. Update the durable records with evidence, open questions, and the next executable milestone.
- Prioritize required activity access, progress integrity, and lesson progression. Preserve student data, legitimate access restrictions, and the Biblical Hebrew teaching methodology.
- Use an isolated branch. Reproduce defects and run regression verification before closing them. Keep production deployment, merging, major redesigns, architectural changes, destructive migrations, and teaching-method changes subject to owner approval.

## Mobile learning experience

- Read `docs/torahlev-mobile-ux/PROJECT.md` before planning onboarding, learner navigation, or activity UX changes. Use its test matrix and keep evidence and the next executable milestone in the project records.
- Preserve access rules, existing account and guest progress, and the approved Biblical Hebrew teaching sequence. Keep advanced activity controls discoverable. For changes to onboarding, catalog exposure, or guest persistence, follow the owner-approved decisions recorded in the project brief.
- Verify learner-facing changes at narrow mobile widths and under slow or interrupted connectivity. Check keyboard and tap access, Hebrew direction and vowel marks, and whether feedback accurately reflects save state. Use section-level loading boundaries where they unblock useful content and record measured transfer sizes separately from source file sizes.
