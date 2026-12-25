# Current task: new strategies and lessons for any opening

Status: **finished for 2026-12-25, both releases live**; "Open" below names what is left. Checkout: `~/code/shogigym-swarm`, branch `feat/swarm-curriculum-ui-perf` = `origin/main`. Delivery: push to `main`, one push per release. The owner's old checkout `~/code/joseki-practice` and `~/code/shogigym-coach` stay untouched.

## This round

Every package was written by one worker, searched position by position with the engine, then read, replayed and corrected by another one. Brief for writers: `.cache/swarm/BRIEF-round4.md`, for reviewers: `.cache/swarm/BRIEF-review.md`. Notes: `.cache/swarm/r4/<name>/`, engine results: `.cache/swarm/r4/engine/<unit or course>.md`.

| Part | Content |
| --- | --- |
| New strategies (13), lesson and course each | Right Fourth File and Gangi as own weapons, Sleeve Rook, Murata System, Sakata Opposing Rook, Yoryu Fourth File Rook, Third File Rook on move two, Iijima Pulled Bishop, Crab-Crab Silver, Bishop-Head Pawn, handicaps rook, bishop, lance |
| Ideas for any opening (11 units) | who is faster, their threat, three moves, sleeping piece, one more attacker, trades, calm defense, winning when ahead, fighting when behind, king into the enemy camp, famous proverbs |
| Whole games in five stops (4 units) | `game-bougin`, `game-shiken`, `game-nakabisha`, `game-migishiken` |
| Cheat sheets (11) and flow charts (2) | High, Gold and Left Mino, Ranging Rook Anaguma; seven sheets for the ideas; charts `sodebisha`, `murata` |
| Older courses | all 69 replies that showed a general question have their own now (41 courses) |
| Path and menus | stage `think` with Turtle, pages for Sleeve Rook and Murata System, eight new openings for the opponents, rook, bishop and lance in the handicap ladder (`extra` steps: the game of the day never waits for them) |
| Practice | "Switch seats": punish the mistake you know (`src/features/switch-seats/`, data by `scripts/build-switch-seats.ts`, not part of `bun run lessons`) |
| App | recall round survives a reload, result of the game in the win chance, 200 percent text on phones, own rules in My games |

Data files were split: `src/data/{strategies,matchups,courseSides,curriculum,tutorials}.ts`.

Second release of the day: "Who is faster?" (`think-race`, six chapters, with its place on the path and a link from the sheet), questions in side lines reach the learner (`scripts/lessons/unit.ts` attaches them like those of the main line; 128), `new-iijima-hikikaku` and `new-handicap-rook` have main lines of their own, and with text at 200 percent on a phone the name plates no longer cover the board.

Checked in the running app: all 128 side questions answered, 139 chapters of the 26 changed units played, both courses solved, a sheet quiz after a reload, the win chance after resigning, a small game opened in My games. At normal text size three screens are pixel for pixel as before.

Open:

- First picture at the plain start address: `src/boot/look.ts` picks the view by path, so `/` always reads the view kept for lessons (`study`). With a game open and "above" chosen in games only, the picture shows the seat view and the board then comes up from above. At `/play` it is right. Fix: at `/`, read the mode of the saved session (`spar` and `view` are games). Pictures: `.cache/swarm/r4/splash/`. Not fixed yet, waits for the owner.
- `taifuri-iijima` chapter 3 still plays the published attack with the silver on 3g.
- An opponent with the Pulled Bishop is only sound against Ranging Rook.
- Nothing was tried on a real phone or with a screen reader.

How to search a package: `.cache/swarm/r4/evidence.zsh <unit or course id>...` (every position, four best moves, flags), single positions: `.cache/swarm/r4/positions.mjs`. Machines: engine jobs, type checks and robots run on a rented machine (`.cache/swarm/slot`, `.cache/swarm/heavy`, `.cache/swarm/colab/setup.zsh 3`); the queue never falls back to this Mac, and `.cache/swarm/colab/reconnect.pl` opens a broken tunnel again. Workers on the work account may not use scripts that open ssh: they get the engine results as files.

