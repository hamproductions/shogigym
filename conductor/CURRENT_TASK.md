# Current work for 26 December 2026

ShogiGym in shogigym-swarm on feat/swarm-curriculum-ui-perf. Baseline 1e5cc5ef matched live main at start. Previous work is complete and available at that revision, including the prior task record. Other checkouts are out of scope. No active Goal. This record replaces the previous one.

## Scope and sequence

Use the 28 simulated visits to prioritize lessons, games, personal mistakes and daily practice. Write original lessons sequentially. Search every position and preserve existing main lines and ply references. Verify in both languages, on touch, with the keyboard and the accessibility tree. After each round run checks, independent review and corrections. Commit on the branch. Publish once after verification. No physical device or spoken screen reader.

## Constraints and evidence

- Board first, large and seen from above. Keep room sound opt-in, the existing room and board, fast startup, five places, an immediate action and a small win. Keep existing settings, access paths, game saves and progress.
- Read AGENTS.md, CLAUDE.md, docs/opponents.md, docs/rooms.md and product decisions. The rooms document describes four seasonal rooms. Include Switch seats in the lesson build.
- One isolated, headless, muted browser. English phone 390×844, Japanese desktop 1280×800. Only the calendar changes. See .cache/swarm/dec26/{diary,screenshots,videos,checks} and report.md. No personal data.
- Remote engines, types and robots only via .cache/swarm/colab/ and .cache/swarm/slot. At most two owned runtimes and three across all work. Stop at 100 units remaining or when idle. No paid services. Recheck capacity before allocating. Use the local heavy queue for any local builds or checks with at most three workers.
- Lesson references include docs/lessons.md, docs/playable-lessons.md, docs/words.md and .cache/swarm/BRIEF-{round4,review}.md. Consult the source units and build scripts before authoring. Evidence runner .cache/swarm/r4/evidence.zsh. No source text, constructed diagrams or copied teaching sequences. Rebuild generated files through the project scripts.
- Unverified device gestures, graphics, sound coexistence, spoken screen readers and human strength. Known course exceptions in the baseline record.

## Skill coverage and checks

- shogi-lessons 1–60, sources-and-authoring 1–56, engine-and-verification 1–98 and playable-lessons 1–81 read through EOF. Authoring, engine and originality work below. Independent replay and touch runs for the Fourth File Rook units below.
- agent-usage 1–47 with updated router 1–451 and colab-gpu 1–54 with ledger 1–159 read through EOF. Quota checked before allocation and reviews. First high-RAM CPU runtime 10:19–10:41 JST stopped and verified gone, shared balance 282.31 to 281.81 units. Third owned CPU 15:31–18:10 JST, balance 281.21 to 278.39. Stopped and verified zero owned runtimes.
- agent-browser 1–53, command, recording and trust references, dogfood 1–224, taxonomy and template, real-testing-evidence 1–58 read through EOF. Baseline and independent diary review complete.
- antislop 1–712, antislop-ui 1–374 and antislop-copywriting 1–671 read through EOF. Global during mode. Preserve the system and a calm board focus, review the actual text and artifact.
- diagnosing-bugs 1–138, the-council 1–59 and better-accessibility 1–131 plus focus-and-keyboard 1–137, hit-areas 1–94, motion-and-zoom 1–32, reporting 1–14, screen-readers 1–92, semantics-and-aria 1–78 read through EOF. Check break-ui after the normal pass.
- frontend-design 1–71, ux-heuristics 1–259, wcag-checklist 1–325, cultural-ux 1–358, ark-ui 1–172, disclosure 1–11, tabs 1–52, panda-css 1–185, panda.config.ts 1–119 and docs/words.md 1–182 read through EOF. Keep the current layout and visual system.
- antislop-layoutmobile 1–170 and ui-radar 1–98 read through EOF. UIZZE iOS chess puzzle and chess returned no screens. Move the piece guide after actions so hints do not clip phone controls.
- break-ui 1–181 and catalog 1–135 read through EOF. At 320 px and double text, fix header, summary and chapter count collisions with wrapping and shorter controls. Test real-size saved profiles.

## Current state

28/28 calendar visits completed and ranked in .cache/swarm/dec26/report.md. English phone totals eight chapters, 26 counted reviews, six mates, one small-game win and one loss, zero targets met. Japanese desktop completed 14 chapters, two small games and a 47-ply win with help. One five-chapter day exposed the useful end screen. Replayed five saved personal mistakes on day 13. First findings delivered.

