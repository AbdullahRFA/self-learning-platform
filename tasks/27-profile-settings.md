# Task 27 — Profile, target exam and avatar

**Branch:** `feature/27-profile-settings`
**Requirements:** SRS 2.2, 4.1
**Before starting:** `26-analytics-and-history` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/profile`: edit full name and target exam; show email read-only.
2. Avatar upload with the same signed-URL pattern into `avatars` (2 MB, images only), shown with signed URLs (loaded by a client component in the navigation, so layouts stay static); delete the old file after replacing.

## Commit plan (minimum)
1. `feat(profile): add profile form and action`
2. `feat(profile): add secure avatar upload`
3. `feat(profile): show avatar in navigation`

## Done when
- [ ] Changes persist; invalid files are rejected
- [ ] Lesson pages are still static
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `28-mistake-notebook`