## Earlier on 2026-12-24 and 25: audit of the whole app, both releases out

1. **Audit (done):** 23 auditors, one part each: order of learning, mates, tactics, coach, opponents, sheets and charts, replies outside the joseki, English, Japanese, state bugs, engine and board bugs, ideas; first phone session, week two, games, one strategy, practice, own games, access, design; speed and memory, first session on a computer, menus and settings. 236 findings and ideas. List: `node .cache/swarm/audit/merge.mjs`.
2. **Fix and improve (done):** 21 parts with one owner each, then used in the running app by someone who did not write them (192 more defects), then closed by the owner. Tasks and reports: `.cache/swarm/audit/fix/<part>.{task.md,more.md,json}`; every report lists what stays open.
3. **Independent code reading (done):** two rounds over the whole change (`.cache/swarm/audit/r1/`), the second one without anything that stops or loses something.
4. **Rooms (done):** four, one per season, modelled in three.js code without any external modelling program (`src/rendering/rooms/`, `docs/rooms.md`): cherry pavilion `sakura` (spring), tatami room `traditional` (summer), farmhouse with hearth `momiji` (autumn), night room `casual` (winter). Picked by picture in the settings (`public/previews/rooms`). Mulberry stands, carved legs, real wood on board and night table (`board3d/furniture/`).
5. **Players (done):** hands that pick up, carry and set down, taking back, promotion in the fingers; sitting postures (rest, thinking, hand at the chin, bow, chair), checked by numbers: hands and fingers never inside cloth. Open: in the night room White's fingertips touch the board edge for a moment when taking on 5b, and Black's hair dips up to 2.7 cm into the vest when reaching for the farthest row; hands rest 1.5 to 2.5 cm above the thighs. Resting hands and hair were measured frame by frame on a Mac: no more jumps (`touch.ts`, `springs.ts`).
6. **Brush stroke (done):** black ink, brush letters, red seal for openings, castles, tactics and 王手 on every board (`src/app/stage/AnnounceBadge.tsx`).
7. **In the room (done):** games open in the seat view with the opponent across, the room over the whole screen behind floating bars, no intro, ready still pictures as first picture, free camera without a mode; the seat is the first view everywhere a room is on. Room sound (`src/appearance/ambience/`) is off until switched on. On upright phones the board takes 78 % of the width in the floor rooms; board and both stands fill the screen.
8. **Pieces (done):** five clear grains cut from one block, five finishes, larger lettering; first 3D board 3.0 s instead of 3.6 s and 5.7 MB of piece textures instead of 27.8 MB on the same machine.
9. **Marks and bars (done):** no one-sided coloured line on rounded boxes, even margins in all bars, new name plates.
10. **Split (done, reviewed):** `Application.tsx` into `src/app/shell/`, `settings.ts` into `src/appearance/settings/`.
11. **Measured:** four rooms in the seat view at 2880 x 1800 on an M2 Pro: 60 frames per second, longest gap 17 ms. Memory: 60 lessons in a row 858 to 889 MB, 92 games and 276 changes of place 697 to 725 MB. Robots: 929 chapters and 107 courses without a failure.
12. **Independent reviews (done):** rooms and furniture, banner and settings, hands and sound, seat view, pieces, split; every confirmed point is cured or named here.

Not tested: real iPhone and Android phones (long press, home bar, graphics chips), a screen reader, music playing on a phone while a room sounds.

