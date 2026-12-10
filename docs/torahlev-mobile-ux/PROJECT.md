# TorahLev mobile UX project

## Scope and operating authority

Improve mobile course discovery, first-session learning, guest continuation, accessibility, and reliability under intermittent connectivity. Preserve TorahLev's Biblical Hebrew teaching methodology, approved curriculum, existing activities, enrollment access restrictions, and student records. Owner approval is required for the onboarding and navigation pilot, changes to course eligibility or teaching sequence, storage or sync architecture, merges, and deployments. Once the scope is agreed, proceed autonomously through design, implementation, tests, and draft PR review. Run independent work when a live dependency is blocked. Update this record and the quality handoff with evidence and the next milestone.

## Decisions for the owner

| Decision | Proposed default | What it authorizes |
| --- | --- | --- |
| Recommended entry | Start as a guest in the first approved beginner Biblical Hebrew lesson. The current guest code defaults to course 6, and the seed identifies it as Aleph With Beth. Verify the live course and lesson before wiring the default. | Add a direct entry point and move the account prompt after a first useful interaction. Keep sign-in available. |
| Experienced entry | Use optional self-placement through a short list of verified starting levels. Leave Browse all courses available. | Prototype and test a level switch. A skip test that changes prerequisites or progression would require a later decision. |
| Guest persistence | Pilot the first lesson with local resume where supported and an explicit account offer. Explore offline downloads separately after measuring the regular experience. | Verify return without an account and document expectations for shared devices. Existing guest state must be compatible. Expand beyond the pilot after successful QA. |

## Implementation and testing sequence

1. **Establish the baseline.** Capture a cold and warm HAR on production or a representative staging preview. Measure the anonymous home → guest → course → first exercise flow and the returning student flow. Record encoded transfers by HTML, React Server Component responses, JS, fonts, images, and media. Include any services reached and whether prefetch proceeds against the network profile.
2. **Prototype and test the choice structure.** Run short moderated tasks with novice, experienced, and returning learners. Ask them to start without an account, find a harder starting point, and locate a known activity. Measure first correct action, time to first usable exercise, completion, and ability to recover. Capture observations on mobile, including screen readers and actual budget Android hardware where practical.
3. **Implement the approved pilot on an isolated branch.** Reuse existing course admission and guest state. Keep a clear Continue action and expose the catalog and all eligible controls through a consistent secondary surface. Put the first useful prompt ahead of optional scripts and media. Use a section Suspense boundary with a size-matched skeleton and a recoverable error. Test existing progress, private/restricted courses, disabled storage, duplicate requests, and expiry.
4. **Measure and iterate.** Use comparison runs with the same content and network conditions. Define promotion thresholds after collecting baseline data. Proposed quality gates are reflow at 320px, no third-party editor request on student pages, and no additional setup tap to reach the first prompt. For field performance, track mobile p75 LCP, INP and CLS where the sample is viable. Measure first-prompt readiness separately.
5. **Track outcomes beyond onboarding.** Use an anonymized cohort and timescale agreed with the owner. Report first-lesson completion, same-device next-session resume, next-day and seven-day return, and a delayed recall task. Segment guest and signed-in, device width, and connection conditions where the sample supports it. Treat sign-ups as a secondary measure. Record drop-offs, errors, and any increased time to reach the right level. Run a pilot with rollback via an isolated entry route or explicit flag and keep definitions stable across versions.
6. **Evaluate planned downloads separately.** Start with explicitly available public content only. Compare text-only and audio-inclusive downloads, show size before download, test stale-content recovery, and evaluate storage limits and shared-device implications. Avoid broad caching of authenticated navigation, progress, or restricted media. Report reopen-from-cache behavior separately from an already-open page surviving signal loss.

## Verification matrix for the pilot

| Dimension | Required checks |
| --- | --- |
| Entry and access | Fresh guest, returning guest, expired session, existing account, advanced learner, restricted course, disabled cookies or local storage |
| Devices | 320px and 390px, budget Android Chromium, iPhone Safari where available, desktop keyboard, screen reader, large text, niqqud and RTL |
| Network | Cold and warm cache, representative slow profile such as 400 kbps down and 400 ms RTT, dropped request during load and save, offline after first load, reconnect |
| Progress | First answer, first completion, account offer, retry, reload, same-device return, repeat submit, course switch, accurate save status |
| Outcomes | Taps and elapsed time to usable question, transferred bytes, first-lesson completion, find-a-harder-level rate, return and delayed recall |

## Handoff

The first pass audited main `866be011` by source inspection and built a stand-alone review prototype. Chromium passed guest entry, focus on screen changes, wrong and correct feedback, guest continuation, optional placement and catalog, and width checks at 320, 390, and 1280px. The prototype is a 5,056-byte HTML source file with no external resources. Under interception, it issued only the initial document request and continued working when the browser went offline after load. These results measure the prototype only. It has no live auth, data, service worker, or reload persistence.

Cloud's outbound proxy blocked the production site and competitor/UX pages. The first executable live milestone is to use a reachable staging or review URL, a fresh guest browser and a disposable student to capture the baseline and confirm the entry course, then complete the approved pilot in a draft PR. Review Lingua Deo Gloria at its confirmed canonical URL and record the same first-visit tasks before making comparative claims. See [research findings](RESEARCH.md) and [onboarding prototype](onboarding-prototype.html).
