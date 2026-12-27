# Shogi Gym · Round 15

28 December 2026 JST. Local commits only on feat/opening-links-and-practice, from the deployed 607947bd. No push, PR, release, user devices or other worktrees. No active Goal. The Round 14 deployment and QA record is preserved at .cache/swarm/round15/round14-release.md. The startup experiment e9f6f339 stays on feat/swarm-curriculum-ui-perf.

## Order and current state

1. Opening links, commit 3165d504. New profiles saw welcome instead of the linked strategy in three release checks. Route arrival now selects the Lessons tab and the requested strategy. It skips welcome without picking a level. Clears the welcome on client navigation and cancels a pending daily start. Preserves a saved level, normal first visit and a game in progress. Done. Phone captures shared.
2. Startup. Excluded e9f6f339. Recomputed medians from 24 visits. Phone controls were 36 ms later on Home and 154 ms later on Play. Desktop controls were 345 ms later on Home and 31 ms earlier on Play. See .cache/swarm/round14/first-visit/evidence/release/summary.json for measurements.
3. Reread .cache/swarm/round14/diary/week.md and the actual day 2, 3 and 7 sessions. First-game correction complete. Next, make space for a verified recapture from a saved game early in daily review, within the existing goal. Prefer a loss. Tie the end-of-day preview to the personal card when it will be due. Check both languages and get a second independent review.

## Verification

- One CPU runtime started at 04:09 JST with 249.46 shared units. Stop after copying and checking results. No local dependency installation. Keep headless, muted, one isolated browser and no production writes.
- QA under .cache/swarm/round15/tools, evidence under .cache/swarm/round15/checks. links-build passed validation (12,253 moves and 119 matchups), lint, formatting and production. Initial fix passed 216/216 direct visits over 54 strategies in both languages on phone and desktop, with titles in the accessibility tree, Start visible, no welcome or saved choice. See links-proof and links-all-{one,next,paired}.
- Independent review found a pending welcome could cover the strategy on browser Forward. Reproduced 2/3 failures in links-history-before. After correction, links-history-build passed lint, formatting and production. All 3 history cases started Yagura and all 8 links-final-actions workflows passed including keyboard, touch at 4× CPU slowdown, hidden panel, notebook, game, home, 404 and narrow screens. Evidence in links-history-final and links-final-actions.

### First game
- Missed-knight correction and six other choices. Keep each cue off the board until an attempt. Keep authored corrections, accept mates, and score a cued retry as assisted. On the study question put the clue in the single status line and omit the unhelpful color reminder.
- rules-engine/engine.jsonl covers 29 searches with legal replay including variations and candidate mistakes, at 1000 ms per position and three lines. YaneuraOu tsuyoura-mini, one thread, 64 MiB hash, book off, scores for side to move. After P*1e 1d2f from chapter 3, 4k4/9/9/9/8P/7n1/7P1/9/4K4 b - 1, 2g2f scored +156 cp. The knight landed in front of the second pawn. The unopposed capture wins the knight. The engine prefers promoting to a different capture in chapter 2, so cues teach the exercise without judging the alternatives.
- first-coverage/all.json matches generated material with all four authored chapters. Checked 25 nodes, 294 legal attempts at 7 decisions, 6 scripted alternatives, 281 other attempts, both language dictionaries, and the unique mating drop with displayed hands. first-build checked rules-game with engine and branches, originality (70,637 strings, no flags), vocabulary and 21,442 curriculum moves.
- First study replay uncovered a repeated question. After streamlining, first-single-build, first-knight and first-phone passed 66/66 cases across 11 cues, both languages, study, quiz and due review. Checked unassisted results, retries, due dates, accessibility tree and page errors. The final desktop correction passed build, lint, formatting, and replay. first-live plus first-spoken show one live status per cue in 6/6 cases. The first English test expected the screen’s parenthesized piece glyph in spoken text. Checked the actual English wording separately. first-confirm passed all 12 authored corrections and 14 clean first tries. Independent review found no defects.
- Next game review proof in game-search/engine.jsonl includes the diary game's bishop capture at ply 10 and the missed silver recapture. Budget snapshot 248.92 shared units at 04:47 JST.

## Skills and authority

- AGENTS.md, CLAUDE.md, player decisions and development, coordination, design and browser routes read through EOF. Project workflow and the current request take priority.
- agent-usage 1–47 and router 1–451, colab-gpu 1–54 and ledger 1–159 through EOF. Codex only. Checked usage and queue before allocation.
- diagnosing-bugs 1–138, agent-browser 1–53 and guide 1–3169, real-testing-evidence 1–58 through EOF. Reproduce at the generated site with its actual service worker, then test the first usable action.
- antislop 1–712, UI 1–374, copywriting 1–671 and layoutmobile 1–170 through EOF. Global during mode. Keep the current board and existing controls.
- code-review 1–89 through EOF. One reviewer at a time. Opening review resolved by replay, first-game review passed.
- shogi-lessons 1–60, sources-and-authoring 1–56, engine-and-verification 1–98, docs/lessons 1–107, playable-lessons 1–81, docs/words, docs/opponents, docs/rooms and both swarm briefs through EOF. Read rules-game 1–523 and both declared text sources in full. Inspected the eight instructional images for article 656. Text SHA-256 in declared order, by source name, Wikipedia 5ecc3ef12f29e39db6a0d02c8cf6e5ff621c164e887de3d37fa8ce062a9355de and article 656 e132115be93f81a6a60fd7efe0c0bf4ec02f324b0600eaa146824c32f2b52fff. No external teaching diagrams or wording reused.
