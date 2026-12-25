# How the computer opponents choose a move

Order in a game (`src/app/hooks/useOpponent.ts`): a move from the course of their opening, then the next step of their opening plan (`src/features/opponents/openingMove.ts`), then their usual choice (`src/utils/opponentMove.ts`).

- Plans are lists of moves as Gote in `src/features/opponents/plans.ts`. `plannedMove.ts` plays the first open step that is legal and safe, and gives way when there is a mate in one, something to win, or material to lose.
- Only the levels club, strong and max have a planned move checked by the engine. For the four levels below them the rules in `plannedMove.ts` are the only protection, so a plan that is wrong against one setup really loses pieces there.
- `exchangeLoss` in `src/utils/attackers.ts` looks at the first capture only. It misses a piece that stands behind another one, such as the rook behind a pawn pushed to 2d. `wonOn` in `plannedMove.ts` plays the exchange to its end. The usual choice (`naturalMove.ts`, `opponentMove.ts`) still uses the short look.
- A plan that only fits some setups needs a second one: `ONLY_AFTER` depends on the first move of the other side, `AGAINST_SWUNG_ROOK` on where the other rook stands.

## Checking a change

1. Replay all plans against several openings with the old and the new `plannedMove`, and let the engine score every position where they differ. Under bun, `src/utils/i18n.ts` has to be replaced by a stub, because it uses `import.meta.glob`.
2. Play a real game: `node .cache/swarm/audit/walk/play.mjs <opening id> "<your moves>"` (on the live site, or `B=<site>`). A saved game without moves needs `begun: true` in `sparGame`; otherwise the app takes opponent and opening from the settings.

Audit scripts in `.cache/swarm/audit` from before this change call `openingPlan(id)`; it needs a second argument now, for example `{ rook: 'swung' }`.
