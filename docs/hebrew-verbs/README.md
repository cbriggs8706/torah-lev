# Hebrew verb chart review

The charts now cover the introduced stems of all **107 index verbs**: **642 tables / 3,531 cells** across the six existing chart categories. There are 1,881 corpus-supported cells, 1,552 explicitly labeled paradigm reconstructions, and 98 explained unavailable cells. Counts refer to display cells; common-gender forms and identical forms in different persons are counted separately.

## What “reviewed” means

This is a reproducible corpus and paradigm review, **not independent expert certification of every reconstruction**. Every cell records its method and evidence in `review.json`; `expertReviewed` deliberately remains false. A reconstructed form is a pedagogical inflection of the recorded principal parts, not a claim that this exact form occurs in the Bible. Unavailable means this implementation cannot responsibly supply that cell in the introduced stem; it does not assert that the form is impossible in all periods or interpretations of Hebrew.

The original 109 tables / 603 rows are retained in `initial-inventory.json`. `existing-review.json` compares each original cell against its replacement, including the Piel דבר and ברך narrative tables that were previously filed under Paal. Existing index translations, lessons, image paths, and stem assignments were preserved during this conjugation update.

## Evidence and attribution

- **Open Scriptures Hebrew Bible Project**, [source repository](https://github.com/openscriptures/morphhb), [morphology specification](https://hb.openscriptures.org/parsing/HebrewMorphologyCodes.html). Lemma/morphology data are licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); WLC text is public domain. This project adapts that data by removing cantillation/meteg, decomposing presentation forms, normalizing holam-haser, choosing unsuffixed forms, and restoring standalone initial pointing. Original morphology, verse IDs, word IDs, spelling alternatives, and source paths are retained in `source-forms.json`.
- **unfoldingWord Hebrew Grammar**: [Qal](https://uhg.readthedocs.io/en/stable/stem_qal.html), [Piel](https://uhg.readthedocs.io/en/stable/stem_piel.html), [Hiphil](https://uhg.readthedocs.io/en/stable/stem_hiphil.html), [Niphal](https://uhg.readthedocs.io/en/stable/stem_niphal.html), [Hithpael](https://uhg.readthedocs.io/en/stable/stem_hithpael.html), and [infinitive construct](https://uhg.readthedocs.io/en/stable/infinitive_construct.html). The implementation uses the paradigm structure and explicitly recorded lexical exceptions, not a modern Hebrew conjugator.
- [Gesenius’ Hebrew Grammar](https://en.wikisource.org/wiki/Gesenius%27_Hebrew_Grammar), particularly §§44–75, supplies strong/weak family distinctions. Important exceptions include defective יטב and the alternating Qal/Nifal forms of נגש.

Reference archive fetched October 27, 2026 from the repository’s master branch. ZIP SHA256: `91b48ce9a37bf131adcbf76eab66b592ca7030df181645c52028baa0c3283adb`. The committed evidence snapshot is independently hashed in `summary.json`; normal rebuilding uses that snapshot without downloading anything.

Corpus matching is exact **after the documented normalization**, not a verbatim quotation of the pointed verse. Where no canonical principal-part form matches, a supported Biblical allomorph is preferred over a reconstruction; pausal selections are labeled. Ketiv-only unpointed text and words carrying attached pronominal/paragogic suffixes are not used. הלך includes the related Strong’s H3212 forms under the existing H1980 chart; the original lemma remains recorded. The traditional Hitpael worship paradigm also includes the corpus’s Hishtaphel classification.

## Coloring and display

`bases.json` contains exactly one lexical masculine reference per introduced stem. A source occurrence is recorded when available; absence of an attested 3ms qatal does not turn a dictionary comparison form into an attestation. Such charts label the header “Lexical color reference.” הרה uses the lexical masculine reference הָרָה while keeping the index’s feminine display entry.

Consonants are assigned underlying radical identities and grammatical boundaries before comparison. A lost weak radical does not shift another radical into its slot. Prefixes and suffixes cannot borrow black from an identical root consonant. Unchanged consonants (including medial/final letter equivalents) and unchanged marks are black; additions or replacements are red. Deleted material has no visible glyph to color.

All twelve desktop/mobile renderers use `HebrewVerbForm`. Each grapheme is painted as a complete red glyph with unchanged glyphs overlaid in black. This avoids browsers painting separately styled combining vowels in the base consonant’s color. Screen readers receive one complete Hebrew word rather than the two visual layers.

Transliteration is a readable consonant-and-vowel convention, without stress, cantillation, or exhaustive phonetic detail: `ʾ/ʿ` for aleph/ayin, `ḥ/ṭ/ṣ/q`, `sh/s`, `b/v`, `k/kh`, `p/f`, `ə` for pronounced sheva, and `ă/ĕ/ŏ` for reduced vowels. Matres are handled as vowels where explicit (shuruq/holam-waw, hiriq-yod); tsere-yod is shown as `ey`. Silent final he is omitted. English uses the supplied meanings, adjusted for person/number and chart category; “future” and “present” remain the existing pedagogical chart labels, not claims about every Biblical contextual use.

## Repeatable workflow

Requires Python 3 standard library; preview also uses the project’s existing Node dependencies.

```sh
pnpm verbs:build
pnpm verbs:validate
pnpm test:verbs
```

Edit `scripts/hebrew-verbs/paradigms.py` for lexical principal parts and glosses; edit the explicit overrides in `build.py` for irregular rows. Adjust `morphology.py` for family rules and root-slot coloring. Rebuild and validate together: hand-editing generated chart JSON alone will be overwritten on the next build. Refresh corpus evidence deliberately with `python3 scripts/hebrew-verbs/build.py --corpus /path/to/morphhb/wlc`, and update its archive provenance when doing so.

The validator checks all introduced-stem coverage, expected rows, duplicate IDs, baseline coverage, normalized Unicode, conflicting vowel marks, allowed classes, exact normalized corpus provenance, unavailable explanations, and coloring drift. Ten focused tests additionally cover real strong/weak forms, suffixes, changed vowels, final consonants, disappearing radicals, repeated consonants, Biblical Piel feminine-plural pointing, and defective paradigms.

For visual review, run the development site and open a verb chart, then `pnpm verbs:preview /tmp/hebrew-verb-review`. The command renders the **actual** mobile cards into 390px frames alongside desktop tables for Paal strong/irregular, Piel, weak/strong Hiphil, irregular Hitpael, and Niphal specimens. The preview is a disposable artifact, not a new application route.

Validation performed: complete coverage/provenance checks, ten tests, focused component type checking, scoped lint, production build, actual list link coverage (107), and desktop/mobile visual checks of representative forms in all five included stems. The repository-wide type check still reports unrelated API route parameter errors; the project’s production build is configured to skip that check.

## Merge-preparation regression, December 9, 2026

`pnpm test:verbs:render` now renders all 642 tables through both actual layouts (7,062 cells), checks each accessible Hebrew form appears exactly once, and preserves reconstruction labels and missing-form explanations. The mobile highlighting assertion fails on clean main `e26b398c` and passes with the shared renderer. Rebuilding the chart and audit JSON remains byte-stable. Full lint passes with one unchanged warning; the broader TypeScript failures are confirmed on main and are tracked in the quality backlog.
