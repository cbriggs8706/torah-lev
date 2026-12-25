# Eretz village lessons

The village selector opens independent practice for Aleph with Beth lessons 1–55. An existing village keeps its supplies and chores. On first visit the journal starts at the current Aleph with Beth lesson when it is in range, otherwise at lesson 1. The selected lesson and progress live with the local village save. Switching lessons does not mark course activities complete, spend hearts or change enrollments.

A gold star marks the current errand. Use the task shortcut, visit the marked location or speak to its villager. The Flock marker goes straight to the pasture. Its Lesson 2 activity compares one animal with several, then compares groups by size. The farm remains playable independently of the journal.

## Roads through Lesson 55

Explore Israel opens the shared Biblical Atlas, locked east-up with pointed Hebrew labels by default. Choose a destination below the map or open its gazetteer entry and tap Travel. The game uses the tribal inheritances layer. Its travel controls replace the historical timeline. The Salt Sea and Kinneret correspond to the Dead Sea and Sea of Galilee in the gazetteer. The shepherd camp and Jordan ford are illustrative game markers. Complete each leg in Hebrew. The highlighted lesson is independent of the route. A player can leave at any time. Reloading resumes from the last completed stop and retains a selected destination. A confirmation spends supplies once. No goods are reserved or lost on cancellation.

The map opens a Lesson 22 shortcut for earlier learners. Take one wool via Jericho to the Salt Sea. Exchange it for two salt, use the Lesson 27 shortcut to reach Kinneret and trade one salt for two fish. Return to the village, open Household workshops, invest the other salt in a rack and cure the first catch. Subsequent catches need fresh salt. Flock and Beersheba are sources of wool. The shepherd camp adds one cargo slot. Shechem supplies cloth for a guest tent, Shiloh supplies lamp oil and Hebron supplies grapes. See roads.ts for availability and exact recipes. Run scripts/test-eretz-roads.ts with tsx.

There are 254 numbered tasks including 116 phrase builders. The 16 optional b readings are short independent applications, including a provisional counting review for 12b. They grant no inventory or course credit. Lessons 43–44 teach ten targets through print. The 31 local captions in fordText restore pointed text from course transliterations for recording-only entries. A teacher should check alignment against the recordings before release. The original vocabulary remains unchanged.

The [itinerary](ERETZ-ITINERARY.md) describes the intended sequence. The dashed travel line connects game stops schematically. Grounded historical review, automatic supply agreements, tribe assignment, a calendar that pauses work on Shabbat and the national campaign remain future work.

## Teaching sequence

These are selected applications of the course material. The village stories and rewards are original game content. The lesson numbers and Hebrew examples come from the bundled course. They do not establish historical claims.

| Lesson | Language focus | What the player does |
| --- | --- | --- |
| 1 | Animal names and size | Track a missing sheep by describing the animals along the way. |
| 2 | Plurals and agreement | Organize a caravan. Distinguish one from many and compare sizes, including feminine adjectives with עִזִּים. |
| 3 | Joining nouns and descriptions | Arrange cups, guests and animals for supper using forms of the conjunction ו. |
| 4 | Independent pronouns | Identify who lit the fire, who helped, and whether a speaker addresses an individual or a group. |
| 5 | Identity and family | Introduce relatives and welcome family groups. |
| 6 | Prepositions | Locate animals and buildings on the road, under a tree and beside a landmark. |
| 7 | Letter recognition | Identify clay seals by glyph and recorded letter name. |
| 8 | Paired parts and noun pairs | Wash both hands and inspect a horse’s head and a donkey’s nose. |
| 9 | Description and agreement | Assess pasture and animals using good and bad in context. |
| 10 | Similar letters and final mem | Label the road and water vessels with ד, ר, מ and ם. |
| 11 | Linked nouns | Identify the owner of a cow and a house. Compare בַּיִת and בֵּית. |
| 12 | Numbers one to five | Tally animals and water jars. Notice where the number goes and how it changes with the noun. |
| 13 | Lamed and forms of nun | Choose stamps for the beginning and end of a label. |
| 14 | Presence and absence | Report the jar empty, then full, using אֵין and יֵשׁ. |
| 15 | Collective nouns and geography | Describe birds and fish, gather a flock and name the Jordan. |
| 16 | Dots and final forms | Mark loads using letters including kaf and pe. |
| 17 | Possession | Offer a jar and say who has sheep, cattle or supplies using יֵשׁ with לְ forms. |
| 18 | Generations, number and ownership | Welcome guests and describe children, elders and their belongings. |
| 19 | Letter forms | Make signs with zayin, ayin, tsadi and final tsadi. |
| 20 | Relative clauses | Find people and animals by asking אַיֵּה questions with an אֲשֶׁר clause. |

## Progress and review

Each errand presents three choices. For a multiword answer, rebuild the phrase in Hebrew order. Listen again, use a hint or undo a tile without penalty. First completion grants one local resource appropriate to the destination. Reviews give no duplicate rewards. Players explicitly continue or leave each result.

The first 98 errands use 204 distinct local recordings across the choices. The separate 14-round herd game includes six size expressions without exact recordings, labeled as reading practice. It never synthesizes speech.

## Maintenance

The lesson specifications in early.ts, later.ts, south.ts, hills.ts and ford.ts reference IDs in lib/data/vocab/awbVocab.json. The server resolves words and audio in lessons.ts. For alphabet lessons the glyph is in eng and the letter name is in hebNiqqud. Preserve step order when editing existing lessons because local progress stores completed counts. Run node_modules/.bin/tsx scripts/test-eretz.ts after editing. Each lesson must include a new target. Additional targets and distractors may review earlier material.

See [Roads of Israel](ERETZ-TRAVEL.md) for proposed travel and [the itinerary](ERETZ-ITINERARY.md) for lesson coverage.