1. Board input died on desktop days 7, 8 and 10. Skip an unanswered movement review, then correct bishop, rook or promoted targets only inspect a square. Reload accepts the same clicks. Repro diary/before-skip-rook-local.json. Fixed in round 1.
2. The 190 original units had 1,080 chapters including 44 across ten Fourth File Rook units. Give the learner space to decide and teach the opposing idea after they try. See screenshots/shiken-before-en.png.
3. Improve legal alternatives and review help. Apply the actual small-game win condition to advice, retry real missed captures and study opponent choices. Test personal practice for irrelevant opening advice and duplicate retries. Fill holes in defending a landing square and transferring a strategy to a game. Two real mistakes were a tokin on 3a missing 4b and a gold on 3h missing 2i.

Independent review checked all 28 end records and nine captures. A winning check can coexist with a threat. Preserve post-game jumps and deliberate end-of-round retries.

## Round 1 committed locally as 315be704

Fix input after skipping a review. The first daily goal accepts a chapter, game or three puzzles with up to three due reviews. Preserve the layout, board size and piece guide. Both independent reviews complete, three corrections verified. checks/r1* covered 6/6 rook and 5/5 bishop targets, legacy cards, one count per retry, fresh 3–1 win, three puzzles, 22 strategies, 56 focus changes, 9 labels, Axe, zoom. 45 logic checks, 12 browser migrations, 11,848 moves, 1,601 mate recaps, lint, format and production build passed. Both languages walked 14/14 chapters. At 4x CPU and 1.6 Mbps first action took 6.63 s, first exercise 8.41 s. Second CPU runtime 10:52–11:06 JST stopped at 281.21 units.

## Round 2 checked and independently reviewed twice, committed locally as 78bd162f

Evidence shown, one combined release approved after checks and reviews. Push the feature branch and main together via the personal remote. Verify the live build. No pull request.

Reworked all six introductory Fourth File Rook chapters. New shiken-after follows the rook capture through forks, drops, promotions and changed defenses. Both sides, 28 plus 10 main decisions, four in a side line, nine predictions. Opening facts from https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Rules from https://www.shogi.or.jp/knowledge/shogi/02.php and https://www.shogi.or.jp/knowledge/shogi/05.php. Both units, bougin-basics, compiler and validators read. Same original main lines and ply references. See screenshots/shiken-before-{en,phone}.png, shiken-forced-line.png and r2-endcard-link.png.

checks/r2-engine.md covers 159 nodes and 119 distinct positions (85 plus 34), 3.2 s and 5 s MultiPV 4, Tsuyoura 11 mini, book off, one thread, 64 MiB in s1deep, s5, s5end, after5, after5b. Diagnostics r2discuss, --engine --branches and originality. 191 units, 1,085 chapters, 21,241 legal moves, 100 Switch seats, 68,532 strings with zero flags, 400/400 output hashes match, r2-end-basic, r2-end-after, r2-end-gen.

The early counter after 7b8c matters more than blindly castling. Original play from pick1, pick2 and pick3. Two variation anchors fixed. Derive the guide index during render to avoid false endings. Hide the answer until prediction, keep requested hand and promotion help in Study. R2-web2 passed 22/22 phone chapters, 94 choices, no reveals. English and Japanese Gote quizzes passed. First independent review replayed 148/148 edges, 25 leaf paths and 138 texts with full piece inventories. Corrected retreats, chase, promotion, center defense, terms, recapture.

All 13 variations available after a straight playthrough. checks/r2-paths-final covers 23,862 entries, 554 strategy chapters and 847 forks. Fix returns past the end and from a wrong move, including crash after 8h3c+. Both languages restored nine moves after a retry. Also tried a wrong drop then 6a. Phone Play beside Next reached the exact final position, then 5a6b 8f5c+ 6b5c, resign and return. Corrected castle terms and a Japanese spoiler. Checks r2-ready and r2-moved, 48/48 visits including 30/30 playable endings. At 390 px the variation link showed without scrolling in 13/15. At 320 by 640 the learner scrolls past the takeaway.

## Round 3 small-game review and opponents, committed locally as e8db979c

