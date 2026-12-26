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

## Public rounds committed locally

Approval for one combined release after checks and independent reviews. Push the feature branch and main together through the personal remote. Verify the live build. No pull request.

1. 315be704. After skipping a review, all 11 rook and bishop targets work. Goal now one chapter, one game or three puzzles plus at most three due reviews. 12 migrations, 1,601 mate recaps, 14 bilingual chapters. 4× CPU and 1.6 Mbps first action 6.63 s, exercise 8.41 s.
2. 78bd162f. Six Fourth File Rook chapters rewritten, five added in shiken-after. Predict before hints. Facts from https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Rules at https://www.shogi.or.jp/knowledge/shogi/02.php and 05.php. r2-engine.md covers all 159 nodes, 119 distinct positions, 3.2 s and 5 s MultiPV 4. R2-paths-final 23,862 entries, 554 strategy chapters, 847 forks. R2-ready and moved covered 48 visits and 30 playable endings. 13/15 links visible at 390 px.
3. e8db979c. Replay the last chance in a small game. Day 9 only 5e5d of 19 moves saved it. R3prod 384 games, 14,472 legal answers. Simulated level-one wins 15/32 Pawns and Golds and 13/32 Pawn Races. R3-release 19 bilingual scenarios, keyboard, persistence and promotion including double text at 320 px.
4. ed530d32 and 2330d953. Explain the reply and changed guards in five personal mistakes. Remove unrelated advice and duplicate retries. R4-cal 33,300 dates, 793 moves per language. R4-one 79,822 replies. R4-scope-live 25/25. R4-workers2 three engines with stops and retries. R4-recheck-coach 22,322 checks in 45 games, 406 searches. All four rounds checked and independently reviewed twice with corrections. CPUs 10:52–11:06 JST stopped at 281.21 units and 18:16–18:39 at 277.76. Current CPU from 18:44 JST, 277.63 units.

## Round 6, from two missed guards to play

R5 remains separate on a local branch. No account or transfer code on this public branch. Day 12 and 13 exposed a gold's blind spot on 2i after 3h and on 4b beside a 3a tokin. New think-landing uses original positions and both sides of the board. See the Japan Shogi Association rules 02 and https://www.shogi.or.jp/knowledge/shogi/03.php. Read lines 0–160 and all eight images. See .cache/swarm/dec26/sources, R6b-engine.md and checks/r6-*.

561e9005, df9c46d4, 985ac70f and 81faced2. R6-board2 verified 40 nodes, 34 edges, 17 leaves, ten questions, 875 moves, 74 checks and 24 captures. Tsuyoura 11 mini searched all 38 distinct positions, 4.5–5.3 s, MultiPV 4 or 5, book off, one thread, 64 MiB. R6-rebuild 192 units, 1,091 chapters, 21,275 moves, 68,627 strings with no originality flags. 401/401 files matched. Restored Switch seats previously lost to a global cap. R6-solve verified the original 100 plus 66 new cards in 112 units, 8,702 candidate moves, 147 wins and 19 mates. Checked the four defenses to the three longer mates and ruled out shorter mates at the start.

Two independent replays and fixes. Chapter six uses a rook so just one of 46 moves keeps it and takes the gold. R6-history verified all 36 current reasons plus 12 earlier cases and five real mistakes. R6-link verified missed captures open basics-value and lost pieces open think-landing in both languages. R6-now passed build, format, lint, 45 logic checks, 11,848 moves and 117 matchups. R6-touch, touch-b, rest, rest2 and scroll covered all 12 phone and language pairs, both forks, hand, flipped board, promotion, 4× CPU, touch and accessibility prompts. R6-ask1 and miss2 hide the answer during questions and replays, restoring all 80 menu names on request. Verified keyboard jumps, wrong promotion 2b3a+ 5c4b and successful retry 2b3a.

## Round 7, practicing the other side

The same position can be trained in reverse. R7-slip0 found 388 marked opponent mistakes offered to the learner in 83 mirrored courses. 301 are reachable before any earlier such mistake. R7-mirror0 confirmed that 8h4d, losing a bishop to 2b4d, scored a point and a successful review. Exclude one's own mistakes from credit while preserving the other side's surprise replies, the illustrated lines and saves. Test normal study, quiz and review in both languages. Next strategy will teach the quick attack with the right knight against Fourth File Rook, including when their silver affects the timing.

