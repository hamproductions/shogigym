# Current work for 26–27 December 2026

ShogiGym in shogigym-swarm on feat/swarm-curriculum-ui-perf. Baseline 1e5cc5ef matched live main at start. Previous work is complete and available at that revision, including the prior task record. Other checkouts are out of scope. No active Goal. This record replaces the previous one.

## Scope and constraints

28 simulated visits inform lessons, games, mistakes and reviews. Bilingual, easy to start with the board large, overhead and sound opt-in. Keep the five places, rooms, settings and saves. See .cache/swarm/dec26/{report.md,diary,screenshots,videos,checks}. English phone 390×844, Japanese desktop 1280×800. Keyboard, accessibility tree, touch and slow-phone emulation. No physical phone, spoken screen reader, human strength or device sound tests.

Read AGENTS.md, CLAUDE.md, docs/{opponents,rooms,lessons,playable-lessons,words}.md, product decisions and .cache/swarm/BRIEF-{round4,review}.md. Original lessons sequentially, search each position, independent review after checks. Rebuild through scripts. Use .cache/swarm/colab and slot for remote engines, types and robots. At most two owned runtimes, three total, stop at 100 units remaining or when idle. No paid services. One headless muted browser. Local heavy queue only for builds or checks. Private client work stays local on its separate branch.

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

28/28 visits ranked in .cache/swarm/dec26/report.md. English phone finished eight chapters, 26 reviews, six mates and two small games (1–1), zero days on target. Japanese desktop finished 14 chapters, two small games and one assisted 47-ply win. Independent reviewer checked all 28 records and nine captures.
1. Board input failed after skipping a review on days 7, 8 and 10.
2. Fourth File Rook (44 of 1,080 chapters) gave the move away. Let learners decide and explain the reply.
3. Apply actual win conditions to advice, revisit missed defenses and explain alternatives. Reviewed five saved personal mistakes on day 13.

## Public rounds

One combined release approved after checks and independent reviews. Push both branches together and verify Pages. No pull request.

1. 315be704. After skipping a review, all 11 rook and bishop targets work. Goal now one chapter, one game or three puzzles plus at most three due reviews. 12 migrations, 1,601 mate recaps, 14 bilingual chapters. 4× CPU and 1.6 Mbps first action 6.63 s, exercise 8.41 s.
2. 78bd162f. Six Fourth File Rook chapters rewritten, five added in shiken-after. Predict before hints. Facts from https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Rules at https://www.shogi.or.jp/knowledge/shogi/02.php and 05.php. r2-engine.md covers all 159 nodes, 119 distinct positions, 3.2 s and 5 s MultiPV 4. R2-paths-final 23,862 entries, 554 strategy chapters, 847 forks. R2-ready and moved covered 48 visits and 30 playable endings. 13/15 links visible at 390 px.
3. e8db979c. Replay the last chance in a small game. Day 9 only 5e5d of 19 moves saved it. R3prod 384 games, 14,472 legal answers. Simulated level-one wins 15/32 Pawns and Golds and 13/32 Pawn Races. R3-release 19 bilingual scenarios, keyboard, persistence and promotion including double text at 320 px.
4. ed530d32 and 2330d953. Explain the reply and changed guards in five personal mistakes. Remove unrelated advice and duplicate retries. R4-cal 33,300 dates, 793 moves per language. R4-one 79,822 replies. R4-scope-live 25/25. R4-workers2 three engines with stops and retries. R4-recheck-coach 22,322 checks in 45 games, 406 searches. All four rounds checked and independently reviewed twice with corrections. CPUs 10:52–11:06 JST stopped at 281.21 units and 18:16–18:39 at 277.76. Current CPU from 18:44 JST, 277.63 units.

## Round 6, from two missed guards to play