Release path: `.cache/swarm/colab/check.zsh` (frozen copy: lessons, courses, words, castles, types, lint, format, build), `.cache/swarm/colab/robots.zsh lessons|courses` (every chapter and every course at phone size, also checks the tick), `.cache/swarm/audit/walk/side.mjs` (questions in side lines, which the other robots never enter), `.cache/swarm/release/fetch.zsh`, `.cache/swarm/release/coord/commit.py`, `push.sh`. Files of people in the middle of something are held back by `.cache/swarm/release/hold.txt` (none at the moment).

The Mac is the limit: 16 GB shared with other projects, one kernel panic on 2026-12-24 at 17:39 when the swap ran full. Builds, checks, engine jobs and lesson robots run on a rented 8-core machine, pictures of the 3D board on a second one with a Tesla T4 (`.cache/swarm/audit/browser` with `LOOK=real`); only editing happens here.

## Goal

Someone who barely knows the rules opens the app and learns by doing. Every day they move pieces, the board answers at once, they win something small and they take away one idea they can use in a real game.

## Requirements

1. The learner is a novice: plain words, one idea at a time, no assumed vocabulary. The beginner path is improved before dan-level material.
2. Fun: small wins often, opponents that surprise, a real game at the end of a line.
3. Interactive: the learner acts in every step. Reading without anything to do is a defect.
4. Look back: what was learned stays within reach during lessons and games (ideas, shapes, own mistakes).
5. Cheat sheets: one picture-first page per topic (piece moves, values, castles, tactics, mating patterns, what to check each turn, every strategy). Flowcharts are the centre of each strategy sheet.
6. Easy to picture, understand and remember: small boards and arrows before text, one short line to remember per page. A text-only page fails review.
7. Six tracks: lessons, joseki, new joseki, existing joseki, UI/UX, performance.
8. Work runs in parallel with one owner per file. This replaces the one-writer default of `AGENTS.md` for this task only. Every batch gets an independent review.
9. Every unit of work has one owner and is reviewed by someone who did not write it.
10. Everything in `CLAUDE.md` under Product direction stays: no homepage, board first, five places, no feature removed.

## Baseline (measured 2026-12-23)

| Measure | Value |
| --- | --- |
| Joseki courses | 86, with 228 end positions and 128 forks; about 14 are one single line |
| Opponent replies other than the main one | 104 written, never played by the opponent in quiz (`useOpponent.ts` uses `mainBranch`) |
| Learner moves with an explanation | 1,358 of 1,711 |
| Mistakes that show the punishment | 46 of 99 |
| Lesson units | 162 with 1,725 questions |
| Beginner path (rules, basics, first castles; 20 units) | 364 steps: 99 ask for a move, 265 are only read; 25,213 Japanese characters |
| Weakest AI opponent | `beginner`: 150 ms search, picks among 4 moves within 20% win rate |
| End of a line | quiz, again, next; no game against the AI from that position |
| Strategies without any joseki course | Migi-gyoku. Lessons but no course: Aono, Yuuki, mutual Side Pawn, elmo, Climbing Gold, Sparrow Attack, Tomahawk, Oni-goroshi, Pac-Man, Duck, all handicaps |

## Fixed constraints for course edits

- Existing main lines keep their moves and ply numbers: 20 flowcharts (`data/plans`, `at.ply`) and `src/utils/derivedCourses.ts` point into them. Add branches, notes, questions and later moves.
- Rules: `docs/lessons.md`, `.agents/skills/shogi-lessons`. Original text and positions only.

## State after the first swarm (2026-12-24 07:55)

Ten releases are live. The ninth carries wave two (104 lessons), the tenth the last four joseki courses. The seventh carries all corrections of the readers and accepts the best move at 12 more places, the eighth keeps the explanation clear of the button bar on phones.

