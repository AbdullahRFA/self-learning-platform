# Task 26 — Analytics and activity history

**Branch:** `feature/26-analytics-and-history`
**Requirements:** FR-ANALYT-01, 02
**Before starting:** `25-written-exam` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/analytics`: chronological, paginated activity log (practice, completions, MCQ, written).
2. Recharts: score percentage over time per chapter (retake curve), accuracy, average time per MCQ.
3. Chapter mastery heatmap from the latest 3 `exam` mode attempts, by accuracy: Strong >= 75%, Average 50–74%, Weak < 50%, Not attempted. Use labels as well as colour.
4. Exclude `mistake_review` from charts and mastery.
5. Load chart code only on this page; give each chart a text or table equivalent.

## Commit plan (minimum)
1. `feat(analytics): add aggregation logic with tests`
2. `feat(analytics): add activity history`
3. `feat(analytics): add score and accuracy charts`
4. `feat(analytics): add mastery heatmap`

## Done when
- [ ] Numbers match hand-calculated test fixtures
- [ ] Empty account shows useful empty states
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `27-profile-settings`
