# Possessive Suffixes

Standalone practice at `/he/possessive-suffixes`. The chart distinguishes the possessor's number, person, and grammatical gender. First person shares one cell across genders. The examples in each cell are common forms, and the activity also accepts attested vocabulary whose suffix spelling differs from the example. Students can select a card using touch or keyboard, or drag it to a cell. The activity shows immediate feedback, places the answered noun in its correct cell, and retains the result until the student starts another round.

The word pool comes from the active Hebrew course and completed lessons. Slots are read from complete suffix metadata, explicit person/gender/number codes on possessive nouns, or precise English possessive glosses for legacy entries. Bare gender labels do not determine possessor gender. Conflicting annotations and spellings are excluded. Nouns explicitly annotated as having a suffix may include a preposition or direct-object marker. Rounds favor varied chart cells, then mastered words, then other eligible words. Full pointed forms remain intact. Rounds are local to the page.

## Content and verification

- `node --import tsx scripts/test-possessive-suffixes.ts` verifies eligibility, ambiguity, modes, and bundled vocabulary coverage. The bundled content yields 77 AWB and 43 ABC candidates, with one and four plural examples respectively, when every lesson tag is eligible. Bundled HS currently has no eligible entries. Live database counts may differ.
- Staging verification should use a disposable learner with completed lessons and check live course coverage, an empty plural pool, and selection from mastered words. The implementation does not write progress, rewards, or vocabulary.
- This activity ships in the same pull request as Genders. Both share the image-led Hebrew activity header, the books-icon filter control used by Matchup, the lesson and mastery filters, and the niqqud toggle.
- A Chromium component fixture passed mode switching, keyboard selection and assignment, pointer drag, narrow touch selection, scoring, and retry. The 320px fixture showed no horizontal overflow. This did not exercise the authenticated route.