R5 stays on a private local branch. Its separate download retry and transfer-only work is local, outside this release. New think-landing from the missed gold and tokin guards at 2i and 4b. Japan Shogi Association rules 02 and https://www.shogi.or.jp/knowledge/shogi/03.php. See .cache/swarm/dec26/{sources,R6b-engine.md,checks/r6-*}.
561e9005 through 81faced2. R6-board2 verified 40 nodes, 34 edges, 17 leaves, ten questions, 875 moves. Searched all 38 positions with Tsuyoura 11 mini, 4.5–5.3 s, MultiPV 4 or 5. R6-solve restored 66 Switch seats cards beside the original 100. Checked 8,702 moves, 147 wins and 19 mates, all defenses to three longer mates, excluding shorter mates at the start.
Two independent replays and fixes. R6-history 36 current reasons, 12 old and five real mistakes. R6-link, now and touch runs tested recommended chapter, all 12 phone and language pairs, forks, hand, flipped board, promotion, 4× CPU, touch, keyboard and accessibility tree. R6-ask1 and miss2 hide answers during questions, restore all 80 menu names on request.

## Round 7, practicing the other side

R7-slip0 found 388 opponent mistakes accepted in reverse, 301 reachable. R7-mirror0 credited 8h4d losing a bishop to 2b4d.
8bc5a4f3, 7e2bfee6 and f758141d. R7-verified 205 courses including 85 mirrors and 16,858 branches. Preserve all 494 opponent slips. Treat 234 mistakes with alternatives as errors, 154 others as ungraded examples. No change to past scores. R7-mirror1 and queue2 verified the original and reversed seats. R7-map preserves all 5,048 prior lesson questions and removes 438 opening path occurrences behind a newly rejected error. Two independent reviews found incorrect counts, seven goals, perspective errors and a regression on the map. Fixed and rechecked with R7-recover, voices and blocked. R7-keep passed production, format, lint, 45 checks and 11,848 moves.

## Round 8, quick attack against Fourth File Rook

New attack from both seats. Compare a silver beside the bishop with one behind it. Then check the rook’s escape after a pawn drop. Independent lines, checked against Peta and Tsuyoura. The publisher https://book.mynavi.jp/shogi/detail/id=143319 shows general formation and a Third File Rook example, not the opponent here. See the Fourth File formation at https://shogimatome.com/2023/10/16/居飛車党必見！！【対四間飛車へなちょこ急戦】-2/ and local diagrams in .cache/swarm/dec26/sources/r7. Both read through EOF including diagrams. Use the facts only.

The two new courses henachoko-vs-shikenbisha--knight and shikenbisha-vs-henachoko--silver have 44 questions, ten alternate opponent replies and nine explained errors. R8-engine.md in .cache/swarm/dec26 covers 184 moves and 154 distinct positions, Tsuyoura 11 mini searches 3.7–9.2 s, MultiPV 4 or 5, one thread, no book, 64 MiB. Peta and engine branch checks passed. All losses over 300 in the deeper check are illustrated mistakes. 69,319 strings with no originality flags. R8-groups2 verified four hydrated course goals and 20/20 planned setup moves from both seats. R8-all checked 209 trees, 87 mirrors and 17,220 edges. R8-first and R8-touch2 covered nine bilingual real touch scenarios, including wrong answers, promotion, a mirror and alternatives.

Two independent reviews replayed all 184 moves. Added P*4f, B*6d and alternative 4c4d. Corrected hints, a stationary pawn, blocks, guard questions, direction and timing in both languages. R8-council, clarify, clarify2, finalnotes, wording, retry, recaptures and drop checked corrections. R8-replay verified 12,032 moves, 119 matchups and 17,226 branches.

3d9f122d, 29be3422 and 91891ad6. New tutorial-henachoko. Six original partial boards using the formation and Japan Shogi Association rules above. Practice the knight fork, changed silver, defensive bishop and a counterattack when the knight cannot escape. See .cache/swarm/dec26/r8c-engine.md for all 49 distinct positions, MultiPV 4 or 5, 5.2–12.2 s. R8c-test1 and test2 played all ten original chapter and language pairs at 390×844. Wrong1 and wrong2 checked eight illustrated mistakes and retry. R8c-path followed search into the chapter, played a game from its ending and returned on English phone and Japanese desktop.

