# Task 58 — Production launch

**Branch:** `feature/58-production-launch`
**Requirements:** SRS 6, 7
**Before starting:** `57-seo-performance-security` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. Produce `docs/LAUNCH.md` checklist: Vercel environment variables, Supabase Site URL and redirect URLs, Google OAuth production settings and consent screen, SMTP sender, database backups, plan limits (Supabase free projects can pause when idle; Vercel Hobby is for non-commercial use).
2. Add a privacy page and terms page as clearly marked drafts for me to review, explaining stored data and uploads; link them in the footer.
3. Smoke test in production with a fresh account: register, verify, Google login, lesson, practice, completion, MCQ, written upload, analytics, mistakes, profile, reset password.
4. Fix what fails, finish README and `docs/PROGRESS.md`, then tag `v1.0.0` on `main` and push the tag.

## Commit plan (minimum)
1. `feat(legal): add privacy and terms drafts`
2. `docs: add launch checklist and runbook`
3. `fix: resolve smoke test findings (one commit per fix)`
4. `chore: prepare v1.0.0`

## Done when
- [ ] Every smoke test step passes in production
- [ ] Tag `v1.0.0` is on GitHub
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Complete the dashboard items in `docs/LAUNCH.md` and review the legal drafts.
