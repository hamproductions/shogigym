# Current work for 26 December 2026

ShogiGym in shogigym-swarm on feat/swarm-curriculum-ui-perf. Baseline 1e5cc5ef matched live main at start. Previous work is complete and available at that revision, including the prior task record. Other checkouts are out of scope. No active Goal. This record replaces the previous one.

## Scope and sequence

1. Play 14 simulated calendar visits on each of two new profiles. Record honest moves, wins, losses and return reasons. Use the diary to rank work.
2. Connect the lessons, games, timely practice of personal mistakes and opponents at a suitable level. Check both languages, the keyboard and the accessibility tree. Cover touch, slow phone and text size. A device and spoken screen reader remain unverified.
3. Fill observed gaps with original lessons and strategy. A single author works sequentially. Independently replay, correct and search every position. Keep existing main lines and ply references intact.
4. For each round run the affected checks, then an independent review and corrections. Commit on the feature branch. Show the first ready round with pictures and ask once before release. Main publishes. One push per release.

## Constraints and evidence

- Board first, large and seen from above. Keep room sound opt-in, the existing room and board, fast startup, five places, an immediate action and a small win. Keep existing settings, access paths, game saves and progress.
- Read AGENTS.md, CLAUDE.md, docs/opponents.md and docs/rooms.md and the product decisions. The rooms document starts with two but describes four seasonal rooms. Package scripts check Switch seats during the lesson build. The older handoff describes a separate generator.
- One isolated, headless, muted browser. Two local origins on port 5186, fresh English touch profile at 390 by 844 and Japanese desktop at 1280 by 800. Only the calendar changes. Save evidence in .cache/swarm/dec26/{diary,screenshots,videos,checks} and report.md. No personal data.
- Remote engines, types and robots only via .cache/swarm/colab/ and .cache/swarm/slot. At most two owned runtimes and three across all work. Stop at 100 units remaining or when idle. No paid services. Recheck capacity before allocating. Use the local heavy queue for any local builds or checks with at most three workers.
- Lesson references include docs/lessons.md, docs/playable-lessons.md, docs/words.md and .cache/swarm/BRIEF-{round4,review}.md. Consult the source units and build scripts before authoring. Evidence runner .cache/swarm/r4/evidence.zsh. No source text, constructed diagrams or copied teaching sequences. Rebuild generated files through the project scripts.
- Previous limits include untested device gestures, phone graphics, audio coexistence, spoken screen readers and relative strength on mobile. Known course exceptions remain in the baseline record. Preserve those distinctions in reporting.

## Skill coverage and checks

- shogi-lessons 1–60, sources-and-authoring 1–56, engine-and-verification 1–98 and playable-lessons 1–81 read through EOF. Authoring references, engine work, independent replay, originality and real UI checks pending.
- agent-usage 1–47 with router 1–452 and colab-gpu 1–54 with ledger 1–159 read through EOF. Quota checked before allocation and reviews. One high-RAM CPU runtime 10:19–10:41 JST stopped and verified gone, shared balance 282.31 to 281.81 units. No active machines for this session.
- agent-browser 1–53, command, recording and trust references, dogfood 1–224, taxonomy and template, real-testing-evidence 1–58 read through EOF. Baseline and independent diary review complete.
- antislop 1–712, antislop-ui 1–374 and antislop-copywriting 1–671 read through EOF. Global during mode. Preserve the system and a calm board focus, review the actual text and artifact.
- diagnosing-bugs 1–138, the-council 1–59 and better-accessibility 1–131 plus focus-and-keyboard 1–137, hit-areas 1–94, motion-and-zoom 1–32, reporting 1–14, screen-readers 1–92, semantics-and-aria 1–78 read through EOF. Check break-ui after the normal pass.
- frontend-design 1–71, ux-heuristics 1–259, wcag-checklist 1–325, cultural-ux 1–358, ark-ui 1–172, disclosure 1–11, tabs 1–52, panda-css 1–185, panda.config.ts 1–119 and docs/words.md 1–182 read through EOF. Keep the current layout and visual system.
- antislop-layoutmobile 1–170 and ui-radar 1–98 read through EOF. UIZZE iOS search returned no screens for chess puzzle or chess. In the phone run, selecting a hint shrank the review scroll area until both button centers were clipped. Place the same piece guide after the actions in the scrolling review so the buttons stay reachable. Keep the board at full size.
- break-ui 1–181 and catalog 1–135 read through EOF after normal tests. Today uses up to five step types, optional game count, card and course copy, optional position, streak and a next-day suggestion. No upper bound on the stored activity counts. Use isolated saved profiles. At 320 by 640 with double text the bar clipped two lines, the summary heading broke between letters, and Contents collided with the chapter count. Allow the header to wrap and let the toolbar use shorter controls where space runs out.

## Current state

28/28 calendar visits completed and ranked in .cache/swarm/dec26/report.md. English phone totals eight chapters, 26 counted reviews, six mates, one small-game win and one loss, zero targets met. Japanese desktop completed 14 chapters, two small games and a 47-ply win with help. One five-chapter day exposed the useful end screen. Replayed five saved personal mistakes on day 13. First findings delivered.

