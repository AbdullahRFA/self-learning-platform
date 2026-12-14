# Task 25 — Written exam with upload and self-grading

**Branch:** `feature/25-written-exam`
**Requirements:** FR-EXAM-02, 03; NFR 3
**Before starting:** `24-mcq-exam-engine` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/it-bank/[chapterSlug]/written-exam` for 5 and 10 mark questions.
2. Per question: a structured editor (text, code blocks, math with KaTeX preview; never render raw HTML) and/or an upload of a photo or PDF up to 5 MB.
3. Upload flow: server checks the user and file metadata, builds the path `{user_id}/{uuid}/{questionId}.{ext}`, returns a signed upload URL; browser uploads with the sessionless client. On submit the server verifies each path belongs to the user and exists.
4. Submit saves `written_attempts`; only then return model answers and rubric.
5. Self-grading per rubric criterion, limited to valid points; store `selfScore` per question inside `written_answers` and the total in `self_assessed_score`.
6. History and detail pages; uploaded files are shown with short-lived signed URLs. Unlimited retakes. Call `record_activity()`; add to recent activity.

## Commit plan (minimum)
1. `feat(written): add editor with math and code preview`
2. `feat(written): add secure signed uploads`
3. `feat(written): save submissions`
4. `feat(written): reveal model answers and rubric scoring`
5. `feat(written): add attempt history`
6. `test(written): cover path and file validation`

## Done when
- [ ] A 5 MB file uploads in production; a larger or wrong type file is rejected
- [ ] Another user cannot open the file
- [ ] Model answers are absent before submit
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `26-analytics-and-history`
