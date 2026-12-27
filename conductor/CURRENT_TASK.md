# Current work for 26–27 December 2026

ShogiGym in shogigym-swarm on feat/swarm-curriculum-ui-perf. Original base 1e5cc5ef. Sync-only main d7812286 deployed separately. Earlier round hashes are before the local rebase. Other checkouts are out of scope. No active Goal. This record replaces the previous one.

## Scope and constraints

28 simulated visits inform lessons, games, mistakes and reviews. Bilingual, easy to start with the board large, overhead and sound opt-in. Keep the five places, rooms, settings and saves. See .cache/swarm/dec26/{report.md,diary,screenshots,videos,checks}. English phone 390×844, Japanese desktop 1280×800. Keyboard, accessibility tree, touch and slow-phone emulation. No physical phone, spoken screen reader, human strength or device sound tests.

Read AGENTS.md, CLAUDE.md, docs/{opponents,rooms,lessons,playable-lessons,words}.md, product decisions and .cache/swarm/BRIEF-{round4,review}.md. Original lessons sequentially, search each position, independent review after checks. Rebuild through scripts. Use .cache/swarm/colab and slot for remote engines, types and robots. At most two owned runtimes, three total, stop at 100 units remaining or when idle. No paid services. One headless muted browser. Local heavy queue only for builds or checks. Private client work stays local on its separate branch.

## Skill coverage and checks

- shogi-lessons 1–60, sources-and-authoring 1–56, engine-and-verification 1–98 and playable-lessons 1–81 read through EOF. Authoring, engine and originality work below. Independent replay and touch runs for the Fourth File Rook units below.
- agent-usage 1–47 with updated router 1–451 and colab-gpu 1–54 with ledger 1–159 read through EOF. Quota checked before allocation and reviews. CPU 10:19–10:41 and 15:31–18:10 JST stopped. Shared balance 282.31 to 281.81 and 281.21 to 278.39 units.
- agent-browser 1–53, command, recording and trust references, dogfood 1–224, taxonomy and template, real-testing-evidence 1–58 read through EOF. Baseline and independent diary review complete.
- antislop 1–712, antislop-ui 1–374 and antislop-copywriting 1–671 read through EOF. Global during mode. Preserve the system and a calm board focus, review the actual text and artifact.
- diagnosing-bugs 1–138, the-council 1–59 and better-accessibility 1–131 plus focus-and-keyboard 1–137, hit-areas 1–94, motion-and-zoom 1–32, reporting 1–14, screen-readers 1–92, semantics-and-aria 1–78 read through EOF. Check break-ui after the normal pass.
- frontend-design 1–71, ux-heuristics 1–259, wcag-checklist 1–325, cultural-ux 1–358, ark-ui 1–172, disclosure 1–11, tabs 1–52, panda-css 1–185, panda.config.ts 1–119 and docs/words.md 1–182 read through EOF. Keep the current layout and visual system.
- antislop-layoutmobile 1–170 and ui-radar 1–98 read through EOF. UIZZE iOS chess puzzle and chess returned no screens. Move the piece guide after actions so hints do not clip phone controls.
- common 1–12 and gh-runs-wait.sh 1–10 read through EOF. Match Pages to the pushed revision and check live assets.
- break-ui 1–181 and catalog 1–135 read through EOF. At 320 px and double text, fix header, summary and chapter count collisions with wrapping and shorter controls. Test real-size saved profiles.

## Current state

28/28 visits ranked in .cache/swarm/dec26/report.md. English phone finished eight chapters, 26 reviews, six mates and two small games (1–1), zero days on target. Japanese desktop finished 14 chapters, two small games and one assisted 47-ply win. Independent reviewer checked all 28 records and nine captures.
1. Board input failed after skipping a review on days 7, 8 and 10.
2. Fourth File Rook (44 of 1,080 chapters) gave the move away. Let learners decide and explain the reply.
3. Apply actual win conditions to advice, revisit missed defenses and explain alternatives. Reviewed five saved personal mistakes on day 13.

## Public rounds

Hold publication. Do not push any branch or change live. Pages run 52029188752 succeeded at d7812286. Rebase locally on that revision. Verify the combined build, including a phone return to a waiting game, then share screenshots with the coordinator for a new decision.

