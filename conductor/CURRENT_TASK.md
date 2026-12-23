# Current task: daily training, active lessons, less clutter, faster start

Status: **done and deployed** (2026-12-22 to 2026-12-23). Everything is on `main` and live at https://hamproductions.github.io/shogigym/. The work checkout is removed; start from a new worktree of `origin/main`, because `~/code/joseki-practice` holds the owner's uncommitted changes and an old `main`.

## Requirements

1. Lessons, UI/UX and performance must be good enough for daily use and learning.
2. No homepage. The app opens on the board with the first exercise of the day.
3. Less clutter on desktop and phone. No feature may be removed.
4. Lessons must teach ideas, not engine moves: a flowchart a beginner can follow, what is coming, what to do and why.
5. The AI model must be current.
6. The board is the largest thing on every screen; stands, bars and panels give way to it. Sidebar and navigation are ergonomic and make sense.
7. The game coach and game reviews from the thread "Shogi Kifu Coaching and Game Reviews" are part of the app.
8. Commit, push to `main` and deploy: approved by the owner on 2026-12-23.

## Decisions

| Decision | Problem it solves |
| --- | --- |
| `/` starts today's next exercise on the board; an unfinished AI game takes priority | The app opened on an empty AI game with no reason to come back |
| Daily set: 5 tsume, due reviews (up to 10), 1 lesson of the learner's main opening, 1 basics chapter, 3 tesuji. Absolute beginners get 2 chapters and no puzzles until they have read a checkmate chapter | Endless random queues had no goal |
| Mate length rises after 8 of the last 10 are solved | Length was fixed by hand |
| Missed tsume, tesuji and lesson positions use the same review schedule | They were stored or counted but never came back |
| `ask` on a lesson step hides the arrow and asks a question | 639 of 654 chapters showed the answer and only needed Next |
| Training progress sits in the mode bar, no second bar | Two stacked bars above the board |
| Rail keeps modes, Trends, Report, sound and Settings; other tools are under More | 14 buttons beside the board |
| One flowchart per strategy (`data/plans`, 20 files, 144 branches): build the shape, pick what you see, get what is coming, the answer and the reason, with arrows on the main board | Lines were lists of moves without a way to choose between them |
| The same branch opens beside the board in AI games when the opponent's formation is recognised (`ComingUp`) | Nothing told the learner what to expect |
| Every joseki course ends with 2 to 4 `ideas` (279 in 86 courses) | A finished line left nothing to reuse |
| Tesuji drills say what to look for; 16 drills with losing answers are removed (918 left) | Drills only named the trick, in Japanese |
| Default model つようら王11 micro (October 2026) instead of YaneuraOu K-P (2022), K-P stays as fallback; saved settings that hold the old default move once (`engineRevision`) | At 60 ms a move on one thread micro won 40-12-1 against K-P, mini 42-18-1; micro is 4.9 MB |
| Five places instead of twelve buttons (`src/app/nav.ts`): Today, Play (AI, watch), Learn, Practice (tsume, tesuji, review), My games (paste, review, analysis, trends). Tools are under More. URLs are unchanged | Modes and tools were one flat list; on phones they were hidden in a menu at the top |
| On phones the places are a bar at the bottom; while a lesson, puzzle or game sheet is open, its controls take that place | One row in reach of the thumb instead of three bars |
| Title and controls sit in the panel on wide screens, in a slim column when the panel is hidden | The bar above the board cost 94 px of its height |
| `standsFor` picks the stand layout that gives the largest board; strips narrow from 1.15 to 0.92 squares, empty stands disappear on phones, wood margins are thinner | One square: 1280x800 56 to 67 px, phone in a lesson 20 to 40 px |
| Every move in AI games gets its idea, for both sides, with the next threat; pasted games get a short review with up to three questions (`src/utils/coach`, `GameReview`, `MoveCard`) | The coach listed engine moves |
| Panel tabs and playback controls appear only when they do something | Dead controls in drills and lessons |
| The page itself draws the default board from ready-made pictures (`public/look`, 0.6 MB, about 140 KB on a first visit) and `BoardFlat` keeps it playable until the 3D board is ready | The board waited for the app, the 3D library and pieces drawn on the device |
| A first visit waits for its one reload before the app starts | The app, the AI model and the 3D board started twice |
| Order after the board: AI, characters, files for offline use. A browser visit keeps the app and what gets used (about 17 MB sent), an installed app keeps everything (140 MB) | 3,597 files were downloaded behind every first visit |
| Dialogs no longer blur the board | The first thing a new visitor saw was a blurred board, and the blur was recalculated for every 3D frame |

