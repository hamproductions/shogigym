# Current task: a novice learns shogi by playing

Status: **in progress** (started 2026-12-23). Checkout: `~/code/shogigym-swarm`, branch `feat/swarm-curriculum-ui-perf` from `origin/main` c1adee0. Delivery: push to `main`. The owner's old checkout `~/code/joseki-practice` stays untouched.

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

## State (2026-12-24 02:50)

Five releases are live or deploying; the sixth carries the corrections of the strategy and tactics reader and what the joseki readers have finished.

| Track | State |
| --- | --- |
| Beginner lessons (21 units), castles (8), castle breaking (4), endgame (6) | rebuilt as lessons you play, read and corrected by someone who did not write them |
| First strategies (10 units), tactics (9 units) | rebuilt, read twice and corrected by someone who did not write them |
| Existing joseki (86 courses) | all reworked and through the course gate; two readers at work |
| New joseki | 17 courses (8 strategies, 5 answers to traps, 4 handicap games); the last 9 are being read |
| Cheat sheets (28), flow charts (20), notebook, recall with stars | live |
| First minute, small first games, ten opponents, tactics one trick at a time | live |
| Speed | board draws only on change, engine starts at first use, first visit about 290 MB (was 890 at the peak) |

How the work is organised:

- Workers write only their own files; briefs, reports, the course gate and `RELEASE.md` are in `.cache/swarm/` (not in git). Shell files are wired by the coordinator.
- Engine jobs go through `.cache/swarm/slot` (five at a time, first come, first served, stuck jobs are ended, TypeScript jobs run under node).
- A release is built from a frozen copy that puts back the committed version of every course that fails the gate and every unit that fails `check-unit.ts`.

## Next action

1. Release six: freeze, check, look at it in the browser, push, open the live site once (`.cache/swarm/RELEASE.md`).
2. When the two joseki readers report (29 and 40 courses): check their findings against the files, then release seven the same way.
3. After that, the list under "Before shipping" that is still open: the engine check of every learner move on a quiet machine.

## Before shipping

- Engine check of every learner move again when the machine is quiet: searches are timed, and other work slowed them to about a third during the night.
- Wire: notebook (Learn page, beside a running game), sheets, first minute, opponents, play-out. Looking something up may never change a running game or puzzle (`usePlanBoard` only acts in Learn without an open course).
- Click through on desktop and phone size, independent review, then lint, types, format, build, push.