Two independent replays. Account for the captured silver and continue the fifth chapter’s stronger defense in chapter six. R8c-chase and escape confirmed both languages and the two unsafe promotions. A second review checked all 54 nodes, 48 moves, 13 move questions, three tap exercises and two Switch seats cards. R8c-recapture confirmed 2h2d 2c2d after the apparent free bishop, now explained. Corrected perspective and Japanese wording. R8c-grade, wordcheck and spelling match on 3,491 legal choices, 81 checks and 121 captures. R8c-spelling passed 193 units, 1,097 chapters, 21,323 moves, 69,421 strings, 404 matching files, 168 Switch seats cards, 133 glossary entries in 1,053 files.

## Round 9, decide before seeing the move

116ed557. R9-inventory found no study questions in the 87 reversed courses. Stop for 370 choices including 146 in Fourth File Rook matchups. Keep setup and add a jump to the first question in 198 courses. Separate the hint from the answer. Align explanations with the played line and keep the retry above extra analysis. R9-records checked all 209 opening trees, 2,793 existing opening questions and 4,471 guided questions. R9-skip, keys, hints2, attack, quiz, chase, shift and colours covered 390 px and desktop touch and keyboard in English and Japanese. Two valid recaptures now explain different consequences.

Independent review raised six findings. Confirmed a seal and star after one answer plus End, five branches with no graded questions, an inflated counter, a revealing title, hint conversion and a 40.8 px target. R9-strict checks 1,118 endings including 909 alternatives and all 1,048 multi-question partial paths. 18 hint and miss cases, including previous records at each level. R9-fixed and partial verified no unearned credit. R9-finish completed two lines after 25 and 28 setup moves with 2/2 answers, earned 3 stars each, reloaded both. R9-card passed type, production, format, lint, 45 checks and 12,032 moves. The independent recheck confirmed all six fixes. R9b-before-jump2, title-before and race-before reproduced three smaller findings. Protect all seven revealing translations, let completed lines count after navigating, and disable hints while a move is being checked. Keep notes that can reveal the answer hidden during quizzes.

## Review after an opening or a lesson

R7-queue2 gave only a solution. Match the explanation and saved course to the move played. R9b-phone shows a bishop lost for a pawn and the right move on retry. R9b-pre-repeat lost two supported answers at the next review. Across 495 repeated positions, keep alternatives in the same course. R9b-long-notes found eight authored lines cut short. R9b-replayed verified the endings of all 1,549 taught errors, 12,700 accepted moves per language and 287 alternate answers after saving. f91837fd passed production, types, 45 checks, 12,032 moves and 119 matchups. R9b-size, long-end, two-moves, repeats, plates-after and think covered small screens, alternative answers, bilingual playback and retry. First review flagged the board resizing, hand clipping, gaps in explanations and announcement timing. 73c44045. Explain the position where only a reply was offered. R9b-reasons checked 2,461 such moves, 89 alternative entries including five at the normally excluded initial position. R9b-capture-proof checked 4,305 legal replies per language. R9b-cost-fixed and free-fixed paused at a bishop capture, then continued. R9b-kept-silver saved the source of the 7i7h alternative. R9b-steady-fixed checked 54 board positions at 320 and 390 px, including double text, without a shift in hands, board or feedback. MoveStatus remained mounted. R9b-stretch-end, bishop-tile and think-wide-fixed verified keyboard scrolling, recovery, player names and the board control. R9b-stops passed build, lint, formatting, 45 checks, 12,032 moves and 119 matchups. Independent recheck found that the better move label disappeared at double text size and quiet replies only named the move. R9b-quiet-before reproduced both pawn breaks. R9b-label-fixed verified the label and 54 stationary positions. R9b-pawn-proof checked 6,433 quiet replies per language, including 186 trades with no way to take the rook. R9b-quiet-fixed verified the full explanation and spoken form in four live replays. R9b-pause passed production, type, format, lint, 45 checks and 12,032 moves.

## Move order

R9 comparison found eight older courses at odds on five early rook moves. R10-rook and timing confirm pawn breaks. Check the moves on both sides of the board, keep saves, correct course notes and replay independently before the one release.
