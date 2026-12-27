# Current work for 26–27 December 2026

ShogiGym in shogigym-swarm on feat/swarm-curriculum-ui-perf. Base 1e5cc5ef, rebased on sync-only main d7812286. Other checkouts out of scope. No Goal.

## Scope and constraints

Bilingual lessons, games and reviews. Large overhead board, sound opt-in. Keep places, rooms, settings and saves. .cache/swarm/dec26/{report.md,diary,screenshots,videos,checks}. English 390×844, Japanese 1280×800. Keyboard, accessibility tree, touch and slow-phone emulation. No physical phone, spoken screen reader, device audio or human strength tests.

Read AGENTS.md, CLAUDE.md, docs/{opponents,rooms,lessons,playable-lessons,words}.md, product decisions and .cache/swarm/BRIEF-{round4,review}.md. Sequential original lessons, engine every position, rebuild via scripts, independent review after checks. .cache/swarm/colab for engines, types and robots. Two owned CPUs max, three total. Stop when idle or at 100 units. No paid services. One muted headless browser. Local heavy queue.

## Skill coverage and checks

- shogi-lessons 1–60, sources-and-authoring 1–56, engine-and-verification 1–98 and playable-lessons 1–81 read through EOF. Authoring, engine and originality work below. Independent replay and touch runs for the Fourth File Rook units below.
- agent-usage 1–47 with updated router 1–451 and colab-gpu 1–54 with ledger 1–159 read through EOF. Quota checked before allocation and reviews. CPU 10:19–10:41 and 15:31–18:10 JST stopped. Shared balance 282.31 to 281.81 and 281.21 to 278.39 units.
- agent-browser 1–53, command, recording and trust references, dogfood 1–224, taxonomy and template, real-testing-evidence 1–58 read through EOF. Baseline and independent diary review complete.
- antislop 1–712, antislop-ui 1–374 and antislop-copywriting 1–671 read through EOF. Global during mode. Preserve the system and a calm board focus, review the actual text and artifact.
- diagnosing-bugs 1–138, the-council 1–59 and better-accessibility 1–131 plus focus-and-keyboard 1–137, hit-areas 1–94, motion-and-zoom 1–32, reporting 1–14, screen-readers 1–92, semantics-and-aria 1–78 read through EOF. Normal and stress checks complete.
- frontend-design 1–71, ux-heuristics 1–259, wcag-checklist 1–325, cultural-ux 1–358, ark-ui 1–172, disclosure 1–11, tabs 1–52, panda-css 1–185, panda.config.ts 1–119 and docs/words.md 1–182 read through EOF. Keep the current layout and visual system.
- antislop-layoutmobile 1–170 and ui-radar 1–98 read through EOF. UIZZE iOS chess puzzle and chess returned no screens. Piece guide follows actions to keep phone controls visible.
- common 1–12 and gh-runs-wait.sh 1–10 read through EOF. Sync deployment checked. Hold the lesson release.
- break-ui 1–181 and catalog 1–135 read through EOF. At 320 px and double text, fix header, summary and chapter count collisions with wrapping and shorter controls. Test real-size saved profiles.
- panda-css-theming 1–413 with local tokens, recipes and config, better-typography 1–156, better-layout 1–100, better-colors 1–86 and 17 linked references read 1–EOF. Preserve guide spacing and use existing light and dark colors. Verify glyphs, contrast and wrapping.

## Current state

28/28 visits ranked in .cache/swarm/dec26/report.md. English phone finished eight chapters, 26 reviews, six mates and two small games (1–1), zero days on target. Japanese desktop finished 14 chapters, two small games and one assisted 47-ply win. Independent reviewer checked all 28 records and nine captures.
1. Board input failed after skipping a review on days 7, 8 and 10.
2. Fourth File Rook (44 of 1,080 chapters) gave the move away. Let learners decide and explain the reply.
3. Apply actual win conditions to advice, revisit missed defenses and explain alternatives. Reviewed five saved personal mistakes on day 13.

