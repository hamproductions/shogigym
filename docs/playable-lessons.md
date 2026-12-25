# Lessons and courses you play

What a lesson unit, a joseki course and a cheat sheet need beyond the formats in [lessons.md](lessons.md). On 2026-12-24 all 162 units and 107 courses were brought to this level; compare new ones with `data/lessons/units/bougin-basics.json` and `scripts/courses/original-ibisha-shiken-45hayashikake.mjs`.

## A lesson unit

1. At least four of five steps ask for something: a move (`ask`, `asks`), `tap` or `collect`. Never two steps in a row that are only read.
2. One idea per chapter. The first chapter leads to a small win or a finished shape within about ten moves of the learner.
3. The opponent answers back: one chapter where they defend well, one where they make a natural mistake.
4. One or two tempting wrong moves per chapter (`kind: "deviation"`) that show on the board what goes wrong. Their text says what "you" did and never starts with "Try". The app shows it when the learner plays that move.
5. Every chapter ends with one line: `覚えよう：…` / `Remember: …`. The result card and the notebook read it from the last text or the `done` of the last task.
6. The chapter ends at something the learner can see: a piece won, a promotion, a finished castle, a mate.
7. A tap task may carry `misses`: what the app says about one wrong square (`"8h": { "ja", "en" }`). Write one wherever a learner has a good reason to tap there, such as counting from the left. Other wrong taps get a general answer.

`rules-game`, `rules-moves` and `rules-setup` come before the learner can read a move, so the app names no moves there (`src/app/modes/lesson/guide/notation.ts`).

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

- `ask` on a card replaces the general question of the recall, `also` on a board lists moves that are as good as `answer`, `look` puts a ring around the pieces that give a position away.
- An end of a flow chart can carry `link` (`sheet`, `lesson`, `course`, `tesuji` or `tsume`). Next to a game only links to sheets are shown.
- `pocket` in `data/plans/<id>.json` makes the sheet `pocket-<id>` in the group of opening plans: the shape and its setup from the plan, and three branches with short words. Build the plans before the sheets. Each step in `build.steps` names one kind of piece first: it stands under the picture of that piece, and a pocket sheet picture without a step stops the build.

The sheet `mine` is not a file: it holds up to six pictures the learner chose (`src/features/my-sheet`), and `loadSheet` returns it like the others. `karuta/pairs.ts` lists sheets that never meet in one question of the picture match; add a new sheet there when its picture also fits the line of another one.

A branch in `data/plans` can carry `learn` (the lesson chapter that explains it, shown first while it is unread) and `rival` (the strategy id the opponent plays in "Play a game against this"; it needs a plan in `src/features/opponents/plans.ts`). `build-plans.ts` adds `run`: the last eight moves of a real line before the learner plays the first of the `yours` (a later one only when no line plays the first), if possible while the sign is on the board. `answer` is read after that move, so it has to fit that moment too. "Which one is coming?" (`src/features/which-one`) asks for the branch and that move. Set `"quiz": false` when the engine puts the move more than 200 behind the best one at that moment.

In `data/plans`, `look` names the squares of the sign (`"camp"` shows the whole enemy camp). `build-plans.ts` replays all arrows and stops when a sign names a piece that its picture does not show.

## "Is it mate?"

`data/is-it-mate.json` names the positions as a start (an id of `tsume-first.json` or a SFEN) and the checking move; `bun scripts/build-is-it-mate.ts` (part of `bun run lessons`) replays them, adds positions from real games and stops when a mate only holds because the hand is empty or when more than two moves save the king. The answer is always computed from the rules in the app.

## A whole game in five stops

`game-bougin`, `game-shiken`, `game-nakabisha` and `game-migishiken` are one game each: chapter 1 starts from the start position, every other chapter has `kind: "position"` and starts with the exact SFEN on which the one before ended. The stops are the finished castle, the first strike, the first piece won, the king in the open and mate. Every deciding mistake of the opponent is named together with what they should have done, and each chapter makes sense when it is opened alone.

## Switch seats

`scripts/build-switch-seats.ts` takes shown mistakes from the finished units, keeps those with one clear punishment and writes `src/data/switch-seats.json`. It needs the engine and is not part of `bun run lessons`. Run it again after changing the shown mistakes of a unit.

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
- The same trick in most chapters of a unit, so the learner repeats it without thinking.
- An answer that is only right in a short search. Below about 80 points at one second the order of two moves means nothing; search doubtful positions for five seconds.
- An `ask` on a step inside a variation is asked like one on the main line. A question of the kind "drop a piece here" needs an instruction the learner can follow without having seen the side line before.

Words: [words.md](words.md) has the one name for each castle, opening, tactic and term, with its reading and the forms not to use. `node scripts/check-words.mjs` finds those forms in all texts. In the rules units the learner is asked with 〜しよう, everywhere else with 〜してください, never both in one chapter.

## Playing them through

- Play every chapter in a browser at 390 x 844 as well. An explanation must not be covered by the button bar before the end of a chapter.
- Test a frozen copy of the project, not a checkout that others edit: hot reload loses the lesson state.
- Restart the test browser every few chapters. One tab that loads the page again and again grew to 4 GB and more.
- A walk along the main line never enters a side line. Open the lesson at the position itself (`joseki-practice:session:v2`, `lesson.courseId` and `lesson.moves`), answer the question there, and drop pieces from the stand by hand: "Show me the move" only draws the arrow.
- A chapter can start with a square to tap before its question; a script has to finish that first.
- Close-ups such as the last button of the last unit ("Back to the contents") and hand pieces on the turned board are where test scripts fail, not the app. Check by hand before reporting a defect.
