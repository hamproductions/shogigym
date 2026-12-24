# Lessons and courses you play

What a lesson unit, a joseki course and a cheat sheet need beyond the formats in [lessons.md](lessons.md). On 2026-12-24 all 162 units and 107 courses were brought to this level; compare new ones with `data/lessons/units/bougin-basics.json` and `scripts/courses/original-ibisha-shiken-45hayashikake.mjs`.

## A lesson unit

1. At least four of five steps ask for something: a move (`ask`, `asks`), `tap` or `collect`. Never two steps in a row that are only read.
2. One idea per chapter. The first chapter leads to a small win or a finished shape within about ten moves of the learner.
3. The opponent answers back: one chapter where they defend well, one where they make a natural mistake.
4. One or two tempting wrong moves per chapter (`kind: "deviation"`) that show on the board what goes wrong. Their text says what "you" did and never starts with "Try". The app shows it when the learner plays that move.
5. Every chapter ends with one line: `覚えよう：…` / `Remember: …`. The result card and the notebook read it from the last text or the `done` of the last task.
6. The chapter ends at something the learner can see: a piece won, a promotion, a finished castle, a mate.

Flow charts and cheat sheets point at chapters and move numbers. Before renumbering, search `data/plans`, `data/sheets` and `src` for `lesson-<unit>-`.

Units whose id matches `UNITS` in `src/app/modes/lesson/finish/beginner.ts` get the plain board, no Study/Quiz switch, and the asked move directly after "Show me the move".

## A joseki course

- At least two replies of the opponent besides the main one, at different moments, each with three or more further moves. The quiz picks among them at random.
- At least one shown mistake of the learner with `punishNote` and `punishNoteEn`.
- A note in both languages on every learner move, a question at every decision, two to four `ideas`.
- Existing main lines keep their moves and move numbers, because `data/plans` (`at.ply`) and `src/utils/derivedCourses.ts` point into them. An exception needs a search that nothing points past the changed move.

`node scripts/lessons/check-course-quality.mjs <stem>...` checks this. `--since <commit>` also compares the main line with an older version.

## A cheat sheet

`data/sheets/<id>.json`, types in `src/features/sheets/types.ts`, built by `scripts/lessons/build-sheets.ts` (part of `bun run lessons`), which also checks the limits. Pictures come before text: 3 to 9 cards per block, at most 4 blocks, one line to remember. `answer` on a board makes it a recall question, so it must be legal and clearly the best move. `crop` is `[left file, top rank, right file, bottom rank]`; keep every piece that the text or a claim needs inside it.

## Mistakes that passed every automatic check

A second person has to read each unit and course twice: once as the learner in both languages, once as the expert who replays the claims. The readers found these again and again:

- A wrong try that is as good as the right move. It should lose at least 150 more than the asked move; otherwise make it `alt` and say so.
- A reply that punishes nothing, or a second mistake later in the line that is the real reason for the loss.
- A question that a second good move also fits. The app turns down everything that is not `main` or `alt`. Any second checkmate is accepted.
- An asked move far below the best one. Accept the best move as `alt` with an honest note.
- A start position that is already won or lost for a reason the text does not mention.
- A mate that only holds because the opponent's hand is empty. Say so inside the chapter; the intro is not visible there.
- "Protected", "only", "cannot move", "free", "every reply is mate": replay each one.
- Left and right swapped in courses the learner plays as Gote.

Words: マス (never 升, except the name 升田), 龍 (never 竜, except 一間竜), and the piece names of the app.

## Playing them through

- Play every chapter in a browser at 390 x 844 as well. An explanation must not be covered by the button bar before the end of a chapter.
- Test a frozen copy of the project, not a checkout that others edit: hot reload loses the lesson state.
- Restart the test browser every few chapters. One tab that loads the page again and again grew to 4 GB and more.
- Close-ups such as the last button of the last unit ("Back to the contents") and hand pieces on the turned board are where test scripts fail, not the app. Check by hand before reporting a defect.