## Public rounds

Hold for release review. No push. Pages run 52029188752 succeeded at d7812286. Rebased locally.

1. 51a175fb. After skipping a review, all 11 rook and bishop targets work. Goal now one chapter, one game or three puzzles plus at most three due reviews. 12 migrations, 1,601 mate recaps, 14 bilingual chapters. 4× CPU and 1.6 Mbps first action 6.63 s, exercise 8.41 s.
2. 758c459b. Six Fourth File Rook chapters rewritten, five added in shiken-after. Predict before hints. Facts from https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Rules at https://www.shogi.or.jp/knowledge/shogi/02.php and 05.php. checks/r2-engine.md covers all 159 nodes, 119 distinct positions, 3.2 s and 5 s MultiPV 4. R2-paths-final 23,862 entries, 554 strategy chapters, 847 forks. R2-ready and moved covered 48 visits and 30 playable endings. 13/15 links visible at 390 px.
3. 96b007c3. Replay the last chance in a small game. Day 9 only 5e5d of 19 moves saved it. R3prod 384 games, 14,472 legal answers. Simulated level-one wins 15/32 Pawns and Golds and 13/32 Pawn Races. R3-release 19 bilingual scenarios, keyboard, persistence and promotion including double text at 320 px.
4. 8b572a45 and fbd8505e. Explain the reply and changed guards in five personal mistakes. Remove unrelated advice and duplicate retries. R4-cal 33,300 dates, 793 moves per language. R4-one 79,822 replies. R4-scope-live 25/25. R4-workers2 three engines with stops and retries. R4-recheck-coach 22,322 checks in 45 games, 406 searches. All four rounds checked and independently reviewed twice with corrections. CPUs 10:52–11:06 JST stopped at 281.21 units and 18:16–18:39 at 277.76. CPU from 18:44 JST expired during interruption. 277.63 to 269.03 shared units. 27 Dec CPU 09:08–10:57 JST stopped. Shared balance 269.03 to 266.29 units.

## Rounds 6 and 7, mistakes and practice from the other side

87208604 through d61b9093. Think-landing after two missed gold and tokin guards. Japan Shogi Association 02 and https://www.shogi.or.jp/knowledge/shogi/03.php. checks/r6b-engine.md, Tsuyoura 11 mini on all 38 positions for 4.5–5.3 s. R6-solve restored 66 Switch seats cards beside the original 100. Checked 8,702 moves, 147 wins and 19 mates. R6-history 36 current reasons, 12 old and five real mistakes. R6-link, now, touch, ask1 and miss2 covered 12 phone cases, drops, flips, promotion, 4× CPU, hidden answers, 80 menu names and accessibility tree.

106abd80 through 109a4e05. R7-slip0 found 388 mistakes accepted in reverse, 301 reachable. R7-verified 205 courses including 85 mirrors, 16,858 branches, 494 opponent slips. 234 mistakes with alternatives count as errors, 154 as ungraded examples. Scores unchanged. R7-map preserves 5,048 prior lesson questions. R7-recover, voices and blocked rechecked goals, perspective, counts and the map. Both rounds had two independent reviews and corrections.

## Round 8, quick attack against Fourth File Rook

Compare two silver placements and check the rook’s escape after a pawn drop. https://book.mynavi.jp/shogi/detail/id=143319 covers the idea against Third File Rook. Fourth File formation at https://shogimatome.com/2023/10/16/居飛車党必見！！【対四間飛車へなちょこ急戦】-2/ and .cache/swarm/dec26/sources/r7. Both read through EOF including diagrams. Facts only.