Replayed the 1–3 phone loss, screenshots/r3-day9-before.png. Advice after losing told the learner to evade check. On 23 and 21 a last capture was inevitable. On 17 only 5e5d out of 19 moves saved the game. Ask the earlier question at the result and both My Games tabs. Accept all sound answers. Offer a hint on request and a reply after a miss. If the whole finish is forced, find their winning move. Do not change records or credit.

In checks/r3sim first-level play misses the last capture 7/24 times instead of 31/47 in Pawns and Golds. Pawn Race and higher levels recognize a winning move. r3prod ran 384 games, 378 goal endings and six mates, 14,472 legal answers including 182 turns with alternatives. 163 wins to find, 142 ways to keep playing and 73 opponent decisions. In 32 first-level games the simulated first player won 15 Pawns and Golds and 13 Pawn Races. No human strength claim.

R3 testing found a crash at 320 px with double text. Kept a playable minimum board height, scrolling and labels. First independent review found premature exit, focus loss, missing capture context, ambiguous wording and saved-game return labels. Confirmed all five nav keys corrupt the cursor in r3-nav-before. Fixed, verified all 131 count prompts and removed the turn call after winning. Second review passed. r3-release passed 19/19 bilingual gameplay scenarios, 5/5 blocked navigation keys, 4/4 saved-game and promotion checks, 2/2 real opponent replies. r3-validation passed 11,848 moves. r3-copy format, lint and production build passed. r3-words confirmed the Japanese spacing fix and keyboard return from Analysis to the correct button in both languages.

## Round 4 personal practice, first commit ed530d32

Replayed the five desktop mistakes from day 13. checks/r4probes used 15 MultiPV searches at 4.2 s. Explain how guards change and how the opponent can take a dropped piece. No opening advice from ply alone, import prompt or duplicate retry. Pause after the reply with one correction. Keep future due dates intact. Distinguish independent successes, hints and revisits.

R4-answers 12/12, r4-tries 6/6, r4-cal 33,300 dates and 793 moves per language. Fixed scrolling at 320 px with double text. r4-size-check 8/8 and r4-keys confirmed language switching, keyboard-only retry and enlarged touch targets. R4-ready build, format, lint, terms, 45 checks and r4-size 11,848 moves passed. Two UI reviews passed with corrections. Show the saved move with the phone drawer closed. Label replies as examples. R4-verified 26/26. CPU runtime 18:16–18:39 JST stopped at 277.76 units. Fresh CPU 18:44 JST, 277.63 units.

R4-trace, r4-compare and r4-proof exposed unstable grading of S*6c on move 23. R4-sacrifice found mating lines with both drops at 9.2 s. Exclude unfinished engine bounds. A proposed change to material scores failed in game 12 on move 89 and was discarded. Keep ordinary coach rules. For a disputed checking sacrifice in personal practice only, verify from the reply with twice the time and a depth limit of 18. R4-strict-coach 45 games, 3,081 plies, 22,322 checks, 406 searches passed. R4-depth 8/8 and r4-short bilingual short replies passed. R4-release accepted G*5b on move 3 despite a win in one. Ask explicitly for an immediate finish and check replies under the rules. R4-one covered 793 moves and 79,822 replies. G*6b mates and G*8b wins without check. G*5b allows an escape. R4-wins passed build, terms, formatting, lint with 542 warnings, 45 logic checks and 11,848 moves. R4-ready-now passed 25/25 with zero browser errors in English and Japanese. Separate engine review confirmed two issues. R4-proof/3 and 7 rolled a mate back at 1201 and 1202 ms. A depth-capped search now has to finish before the clock with a matching first move. Incomplete searches cannot replace a grade or enter the cache. Ignore unfinished bounds only on the personal practice path with its own cache key. R4-replays passed both timeouts, eight finished and 25 grading traces including two disputes. R4-scoped passed build, format, lint, 45 checks, 11,848 moves. R4-scope-live passed 25/25 including 4x CPU. R4-workers2 exercised the production code with Tsuyoura Micro, Fairy and YaneuraOu. Three engines times seven searches, real timeouts, stops and retries. All three kept ordinary and exact searches separate and cached only complete results. R4-recheck-coach passed 22,322 checks in 45 games with 406 engine searches.

## Independent local integration

Check the queue between steps. Local only on feat/shogigym-personal-sync from ed530d32. The supplied client and integration, including handover, do not ship with this release. Verify the private changes independently and pass the resulting local commit to the integration owner. Next on this branch, teach safe landing squares and strategy choices. No work in other checkouts.
