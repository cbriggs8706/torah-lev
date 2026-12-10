# Genders

Genders is standalone Biblical Hebrew practice at `/he/genders`, linked in the Hebrew sidebar for signed-in learners. It uses the active Hebrew course and the same completed-lesson status shown in Learn. The loader only reads course vocabulary and the signed-in student's Hebrew flashcard mastery for that course. There are no schema changes, rewards, grading changes, or writes to student records.

## Eligibility and round rules

The pool includes nouns tagged to at least one completed lesson. Mastery gives eligible words priority within each gender, and an incomplete lesson remains ineligible even if a student mastered its cards. The activity uses existing root gender, gender/person tags and explicit noun annotations. Ambiguous or inconsistent entries are excluded, including conflicting entries with identical displayed spelling. The loader prefers the pointed form and retains the supplied vowel marks. The initial round and each new round contain up to ten shuffled words, balanced where the pool permits. At least one noun in each category is required to start. A retry can have one category because it contains only missed words.

Completion shows first-attempt results for the current round and stays visible until the student starts a new round or retries missed words. Round state is local to the page.

## Verification and handoff

- Run `node --import tsx scripts/test-genders.ts` for completed-lesson filtering, mastery priority, quoted legacy lesson tags, invalid or conflicting annotations, deduplication, balanced and one-sided pools, and bundled vocabulary coverage.
- Bundled content yielded 386 eligible AWB nouns, 285 HS nouns, and 150 ABC nouns when every bundled lesson tag was eligible. These counts describe bundled fixtures. Database-backed vocabulary or a particular student's completed lessons can produce different counts.
- A Chromium fixture mounted the same React component with bundled Tailwind utilities and checked keyboard selection, mouse drag, 320px touch selection, feedback, results, retry, new round, and horizontal overflow.
- Run the authenticated route with a disposable staging student and verify its pool against completed lessons and mastery. Check a student with no eligible nouns, a guest, and a student on a non-Hebrew course. Verify a real phone and screen reader where available. The isolated fixture does not exercise authentication, database queries, the surrounding layout, or deployment.

## Review feedback and filters

Answer feedback shows the English gloss, the correct gender, and a large Correct or Incorrect heading. The activity uses the shared lesson selector with all eligible completed lessons selected initially. Mastery and niqqud controls apply when starting a filtered round or choosing New round. A new round requires words in both genders. When niqqud is hidden, identical unpointed spellings with conflicting genders are excluded. Chromium fixture checks covered these controls and the primary New round button.