1. Board input died on desktop days 7, 8 and 10. Skip an unanswered movement review, then correct bishop, rook or promoted targets only inspect a square. Reload accepts the same clicks. Repro diary/before-skip-rook-local.json. Trace handler ownership, mode and input overlay. Fix the transition, daily goal and first assisted review. Verify keyboard, touch, accessibility tree and slow phone in both languages.
2. The latest learner feedback prioritizes giving Fourth File Rook students room to think and adding lessons. There are 1,080 chapters in 190 units. The ten Fourth File Rook units have 44 chapters. In the first Study question the second sentence identifies the exact pawn and direction before a try. See screenshots/shiken-before-en.png. Ask for the goal first. Keep the specific help on request, let a student play without extra taps, teach the opponent's idea after the move and check adjacent paths. Add decisions in original positions. Verify English and Japanese, Study and Quiz, human and engine replay.
3. Improve legal alternatives and review help. Apply the actual small-game win condition to advice, retry real missed captures and study opponent choices. Test personal practice for irrelevant opening advice and duplicate retries. Fill holes in defending a landing square and transferring a strategy to a game. Two real mistakes were a tokin on 3a missing 4b and a gold on 3h missing 2i.

Independent review checked all 28 end records and nine captures. A winning check can coexist with an opposing threat. The game summary has a separate jump and the end of a drill intentionally revisits misses. Preserve these distinctions. Baseline evidence confirms uncredited games and puzzle practice, missing explanations and small-game advice about absent pieces.

## Round 1 checked

The shared input handler was cleared by the old review after lesson registration. Release only the handler the caller installed. Same saved state now scores 6/6 without a reload, screenshots/rook-after-skip-{before,after}.png. Verify the other transitions as well.

Preserve the existing controls, board and five places. With zero completed phone days, give the first stage one chapter and up to three due cards. Let a recorded game or three puzzles fill that beginner slot without adding to lesson progress. Keep further practice available. A first-move hint should bring back the actual question, with the printed piece as a landmark. Scope only beginner start positions to the question's chapter to prevent collisions with other opening lines. Keep the normal book and progress keys.

English and Japanese first-move guidance, missed-star recovery, tab panels and strategy names are in the working tree. Nine blank names in the accessibility tree led to explicit card names. Keep review and lesson help readable before notation is taught. The knight can still reach a skipped star after promotion, so explain the missed jump and leave Undo available.

Japanese desktop day one completed with two cards due, day two manual correction counted once. Bishop 5/5 by click and keyboard after skipping review. All 22 strategy buttons named in the tree. Checked tab movement and returning from Settings. Axe reported zero violations on desktop lesson, retry, strategies and settings. Incomplete findings need manual attention. Evidence under checks/r1-* and screenshots/r1-*.

English touch day one summary confirmed. Day two review hint now keeps 6/6 sampled points on the two controls in view. One result in the live regions, both manual and automatic retries scored once, with the revealed destination spoken only after reveal in review and the following lesson. Preserve credit on the specific previously recorded first question. The finish bar clipped Play to two letters at 390 px. Combine its completed count with the summary action on compact screens and keep the same controls.

Day two finished, day three delivered the three predicted reviews. Verified old card ownership before and after loading a course. Kept all compact actions and restored summary and header wrapping at double text. The lesson piece guide now follows open questions and tasks inside the phone scroll area. Missed knight jump shows the full Undo, Show me and Back controls. Rules reviews no longer announce unrelated opening tactics.

The last scroll after the chapter card undid the focus change. Handle both in one animation frame. At 390 by 844 the takeaway and Next chapter are visible together. At the longer Japanese unit end, swiping reaches both the game and the next lesson. Played a fresh 19-ply 3–1 win and three one-move puzzles in another profile, each checked off Today with zero lesson credit. The mini diagram renders an outlined square for a drop, so name the piece and its guard and include the actual destination in the accessible description.

Remote checks under checks/r1, r1c and r1e. 33 logic checks passed, validation passed for 11,848 moves, lint had 544 warnings and no errors, formatting and build passed. Both robot passes recorded 14/14 first lessons in each language. All 1,601 mate recaps passed move, crop and support checks including 921 drops and 742 Gote positions. On a 4x CPU slowdown, five touch points and 1.6 Mbps, uncached raw assets took 16.9 s to show the welcome action. The first exercise accepted the actual taps. Test compression separately.

Two independent reviewers found a legacy schedule gap, an answer missing from the live region during automatic correction and a duplicated tap explanation. Fixed all three. The original pawn question returned at its saved level and advanced from two reviews to three. Replayed the wrong pawn capture, its consequence and correction in English and Japanese. One announcement for the mistaken gold tap. All nine Settings label references resolved, 56/56 forward and reverse focus changes stayed in the dialog. Confirmed the conditional listbox exists when open. Axe still cannot infer contrast over some board art.

Compressed slow phone loaded the first action in 6.63 s and accepted the first exercise by 8.41 s. A second remote runtime started at 10:52 JST. All 45 logic checks and lint passed. Bun has no persistent storage in this environment, so confirmed all 12 migration cases separately in browser storage. Corrected one line of formatting. Format, production build and 14/14 chapter walks in both languages passed. The long final Japanese page scrolls. Confirmed production chapter, captured pawns and recap on a 390 px screen. See checks/r1fix and checks/r1-storage.json.

## Next

Five phone captures shown. One combined release approved after all checks and reviews, including Fourth File Rook. Commit locally and push both the feature branch and main together, once. Verify the live build. No pull request.

Prioritize the six introductory Fourth File Rook chapters, related questions, a new unit and the transition to independent play. Source references for the first unit are https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Full source and project contract read. Check the alternate responses, who moves first in the bishop exchange and avoid describing a threat as inevitable.