8bc5a4f3, 7e2bfee6 and f758141d. R7-verified 205 courses including 85 mirrors and 16,858 branches. Preserve all 494 opponent slips. Treat 234 mistakes with alternatives as errors, 154 others as ungraded examples. No change to past scores. R7-mirror1 and queue2 verified the original and reversed seats. R7-map preserves all 5,048 prior lesson questions and removes 438 opening path occurrences behind a newly rejected error. Two independent reviews found incorrect counts, seven goals, perspective errors and a regression on the map. Fixed and rechecked with R7-recover, voices and blocked. R7-keep passed production, format, lint, 45 checks and 11,848 moves.

## Round 8, quick attack against Fourth File Rook

New attack from both seats. Compare a silver beside the bishop with one behind it. Then check the rook’s escape after a pawn drop. Independent lines, checked against Peta and Tsuyoura. The publisher https://book.mynavi.jp/shogi/detail/id=143319 shows general formation and a Third File Rook example, not the opponent here. See the Fourth File formation at https://shogimatome.com/2023/10/16/居飛車党必見！！【対四間飛車へなちょこ急戦】-2/ and local diagrams in .cache/swarm/dec26/sources/r7. Both read through EOF including diagrams. Use the facts only.

The two new courses henachoko-vs-shikenbisha--knight and shikenbisha-vs-henachoko--silver have 44 questions, ten alternate opponent replies and nine explained errors. R8-engine.md in .cache/swarm/dec26 covers 184 moves and 154 distinct positions, Tsuyoura 11 mini searches 3.7–9.2 s, MultiPV 4 or 5, one thread, no book, 64 MiB. Peta and engine branch checks passed. All losses over 300 in the deeper check are illustrated mistakes. 69,319 strings with no originality flags. R8-groups2 verified four hydrated course goals and 20/20 planned setup moves from both seats. R8-all checked 209 trees, 87 mirrors and 17,220 edges. R8-first and R8-touch2 covered nine bilingual real touch scenarios, including wrong answers, promotion, a mirror and alternatives.

First independent review. Replayed all eight findings and two details. Added a defense of the knight with P*4f, the reply B*6d and a second valid recapture, 4c4d. Removed hints, narrowed ambiguous questions and corrected both languages. R8-council, clarify and clarify2 compare the responses. R8-corrected and R8-replay verified 12,032 moves, 119 matchups and 17,226 branches. R8-retry, recaptures and drop passed nine more cases including the two captures at 4d, promotion at 1a and the bishop drop at 3g.

The second independent reviewer replayed all 184 edges. Fixed the attack on the stationary pawn at 4f, the blocking and replacement guard questions, and two details of move order and direction. R8-finalnotes checked B*3g, 6d4f and both alternative blocks. R8a-wording and R8b-wording passed Peta and engine replay. No further changes to either course tree.

New sequential lesson tutorial-henachoko. Five original partial boards with the same strategy, 10 move decisions and two tap tasks, including a knight fork, a defensive bishop, the changed silver and two rook exchanges. Use the two formation references above and the Japan Shogi Association rules. R8c-board found two ambiguous prompts via enumeration. Require the horse and dropped bishop to be safe. Corrected two lines after deeper searches. R8c-reviewed checked 44 nodes, 40 distinct positions, 39 edges, 2,974 legal moves, 65 checks, 89 captures. See .cache/swarm/dec26/r8c-engine.md for all engine searches, MultiPV 4 or 5, 5.2–12.2 s. R8c-edition passed 193 units, 1,096 chapters, 21,314 lesson moves, 69,400 strings with no flags, 404 matching files and 168 Switch seats cards. R8c-check and live passed 45 logic checks, production, format, lint and validation. Test1 and test2 played all ten chapter and language pairs in 390×844. Wrong1 and wrong2 verified the eight illustrated mistakes and immediate retry. R8c-path followed search into the chapter, then a game from the exact ending and back to the chapter on English phone and Japanese desktop.

The 390 px review repeats the analysis over the retry control. A position restored right before a study ending can claim 11 independent solutions after only one move. Investigate both, plus automatic answer arrows in opening study, and the daily phone review lacking a reason. Separate private client maintenance stays off this branch.
