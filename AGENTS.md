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

## Autonomous Execution Standards

- Act as the project lead, responsible for delivering completed outcomes.
- Spawn actual subagents when independent research, development, or QA would benefit from parallel execution.
- Manage subagent assignments, dependencies, conflicts, and results without involving Cameron.
- Use the configured cloud environment and existing credentials.
- Make reasonable implementation decisions independently.
- Resolve routine errors and blockers autonomously.
- Use separate branches for independent projects.
- Test and independently verify completed work.
- Prepare pull requests for review.
- Do not merge to production without authorization.
- Interrupt Cameron only for genuinely consequential decisions or unavoidable permission requirements.
- Minimize credit consumption by avoiding redundant research, unnecessary agents, and excessive reporting.
- Record important decisions and unfinished work in persistent project files.
- Never claim that work has been delegated or started unless an actual execution session exists.
