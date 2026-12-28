# Shogi Gym · Round 17

28 December 2026 JST. Local commits only on feat/opening-links-and-practice, starting at d459cf1e. No push, PR, publish, device work or other worktrees. The startup experiment e9f6f339 stays out. No active Goal. The previous release is live, confirmed against GitHub Pages in .cache/swarm/round16/live-d459cf1e/verification.json. Previous task details in .cache/swarm/round17/round16-receipt.md.

## Scope and order

1. Checked locally. Baseline d459cf1e failed 5/5 English download errors and passed 2/2 Japanese. React reset document attributes when recovery mounted. Two independent reviews led to checking lost themes, missing translations and intermittent rescue instead of recovery. A rejected preload raced lazy rendering, leading to 58 document requests in one failing case. The original rejection now reaches React directly, recovery restores the chosen language and theme, and the app tags fallback text with the resolved language. The English recovery page works even when translations are unavailable. An app that itself starts without translations still uses the existing Japanese fallback. No change to stored data.
   - checks/error-final on the production build, 35/35 cases, 16/16 reloads via touch or keyboard, 23/23 recovery accessibility trees. All 23 failed app downloads reached recovery without retry loops. Only the two unavailable entry-script tests used the bootstrap retry. Five invalid JSON repeats passed. Prior runs in checks/error-{repro,fix,more,details,theme,verify}. Build, tsc, formatting, 12,253 moves, 119 matchups and source hashes passed, 533 lint warnings and no errors. Independent recheck raised an unconfirmed language switch risk. checks/error-navigate exercised both successful and failed switches through Learn, Play and Practice. 6/6 kept the correct document language for the displayed interface.
2. Study underway for five Murata counterattacks continuing murata-after 1–5. The player must first tap a threatened piece before getting help, play two decisions and be able to play on. Checks/murata contains 6,000 first/novice/learner replies (200 per ending at each strength, seed 281717) plus 4,560 after 19 possible replies (80 per strength, seed 281718). Compare legal and practical defenses, wrong tries and viable alternatives.
3. The next uncovered family is a capture immediately losing a more valuable piece to the recapture. Prior checks/rank/independent.json has 113 such swings above 20 points in 95 of 461 losses, ahead of allowing mate (28) or missing mate (6). gameCapture already covers ignored attacks but excludes initial captures. Verify against the raw game and the legal move set before teaching it, preserving the existing review schedule, answer hiding, saved-history requirement and prior drills.
4. If the budget permits, give the player a single turning point on the result screen and one action to return to it. Keep the screen as compact as it is today.

## Operations

- Codex ceiling 40% of the week, checked at 6% on entry. One Colab CPU runtime, one isolated muted headless browser, one helper at a time. Use the local heavy queue for local resource-intensive work. Two independent reviews. Report each completed part with a picture. No release before separate approval.
- Round evidence under .cache/swarm/round17. Ops and tools under ops/ and tools/. Colab provisioning for shogigym-round17 started at 246.99 CU, 0 of 3 occupied. Runtime active, 8% weekly used. Engine studies on 78 candidate positions completed, second pass running on 65.

## Skill coverage

- Read project instructions, user decisions, opponents, rooms, prior lesson briefs, development, browser and coordination routes through EOF. Real browser checks using the existing project harness.
- Read 1–EOF for agent-usage (47 lines and 451-line router), colab-gpu (54 and 159-line ledger), diagnosing-bugs (138), agent-browser (53 and 275-line core), real-testing-evidence (58). Queue and quota checked. No physical device work.
- antislop 712, copywriting 671, UI 374 and mobile 170 through EOF. Global during mode. Use the existing design, language and interaction patterns.
- shogi-lessons 60 through EOF. Read both references, playable lessons, lesson rules (107) and words (182) through EOF. Rechecked all 613 lines of the original Murata article, the three diagrams and JSA 02/03/05 with 15 diagrams. Use for factual reference only. Verified 251 source texts and 221 original-position files for overlap checks.
