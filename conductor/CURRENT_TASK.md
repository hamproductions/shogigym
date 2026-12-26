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

1. 315be704. After skipping a movement review, input works on 6/6 rook and 5/5 bishop targets. First goal accepts one chapter, a game or three puzzles with at most three due reviews. r1* includes 12 browser migrations, 1,601 mate recaps and both languages through 14/14 chapters. At 4x CPU and 1.6 Mbps the first action took 6.63 s, first exercise 8.41 s. Two independent reviews and fixes. Second CPU 10:52–11:06 JST stopped at 281.21 units.
2. 78bd162f. Rewrote six introductory Fourth File Rook chapters and added five in shiken-after. Keep main lines, ply references and requested hand and promotion help. Hide answers until prediction. Facts from https://shogi-joutatsu.com/archives/2426 and https://github.com/yuki-keio/shogi. Rules from https://www.shogi.or.jp/knowledge/shogi/02.php and https://www.shogi.or.jp/knowledge/shogi/05.php. Both units, bougin-basics and compiler read. r2-engine.md covers 159 nodes, 119 distinct positions, Tsuyoura 11 mini 3.2 s and 5 s MultiPV 4, book off, one thread, 64 MiB. Branch checks and originality passed. Two independent reviews with corrections. Replayed 148 edges, 25 leaf paths and 138 texts. r2-paths-final covered 23,862 entries, 554 strategy chapters, 847 forks. Show all 13 alternatives after the main line. Gote quizzes, wrong drop and restore nine moves passed. r2-ready and r2-moved covered 48 visits and 30 playable endings. At 390 px the link showed before scrolling on 13/15.
3. e8db979c. Ask for the last chance from a real small game. Day 9 lost 1–3. On ply 17 only 5e5d of 19 saved it. Winning moves, defenses and opponent replies all accept alternatives. r3prod replayed 384 games and 14,472 legal answers. Simulated first players won 15/32 Pawns and Golds and 13/32 Pawn Races against level one. No human strength claim. At 320 px with double text fixed a crash and scrolling. Two independent reviews and fixes. r3-release passed 19/19 bilingual scenarios, five blocked navigation keys, four saved-game and promotion checks and two opponent replies. r3-words checked the Japanese spacing fix and keyboard return.
4. ed530d32 and 2330d953. Replay five personal mistakes. Explain their reply and changed guards. Remove irrelevant opening advice and duplicate retries. Preserve future due dates. Count independent successes, hints and revisits. r4-cal 33,300 dates and 793 moves per language. r4-keys and r4-size-check covered enlarged text, keyboard, language and 320 px. Separate checks on disputed checking sacrifices from ordinary analysis. Only reuse complete searches with the full matching line. r4-one checked 79,822 legal replies to distinguish wins from immediate mates. Two UI and two engine reviews with fixes. r4-replays both timeouts, eight completions, 25 traces. r4-scoped build, format, lint, 45 checks, 11,848 moves. r4-scope-live 25/25 including 4x CPU. r4-workers2 Tsuyoura Micro, Fairy and YaneuraOu, seven searches each with stops and retries. r4-recheck-coach 22,322 checks in 45 games, 406 searches. CPU 18:16–18:39 JST stopped at 277.76 units. Fresh CPU 18:44 JST, 277.63 units.

## Round 6, from two missed guards to play

R5 is separate. No account or transfer code on this public branch. Day 12 and 13 positions exposed a gold's blind spot, at 2i after 3h and at 4b beside a 3a tokin. New think-landing before the existing three-move unit. Compare the same target with different guards, give the learner the attacking side and test a change of plan. Use original positions only. Sources 02 and 03 of the Japan Shogi Association rules at https://www.shogi.or.jp/knowledge/shogi/03.php. Article lines 0–160 and all eight images read. See .cache/swarm/dec26/sources and checks/r6-*. Individually search every new position including replies and alternatives. Independent replay, touch checks and corrections before publication.

R6-board2 checks 40 nodes, 34 edges, 17 leaves, ten questions, 875 legal moves, 74 checks and 24 captures. Check-unit passed. Nine unrecaptured majors are the explicit examples being punished. R6b-engine.md records all 38 distinct positions. Tsuyoura 11 mini 4.5 to 5.3 s, MultiPV 4 or 5, book off, one thread, 64 MiB. The six goals are 4i3i, 2f2i+, 2f2h+, R*3b or R*5d, R*4b and 2b3a. R6-rebuild totals 192 units, 1,091 chapters, 21,275 moves, 68,627 strings with no originality flags. 401/401 generated data file hashes matched.

R6-reasons0 found nine wrong categories among 36 English and Japanese templates. Match the complete reason in both review screens and send a loose-piece mistake to think-landing. R6-history passed all 36 plus 12 older cases and five real mistakes, including both missed mates. No storage change.

The old global puzzle limit dropped 25 earlier Switch seats on rebuilding. Keep the two per unit with the clearest punishments and preserve all quality gates. R6-allseats includes the 100 unchanged old cards plus 66 new ones from 112 total units. R6-solve checked 166 positions, 8,702 possible moves, 236 played moves, three accepted alternatives, 147 material wins and 19 mates using the displayed hands. All four legal defenses to the three longer mates checked. No mate in one from those starts.

Independent review of 561e9005 found a shortcut in chapter six. Replace the bishop with a rook so just one of 46 moves takes the gold and keeps the rook. Match older reasons, use the board's dragon spelling and align both explanations. R6-now production build, formatting, lint with 542 warnings and no errors, 45 logic checks, 11,848 moves and 117 matchups. 12/12 chapters on 390×844 across both languages with zero reveals. R6-touch and r6-touch-b covered prompts, accessibility tree, a miss at 4x CPU, both forks, board and hand, a flipped board and promotion. R6-scroll and r6-scroll6 confirmed all recaps and quiz buttons reachable by swiping. R6-miss-retry verified 2b3a+ 5c4b, retry and 2b3a in both languages.

One remaining leak in r6-miss-retry. The standard study dropdown names the answer during an incorrect attempt. Keep destinations, match guided study's numbered labels during questions and retries, preserve move names on explicit reveal and ordinary browsing. Verify both languages before recheck.