henachoko-vs-shikenbisha--knight and shikenbisha-vs-henachoko--silver have 44 questions, ten alternate replies and nine explained errors. R8-engine.md covers all 184 moves, 154 positions at 3.7–9.2 s. Peta, engine and originality passed. R8-groups2 verified four goals and 20 setup moves. R8-first and touch2 covered nine bilingual scenarios including promotion, mirror and alternative replies. Two independent replays. Added P*4f, B*6d and 4c4d. Fixed guards, directions, timing and hints. R8-replay passed 12,032 moves, 119 matchups and 17,226 branches.

74cc9755 through d6e16a60. Six tutorial-henachoko chapters on forks, defense and counterattack. R8c-engine.md all 49 positions at 5.2–12.2 s. Two replays, 54 nodes, 48 moves, 13 questions, three tap exercises and two Switch seats cards. R8c test1–2, wrong1–2, path, chase, escape and recapture covered touch, mistakes and Play it out in both languages. R8c-spelling passed 193 units, 1,097 chapters, 404 matching files, 168 Switch seats cards and 133 glossary entries.

## Round 9, decide before seeing the move

a54ff274. No study questions in 87 mirrored openings. Stop for 370 choices including 146 in Fourth File Rook matchups. Jump to the first question in 198 courses. Separate piece hints and answers. Hide revealing titles and notes, protect ratings, retries and smaller screens. R9-strict checked 1,118 endings, all 1,048 partial lines, 18 scoring cases and 4,471 guided questions. R9-finish, title-before, jump2 and race-before protected two long completed lines, seven revealing translations and a rating race.

22bfb77b through d05fb955. Match the explanation to the move played and link it to its actual course. R9b-replayed covered 1,549 errors, 12,700 accepted moves per language and 287 alternate answers. R9b-capture-proof, label-fixed and pawn-proof verified 4,305 legal captures and 6,433 quiet replies per language including 186 trades with no recapture. 54 stationary board positions at 320 and 390 px including double text. R9b-pause passed build, type, lint, format, 45 checks and 12,032 moves. Two independent reviews with corrections in each round.

## Round 10, move order

Eight courses disagreed on five early rook moves. Teach the bishop guard first, then compare a slow castle to the immediate pawn break and practice forks and drops. R10-engine.md 669 moves, 614 positions at 1.4–9.45 s. R10-audit-d/e/g/h Peta and branch checks. R10-h-restore verified 15,171 saves, 1,408 score histories and 536 surprise replies. R10-h-available kept 532 former reviews behind mistakes or examples out of due cards.

R10-h-study, why, card, inline-quiz, reverse, offer and lance-play covered progress, hints at 320 px, surprise replies, both lances and drops, miss and retry. First reviewer replayed 652 moves. Added both rook chases, a gold defense and two faster alternatives. R10-i-label hides positive badges on known mistakes in 44 bilingual checks.

1d9834d0 and f5684de4. Second review checked 669 moves and saves. Corrected two references to Sente, added a defense at 7h. Two R10b replays found 15 errors, three missing explanations and an overlooked answer. R10b-engine.md covers 1,690 moves and 1,157 positions in 16 openings. R10b-ver-saves checked all earlier saves, including 1,489 returns to a mistake. R10b-stand, stand-ja, guard, drops, knight and replies passed 16 phone starts and eight touch drops.

9889d889. Correct three bishop forks. https://shogi-joutatsu.com/archives/7071, /3826 and /7105 match cached text. R10c-engine.md 403 moves and 183 boards. R10c-guards2, walk, checks and chase covered 24 bilingual chapter walks, check and block, declined trades, pinned rook and recaptures. Independent replay. R10c-both rechecked four examples after naming both squares and clarifying the king move.

e5a8e915. R10d checked 264 follow-up moves in 92 courses. Mark 23 more blunders in 21 openings. R10d-audit-1/2 and r10d-engine.md. Independent review. Corrected the silver lure in both languages. Same 1,821 nodes.

7c015e22. R10e-engine.md. 183 continuations in 160 chapters. Mark 23 errors in 20 units and two more in Chousoku. Replaced an archived position with an original guard. Same 2,919 moves. R10e-quiet-guard, language, units, choices, checkmate and release. Independent replay found one ambiguous interposition. R10e-block checked seven positions. The 4b bishop attacks the other bishop but the gold still falls. Dec27-last passed all five Mukai-Sakata chapters and 70,372 strings.

