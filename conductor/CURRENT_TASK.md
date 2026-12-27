# Shogi Gym · Round 15

28 December 2026 JST. Local commits only on feat/opening-links-and-practice, from the deployed 607947bd. No push, PR, release, user devices or other worktrees. No active Goal. The Round 14 deployment and QA record is preserved at .cache/swarm/round15/round14-release.md. The startup experiment e9f6f339 stays on feat/swarm-curriculum-ui-perf.

## Order and current state

1. Opening links. New profiles saw welcome instead of the linked strategy in three release checks. Route arrival now selects the Lessons tab and the requested strategy. It skips welcome without picking a level. Clears the welcome on client navigation and cancels a pending daily start. Preserves a saved level, normal first visit and a game in progress. Done. Phone captures shared.
2. Startup. Excluded e9f6f339. Recomputed medians from 24 visits. Phone controls were 36 ms later on Home and 154 ms later on Play. Desktop controls were 345 ms later on Home and 31 ms earlier on Play. See .cache/swarm/round14/first-visit/evidence/release/summary.json for measurements.
3. Reread .cache/swarm/round14/diary/week.md and the actual day 2, 3 and 7 sessions. Target two improvements. Keep corrections inside the first unit at the level of the lesson, especially the missed knight. Make an earlier space for an actual position from the player’s own game without increasing the number of daily tasks. Each gets bilingual checks and independent review.

## Verification

- One CPU runtime started at 04:09 JST with 249.46 shared units. Stop after copying and checking results. No local dependency installation. Keep headless, muted, one isolated browser and no production writes.
- QA under .cache/swarm/round15/tools, evidence under .cache/swarm/round15/checks. links-build passed validation (12,253 moves and 119 matchups), lint, formatting and production. Initial fix passed 216/216 direct visits over 54 strategies in both languages on phone and desktop, with titles in the accessibility tree, Start visible, no welcome or saved choice. See links-proof and links-all-{one,next,paired}.
- Independent review found a pending welcome could cover the strategy on browser Forward. Reproduced 2/3 failures in links-history-before. After correction, links-history-build passed lint, formatting and production. All 3 history cases started Yagura and all 8 links-final-actions workflows passed including keyboard, touch at 4× CPU slowdown, hidden panel, notebook, game, home, 404 and narrow screens. Evidence in links-history-final and links-final-actions.

## Skills and authority

- AGENTS.md, CLAUDE.md, player decisions and development, coordination, design and browser routes read through EOF. Project workflow and the current request take priority.
- agent-usage 1–47 and router 1–451, colab-gpu 1–54 and ledger 1–159 through EOF. Codex only. Checked usage and queue before allocation.
- diagnosing-bugs 1–138, agent-browser 1–53 and guide 1–3169, real-testing-evidence 1–58 through EOF. Reproduce at the generated site with its actual service worker, then test the first usable action.
- antislop 1–712, UI 1–374, copywriting 1–671 and layoutmobile 1–170 through EOF. Global during mode. Keep the current board and existing controls.
- code-review 1–89 through EOF. One reviewer at a time. Opening review resolved by replay.
- shogi-lessons 1–60, sources-and-authoring 1–56, engine-and-verification 1–98, docs/lessons 1–107, playable-lessons 1–81, docs/words, docs/opponents, docs/rooms and both swarm briefs through EOF. Read rules-game 1–523 and both declared text sources in full. Inspected the eight instructional images for article 656. No external teaching diagrams or wording reused.