1. 315be704. After skipping a review, all 11 rook and bishop targets work. Goal now one chapter, one game or three puzzles plus at most three due reviews. 12 migrations, 1,601 mate recaps, 14 bilingual chapters. 4× CPU and 1.6 Mbps first action 6.63 s, exercise 8.41 s.
2. 78bd162f. Six Fourth File Rook chapters rewritten, five added in shiken-after. Predict before hints. Facts from https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Rules at https://www.shogi.or.jp/knowledge/shogi/02.php and 05.php. r2-engine.md covers all 159 nodes, 119 distinct positions, 3.2 s and 5 s MultiPV 4. R2-paths-final 23,862 entries, 554 strategy chapters, 847 forks. R2-ready and moved covered 48 visits and 30 playable endings. 13/15 links visible at 390 px.
3. e8db979c. Replay the last chance in a small game. Day 9 only 5e5d of 19 moves saved it. R3prod 384 games, 14,472 legal answers. Simulated level-one wins 15/32 Pawns and Golds and 13/32 Pawn Races. R3-release 19 bilingual scenarios, keyboard, persistence and promotion including double text at 320 px.
4. ed530d32 and 2330d953. Explain the reply and changed guards in five personal mistakes. Remove unrelated advice and duplicate retries. R4-cal 33,300 dates, 793 moves per language. R4-one 79,822 replies. R4-scope-live 25/25. R4-workers2 three engines with stops and retries. R4-recheck-coach 22,322 checks in 45 games, 406 searches. All four rounds checked and independently reviewed twice with corrections. CPUs 10:52–11:06 JST stopped at 281.21 units and 18:16–18:39 at 277.76. CPU from 18:44 JST expired during interruption. 277.63 to 269.03 shared units. New CPU from 09:08 JST on 27 Dec, 269.03 units.

## Rounds 6 and 7, mistakes and practice from the other side

561e9005 through 81faced2. New think-landing after two missed gold and tokin guards. Japan Shogi Association 02 and https://www.shogi.or.jp/knowledge/shogi/03.php. See .cache/swarm/dec26/{sources,R6b-engine.md,checks/r6-*}. 40 nodes, 34 edges, 17 leaves, ten questions, 875 moves. Tsuyoura 11 mini searched all 38 positions, 4.5–5.3 s. R6-solve restored 66 Switch seats cards beside the original 100. Checked 8,702 moves, 147 wins and 19 mates. R6-history 36 current reasons, 12 old and five real mistakes. R6-link, now, touch, ask1 and miss2 tested 12 phone and language pairs, hand, flipped board, promotion, 4× CPU, keyboard, hidden answers, 80 menu names and accessibility tree.

8bc5a4f3 through f758141d. R7-slip0 found 388 mistakes accepted in reverse, 301 reachable. R7-verified 205 courses including 85 mirrors, 16,858 branches, 494 opponent slips. 234 mistakes with alternatives count as errors, 154 as ungraded examples. Scores unchanged. R7-map preserves 5,048 prior lesson questions. R7-recover, voices and blocked rechecked goals, perspective, counts and the map. Both rounds had two independent reviews and corrections.

## Round 8, quick attack against Fourth File Rook

New attack from both seats. Compare a silver beside the bishop with one behind it. Then check the rook’s escape after a pawn drop. Independent lines, checked against Peta and Tsuyoura. The publisher https://book.mynavi.jp/shogi/detail/id=143319 shows general formation and a Third File Rook example, not the opponent here. See the Fourth File formation at https://shogimatome.com/2023/10/16/居飛車党必見！！【対四間飛車へなちょこ急戦】-2/ and local diagrams in .cache/swarm/dec26/sources/r7. Both read through EOF including diagrams. Use the facts only.

henachoko-vs-shikenbisha--knight and shikenbisha-vs-henachoko--silver have 44 questions, ten alternate replies and nine explained errors. R8-engine.md covers all 184 moves, 154 positions at 3.7–9.2 s. Peta, engine and originality passed. R8-groups2 verified four goals and 20 setup moves. R8-first and touch2 covered nine bilingual scenarios including promotion, mirror and alternative replies. Two independent replays. Added P*4f, B*6d and 4c4d. Fixed guards, directions, timing and hints. R8-replay passed 12,032 moves, 119 matchups and 17,226 branches.

3d9f122d through 91891ad6. Six original tutorial-henachoko chapters on a knight fork, changed silver, defensive bishop and counterattack. R8c-engine.md covers all 49 positions at 5.2–12.2 s. Two independent replays, 54 nodes, 48 moves, 13 questions, three tap exercises and two Switch seats cards. R8c test1 and test2, wrong1 and wrong2, path, chase, escape and recapture covered touch in both languages, mistakes and play from here. Continue the fifth chapter in chapter six. R8c-spelling passed 193 units, 1,097 chapters, 21,323 moves, 69,421 strings, 404 matching files, 168 Switch seats cards, 133 glossary entries in 1,053 files.

## Round 9, decide before seeing the move

116ed557. No study questions in 87 mirrored openings. Stop for 370 choices including 146 in Fourth File Rook matchups. Jump to the first question in 198 courses. Separate piece hints and answers. Hide revealing titles and notes, protect ratings, retries and smaller screens. R9-strict checked 1,118 endings, all 1,048 partial lines, 18 scoring cases and 4,471 guided questions. R9-finish, title-before, jump2 and race-before protected two long completed lines, seven revealing translations and a rating race.

f91837fd through 41885ed6. Match the explanation to the move played and link it to its actual course. R9b-replayed covered 1,549 errors, 12,700 accepted moves per language and 287 alternate answers. R9b-capture-proof, label-fixed and pawn-proof verified 4,305 legal captures and 6,433 quiet replies per language including 186 trades with no recapture. 54 stationary board positions at 320 and 390 px including double text. R9b-pause passed build, type, lint, format, 45 checks and 12,032 moves. Two independent reviews with corrections in each round.

