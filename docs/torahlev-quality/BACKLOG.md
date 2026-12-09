# Prioritized backlog

| Priority | Finding | Status and next action |
| --- | --- | --- |
| P1 | Unlaunchable first activity locks the lesson. | Component regression reproduced and verified. Measure live prevalence when read-only course data becomes available. |
| P1 | Completion and rewards may diverge during retry or concurrent submission. | Suspected. Exercise valid simultaneous submissions and injected persistence failures in a disposable database, then design an atomic write. |
| P1 | Returning to the course page may show a stale progress snapshot. | Suspected. Test browser Back, in-app return, reload, and session expiry. The course browser initializes enrollment from props and keeps a client copy. |
| P1 | Media with a positive but stale ID or an unreachable URL may strand students behind a launchable prerequisite. | Suspected. Join authoring references to media rows and verify playback in staging. Preserve gates until evidence identifies safe handling. |
| P2 | Missing, optional, and non-tracked activities may make counts or next-step guidance misleading. | Suspected. Compare all activity definitions with completion events and confirm the product rule for progress totals. |
| P2 | Keyboard and touch access across activities, especially sorting, audio controls, and completion dialogs. | Audit with WCAG 2.2 AA checks. |
| P2 | Hebrew language annotation, mixed-direction text and niqqud layout consistency. | Audit with mobile zoom, real fonts, and assistive technology. |
| P3 | Inconsistent legacy routes, labels, and loading screens. | Validate route inventory and navigation targets before retiring any route. |
| P4 | Visible resume, timely explanatory feedback, and review queue. | Prototype with existing lesson sequence and evaluate with students. |