## Round 11, first board

b598ac3c. R11-before and mouse-base found 8 px phone and 34 px desktop shifts. R11-restore matched four reloads. R11-recheck-before reproduced a waiting game previewed as a lesson. Match route, docked panel and flat margins. Two reviews. R11-return-check build, lint, format, 12,253 moves, 119 matchups, 45 checks. R11-check matched endpoints in 46 trials.

## Direct connection and integration

R5e–g. Independent checks on the approved targets. 30 records, 14 settings, privacy, offline and second device. Direct connection retries after isolation reload. Clean and dropped socket passed. Sync owner published d7812286 separately.

## Round 12, restore and sync

f583ca39. Dec27-main, sheet, merged, 25, why, study, saves, available, grades and returning. No new keys. 54 review merges, daily goals and device keys. 12,747 accepted and 1,582 wrong answers per language. Zero grade conflicts. 1,097 chapters, 4,479 study questions, 209 openings with 375 decisions and 2,846 questions. All 15,171 old saves. Preserve custom sheet sizes.

Two independent reviews. Dec27-before-network, earlier-before-saved and before-index-catalog found a stale question, late restore overwriting a move and board waiting on the catalog. 1c1abca5. Offer Skip and ignore cancelled replies. Before-final-later and before-final-mate found active input during chapter switches and lost puzzles or rounds. c1aa3ee2. Disable stale shortcuts and keep unfinished practice on device. No new keys.

Dec27-integrated matched 317 remote files. Build, types, format, lint (542 warnings, 0 errors), 45 checks, 12,253 moves and 119 matchups. Dec27-accepted 25/25 groups. 71 layouts, seven delayed chapters, 8,574 frames after first board, zero blanks, max shift 0.016 px. Four returns, two at 4× CPU. All 40 pieces matched in 271 frames. Seven slow saves and catalog loads, five chapter switches, 11 puzzle or round returns including two network failures. Dec27-final-photos, 17 new chapters per language.

## Round 13, lesson cards

464bc436 on f782ecb5. Local only. CPU 6 closed, 11:02–11:52 JST, 266.17 to 265.08 shared units. Dec27-r13-inspect, faces and offline showed 0 px above four phone prompts, no help button edge and Japanese moves in sans serif inside English serif headings. Match guide spacing, outline lesson controls in both themes and tag Japanese moves for correct fallback. Controls and zoom at 320 px and double text found clipped Study and Quiz labels and a bishop tip that covered a piece when wrapped. Size to text and move the cue away from the selection.

Dec27-r13-final application-Cp18Dcn1.js. Nine remote source files matched. Build, types, lint (542 warnings, 0 errors), format, 45 checks, 12,253 moves and 119 matchups passed. Walk finished all 17 new and six revised chapters in each language with 120 moves, 30 tasks and zero reveals. Extras covered undo, restart, replay, both colors and flips. Visibility covered eight 320 px touch moves with enlarged text.

Dec27-r13-live. Eight hint tests with keyboard, touch and accessibility tree. 12 px gap on phones, 24 at 200%, 16 on desktop. No answer arrows before full reveal. Six font tests, cold, warm and blocked. Eight Study and Quiz switches, six retries, six searches, four correction cases and two game round trips. Touch on eight scrolled toolbars, seven first boards and 520 frames with zero shift or blanks.

Dec27-r13-pixels. 91 controls at least 44 px tall. Minimum edge contrast 4.566 and label 9.887. Four board pairs identical. Browser and servers closed. Independent review found no code blocker but the first comparison omitted the gap. Final dec27-r13-phone/learn.png includes both explanations. All nine sections match source pixels. Two pairs, 780×2176, d7812286 and 464bc436. Hold for release review.