## Round 10, move order

Eight older courses disagreed on five early rook moves. Teach the bishop guard first. Compare a slow castle to the immediate pawn break, a lance fork with two captures, two safe drops and a trap. Search records in .cache/swarm/dec26/r10-engine.md cover all 669 moves, 614 positions, Tsuyoura 11 mini, 1.4–9.45 s. R10-audit-d/e/g/h include Peta and branch checks. R10-h-restore verified all 15,171 old saves. Preserve 13,591, transpose 126, rewind eight before an unfinished swap and 1,446 to a mistake. 1,408 score histories and 536 surprise replies. R10-h-available keeps 532 former review positions behind mistakes or examples out of due cards.

R10-h-study, why, card, inline-quiz, reverse, offer and lance-play covered progress, hints at 320 px, surprise replies, both lances and drops, miss and retry. First reviewer replayed 652 moves. Added both rook chases, a gold defense and two faster alternatives. R10-i-label hides positive badges on known mistakes in 44 bilingual checks.

b08bec31. Second independent review checked 669 moves and saves. R10-i-seats corrected two English references to Sente. Added a defense at 7h to the immediate recapture mistake.

5b23eec2. R10b-guard, drops, knight and replies covered 16 phone starts in both languages. Two independent replays. Fixed 15 later errors, three missing explanations in reverse and an overlooked answer. R10b-middle-drop searched 14 positions. Protect the lance with the knight, pawn or king guarding a bishop. A pawn takes the bishop on 5e. R10b-engine.md covers 1,690 moves and 1,157 positions in 16 openings. R10b-ver-saves checked 15,171 published saves, including 1,489 returns to a mistake. Preserve scores. R10b-stand and stand-ja passed all eight touch drops.

7b6a7607. R10c corrects three bishop forks. Check and dragon attack on the same board. Declared references https://shogi-joutatsu.com/archives/7071, /3826 and /7105 match cached text. The first line allows an early bishop trade. In the second the defender has a gold to block. R10c-engine.md covers all 403 moves and 183 boards. R10c-guards2, walk, checks and chase tested both languages, 24 chapter walks, check and block, both declined trades, pinned rook and recaptures. Independent replay. R10c-both rechecked four scenarios after naming both squares and clarifying when the king may move.

86ce146d. R10d checked 264 follow-up moves in 92 courses. Mark 23 more blunders in 21 openings. R10d-audit-1/2 and r10d-engine.md. Independent review. Corrected the silver lure in both languages. Same 1,821 nodes.

5d6162f4. One mistake was still rewarded in another course at eight positions. Verified 183 continuations in 160 chapters. Mark 23 errors in 20 units and two more in Chousoku. R10e-engine.md covers these and the other position nodes. Replaced an old diagram matching an archived opening with a fresh line where the left gold and silver both protect the king. See r10e-quiet-guard, language, units, choices and checkmate. Same 2,919 moves, four replaced positions. R10e-release checks 12,747 accepted and 1,582 mistaken answers in each language. Zero grade conflicts. 1,097 chapters, 4,479 study questions, 209 openings with 375 decisions and 2,846 questions. All 15,171 saves checked. Independent replay found one ambiguous interposition. R10e-block checked seven positions. The 4b bishop attacks the other bishop but the gold still falls. R10e-25 passed 25 grades and 46 explanations. Dec27-last passed all five Mukai-Sakata chapters and 70,372 strings.

## Round 11, first board

0e856676. R11-before, desktop and mouse-base. The first picture missed the board by 8 px on a new phone and 34 px on flat desktop. R11-restore matched four reloads after recording hands and fractional height. R11-recheck-before reproduced a waiting game previewed as a lesson. Match the actual route, docked panel and flat board margins. Both custom heights returned to 42% in the live app. Two reviews. R11-return-check build, lint, format, 12,253 moves, 119 matchups, 45 checks. R11-check matched first and last board in 46 trials. Check intermediate frames after rebase.

## Direct connection

R5e 7365e200 signed-in and 779ea29b public. Direct return precedes isolation. R5e checked 30 records, 14 shared preferences, guest privacy, offline, two tabs, 320 px and 106 welcome cases. R5f ef57a78b and e2198a7d start second devices on Play. Test origins only. Delayed accounts, 7.8 s move retention, guest settings, six board alignments, 4.2 s first returns. R5f-resolved and ready passed 22 cases, three builds, regressions, lint and format. Two reviews per round, both pairs handed off, no push.

R5g 95cd7d09 signed-in and d7812286 public. Matched direct.ts at 34e70d2 and changed two boot conditions. Three builds, two lint, format and regression checks, independent review. R5g-no-clear, return, missing, drop, no-server and local-visit cover two failed exchanges, reopening at 62 s, server away, guest and signed out. After clearing site data in a reused tab a timer was lost on isolation reload. One extra quiet retry, no loop. Clean launch, regular returning visitor and dropped socket passed. Handed back both commits and cleaned both checkouts. Public version is the new base for the lessons.
