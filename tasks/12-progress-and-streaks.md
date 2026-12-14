# Task 12 — Chapter completion, resume and streaks

**Branch:** `feature/12-progress-and-streaks`
**Requirements:** FR-CONT-03, FR-DASH-03
**Before starting:** `11-lesson-engine` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. Mark / unmark chapter completed on the chapter overview and at the end of its last sub-topic; optimistic update with rollback on error.
2. Show status on `/it-bank` and the dashboard count.
3. On opening a sub-topic, upsert `last_visited_subtopic` and `last_visited_at`. Resume opens the most recently visited one.
4. Call `record_activity()` after a finished practice set or a completion (exam tasks will call it too). Viewing a page alone does not count.
5. Recent activity feed from practice logs and completions, written so exam attempts can be added later.
6. Keep lesson pages static (client components plus Server Actions).

## Commit plan (minimum)
1. `feat(progress): add completion actions`
2. `feat(progress): add completion toggle and status`
3. `feat(progress): track last visited lesson and resume`
4. `feat(streak): record study activity`
5. `feat(dashboard): connect live progress widgets`
6. `test(progress): cover streak and date rules`

## Done when
- [ ] Toggle persists after reload and updates the bar immediately
- [ ] Resume goes to the last lesson
- [ ] Streak tests cover same day, next day, gap and midnight in Dhaka
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `13-global-search`
