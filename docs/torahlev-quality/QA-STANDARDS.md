# QA standards

1. Record revision, role, route, course/lesson/activity identifiers, viewport, expected result, and actual result. Redact session tokens and student data.
2. Reproduce on the base revision, identify the failing layer, and implement the smallest correction at the normal entry point. Record the before and after assertions.
3. Use synthetic staging data for writes. Check guest, enrolled student, unenrolled student, group member, and administrator as applicable. Keep production testing read-only.
4. For progression, verify below-threshold and passing scores, repeat and concurrent submissions, refresh and navigation, lost responses, expired sessions, and review of completed work. Verify database state when testing persistence.
5. Exercise current Chromium, Firefox, and WebKit when available. Cover narrow touch, desktop, keyboard, visible focus, zoom, screen-reader output, reduced motion, and mixed Hebrew/English including niqqud. Verify audio by listening on a real browser and checking failure recovery.
6. Run the focused regression, existing suite, lint or type checks, and a separate review pass over the diff and negative cases. Record exact commands and outcomes in the matrix. Keep code inspection, component rendering, staging integration, and production checks identifiable.
7. If a migration is proposed, document a staging dry run, compatibility with existing rows, verification queries, and rollback or forward recovery.