| Track | State |
| --- | --- |
| Beginner lessons (21 units), castles (8), castle breaking (4), endgame (6) | rebuilt as lessons you play, read and corrected by someone who did not write them |
| First strategies (10 units), tactics (9 units) | rebuilt, read twice and corrected by someone who did not write them |
| Other strategy lessons (104 units) | rebuilt, read twice and corrected by someone who did not write them |
| Existing joseki (86 courses) | all reworked and through the course gate; read and corrected by someone who did not write them |
| New joseki | 21 courses (11 strategies, 6 answers to traps, 4 handicap games); all read and corrected |
| Cheat sheets (28), flow charts (20), notebook, recall with stars | live |
| First minute, small first games, ten opponents, tactics one trick at a time | live |
| Speed | board draws only on change, engine starts at first use, first visit about 290 MB (was 890 at the peak) |

How the work is organised:

- What a finished lesson, course or cheat sheet needs, and what readers keep finding: `docs/playable-lessons.md`. The course gate is `scripts/lessons/check-course-quality.mjs`.
- Workers write only their own files; briefs, readers' notes, release and browser-test tools are in `.cache/swarm/` of this checkout (not in git). Shell files are wired by the coordinator.
- Engine jobs go through `.cache/swarm/slot` (five at a time, first come, first served, stuck jobs and jobs above 3 GB are ended, TypeScript jobs run under node).
- A release is built from a frozen copy that puts back the committed version of every course that fails the gate and every unit that fails `check-unit.ts`.

## Next action

Ask the owner about the first picture at the start address (see Open). `~/code/joseki-practice` is still at an old commit with several hundred uncommitted changes of its owner, and `~/code/shogigym-coach` holds uncommitted work of another task; both are left alone.

Done on 2026-12-24:

- Joseki courses for the last four strategies without one (Yuuki, Double Side Pawn, Sparrow Attack, meeting the Duck), read by someone who did not write them and solved as quizzes. Answers to surprise openings are filed under surprise openings. One word for a square (マス) in lessons, courses, charts and app texts; only the name 升田 stays.
- Wave two: the 104 strategy lessons outside the beginner path went from 1,049 of 2,445 steps with something to do (43%) to 2,638 of 3,089 (85%), in 458 chapters. Nine writers, five readers who did not write them (every unit read twice, notes in `.cache/swarm/reports/wave2-*.md`), all chapters played at phone size. A few asked moves stay 200 to 530 below the best move because the opening or a flow chart rests on them; a better move is accepted there with an honest note.
- After a strategy quiz the result card shows the line to remember, and the notebook saves it.
- Memory: a helper script opened a new engine per position, took 22 GB and nearly filled the disk. `.cache/swarm/slot` ends a job above 3 GB, `.cache/swarm/watch.sh` reports memory too, and the rule of one engine per process is in the lesson skill.
- Engine check of every learner move (2,830 different ones in 103 courses, 100,000 nodes each, the 71 closest again with 1,000,000): 24 lost more than 300. At 10 of them the best move was accepted already, 12 now accept it (each one played in the quiz to the end of its line). Left: `original-ibisha-shiken-sente` move 33, where the best move changes from search to search, and the knight fork in `kuzushi-mino-36kei`, whose question asks for exactly that drop.
- All 471 chapters of the 58 rebuilt units played in a browser at desktop size, no page error.
- All 103 joseki courses solved as quizzes from start to end at phone size, against 96 varied replies: no failure, no right answer turned down.
- Phone size (390 x 844): the button bar covered the explanation after a solved task and under longer texts. Fixed in `LessonGuide.tsx` and `TaskCard.tsx`. All 471 chapters played on the fixed version: 3,982 steps, no error, no covered text except at chapter ends, where only the result card below the text needs a scroll.

## Known limits

- Phones use two engine threads instead of four, so the two strongest opponents are weaker there; how much is not measured.
- A few asked moves stay 200 to 530 below the engine's best move because the opening or a flow chart rests on them. A better move is accepted at most of them, with a note. Known exceptions: `new-ahiru-uke` 18 (about 270), `original-ibisha-shiken-sente` 33 (the best move changes from search to search) and `kuzushi-mino-36kei` 1 (the question asks for exactly that fork).
