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

## State (2026-12-24 01:15)

| Track | State |
| --- | --- |
| Beginner lessons (21 units) | rebuilt: 439 of 487 steps ask for an action. Independent reader found 39 defects in 15 units; a writer fixes them |
| Existing joseki (86 courses) | 32 pass the course gate; four lanes check those and write the rest, a second crew owns 29 (`.cache/swarm/claims`) |
| New joseki | 8 strategies finished and wired; 9 more (traps, handicaps) being written, not wired yet |
| Cheat sheets (28) | finished, 34 reader findings fixed. Flow charts for 20 strategies |
| Tactics practice | ten tricks one at a time, wired |
| First minute, tasks on the board, play-out against the AI, notebook, recall | finished. Design review: 17 must-fixes applied |
| Small first games, sheet collection, welcome as a move | being written |
| Opponents, speed | being written |

How the work is organised:

- Workers write only their own files; briefs, reports and the course gate are in `.cache/swarm/` (not in git). Shell files are wired by the coordinator.
- Engine jobs go through `.cache/swarm/slot` (five at a time, first come, first served, stuck jobs are ended, TypeScript jobs run under node because bun needs 1.2 GB per engine and sometimes hangs).
- A release is built from a frozen copy that puts back the committed version of every course that fails the gate and every unit that fails `check-unit.ts`.

## Before shipping

- Engine check of every learner move again when the machine is quiet: searches are timed, and other work slowed them to about a third during the night.
- Wire: notebook (Learn page, beside a running game), sheets, first minute, opponents, play-out. Looking something up may never change a running game or puzzle (`usePlanBoard` only acts in Learn without an open course).
- Click through on desktop and phone size, independent review, then lint, types, format, build, push.
