# Task 28 — Mistake Notebook

**Branch:** `feature/28-mistake-notebook`
**Requirements:** FR-ANALYT-03
**Before starting:** `27-profile-settings` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. A question is an open mistake if the learner's most recent answer to it (any mode) was wrong. A later correct answer removes it; a skipped answer changes nothing. Derive this from attempts; no new table.
2. `/analytics/mistakes`: grouped by chapter with counts, ignoring IDs that no longer exist in the banks.
3. **Practice My Mistakes**: reuse the MCQ runner without negative marking; save one `mistake_review` attempt per chapter involved.

## Commit plan (minimum)
1. `feat(mistakes): derive open mistakes with tests`
2. `feat(mistakes): add notebook page`
3. `feat(mistakes): add targeted practice session`

## Done when
- [ ] Answering a mistake correctly removes it
- [ ] Review attempts do not change the charts
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `29-chapter-01-computer-fundamentals-part-1`
