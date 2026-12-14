# Task 24 — MCQ exam engine

**Branch:** `feature/24-mcq-exam-engine`
**Requirements:** FR-EXAM-01, 03
**Before starting:** `23-chapter-09-operating-system` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/it-bank/[chapterSlug]/mcq-exam`: choose question count, timed or untimed, negative marking off or -0.25.
2. Send questions to the browser without `correctIndex` or `explanation`. Question navigator, skip, confirm before submit, auto-submit when time ends, warning before leaving.
3. Server Action loads the bank, scores (+1 correct, -0.25 wrong when enabled, 0 skipped; score may be negative), inserts `mcq_attempts` with `answers_snapshot` and `wrong_question_ids`, calls `record_activity()`. Protect against double submission.
4. Result and review: score, accuracy = correct / answered, time taken, every answer with explanation.
5. Unlimited retakes with shuffled questions and options (store what was shown so review is correct). Attempt history per chapter.
6. Keep in-progress answers in `sessionStorage` (answers only, never auth data) so a refresh does not lose them.
7. Enable exam links; add attempts to recent activity. Chapters without a bank show "Coming soon".

## Commit plan (minimum)
1. `feat(mcq): add scoring logic with tests`
2. `feat(mcq): add exam setup and question runner`
3. `feat(mcq): add timer and auto-submit`
4. `feat(mcq): save attempts securely`
5. `feat(mcq): add result review and history`

## Done when
- [ ] Scoring tests cover negative scores, all skipped and zero answered
- [ ] Correct answers are absent from network data before submit
- [ ] Two retakes create attempts 1 and 2
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `25-written-exam`