The day changes at 04:00 local time. Data: `joseki-practice:daily:v1` (log and goals), `joseki-practice:srs:v2` (keys `pos#`, `mistake#`, `tsume#`, `tesuji#`).

## State

- Questions: 1,725 in 162 lesson units (`ask`, `asks`, variations included) and 652 in all 86 joseki courses (`asks`, `asksEn`). Every joseki note has a reason and an English version; mistake notes have `punishNoteEn`.
- Performance work is merged; the separate worktree is removed. First visit at 20 Mbit/s, middle of three runs, old and new build side by side: board visible on a PC after 0.8 s (2.7 s before) and playable after 1.2 s (2.7 s); at phone size visible after 0.6 s (3.1 s) and playable after 1.0 s (3.1 s). The live 3D board takes over at about 3.1 s.
- First-load checks on the production build: picture and finished app agree within 0.5 px at five sizes, nine look settings, a move made before the 3D board exists, the hands in the top view, three pages with the server switched off, missing piece pictures. Independent review: 4 findings, all fixed.
- Lesson moves: every move the stronger model rejected is settled (53, then 12, then the last 8). The moves changed by that last repair were judged again at 4 s: 0 over the limit. `bougin-middlegame` chapter 2 now attacks the edge after Gote starts to castle, because the old position had a better move than the one it asked for. A few moves remain slightly over the limit (tesuji-bishop 5, tutorial-yoko-85hi 1 to 3, the lance drop in bougin-middlegame 4, whose text says Gote stands better).
- Independent review round 2: 8 confirmed findings, all fixed.
- Final production build checked in the browser: daily session 10/10 on desktop and phone width, 20 flowcharts with 144 branches, AI game with coach, pasted 130-move game with review, return from flowcharts to a running game. Lint, format and types are clean.
- Shipped 2026-12-23 on `main` and deployed to https://hamproductions.github.io/shogigym/. Checked on the live site: daily session 10/10, an AI game, 20 flowcharts with all 144 branches and a pasted 130-move game at phone size, a first visit with an empty browser, the reworked `bougin-middlegame` chapter 2 to its end without clipping, and six reloads in a row with the page between 403 and 737 MB (peak 915 MB, 154 MB when idle).
- First load, live site: touch phone emulation plays a move, a move made before the 3D board is ready is kept, home, lessons and tsume open with the network off.

## Open

| Item | Who | Note |
| --- | --- | --- |
| Open the site once on a real phone, Safari included | Owner | Only emulated phones in Chromium were used |
| `~/code/shogigym-coach`, 1.4 GB | Owner | Uncommitted changes of the coaching work. Every file also exists on `main`; 174 differ because `main` moved on |
| `~/code/joseki-practice` | Owner | Uncommitted changes and two local commits (23bf05e, 89ce61b) that were never pushed. Their content is on `main` in another form, except old handoff documents (checked 2026-12-22) |
| Idle animation of the characters: 60 to 30 fps saves part of the 23% of a core it uses, but changes the look | Owner | Not changed |
| Other piece and board styles still wait for the 3D board on the first load | Next task, if wanted | Their pictures would have to be stored after the first visit, as the flat board already does |
| Moves slightly weaker than the engine's choice: tesuji-bishop 5, tutorial-yoko-85hi 1 to 3, bougin-middlegame 4 | Next lesson task | Small losses, texts are correct |

First next action: `git -C ~/code/joseki-practice fetch origin && git -C ~/code/joseki-practice worktree add ~/code/shogigym-<topic> -b <type>/<topic> origin/main`, then `bun install` there, and link `.cache/reference` and `.cache/curriculum-source` from `~/code/joseki-practice/.cache` before running the lesson originality check. Rules are in `CLAUDE.md` (Product direction, 3D rendering), lessons in `docs/lessons.md`, first load in `docs/performance/first-load.md`.
