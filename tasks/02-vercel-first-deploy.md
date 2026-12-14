# Task 02 — First Vercel deployment

**Branch:** `feature/02-vercel-first-deploy`
**Requirements:** SRS 6
**Before starting:** `01-project-setup` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Deploy the empty application now so that every later merge to `main` is checked in production.

1. Guide me to import the GitHub repository in Vercel (framework preset Next.js, production branch `main`). This uses Vercel's Git integration, not GitHub Actions.
2. Add only the configuration that is really needed. Add a minimal home page with the product name, a `not-found` page and an error boundary.
3. Set `NEXT_PUBLIC_SITE_URL` handling with one helper that works locally, on previews and in production.
4. Record the production URL in README and `docs/PROGRESS.md`.

## Commit plan (minimum)
1. `feat(app): add minimal home, not-found and error pages`
2. `feat(config): add site URL helper with tests`
3. `docs: document Vercel deployment`

## Done when
- [ ] The production URL loads
- [ ] A push to `main` triggers a new deployment
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Import the repository in the Vercel dashboard and send me the production URL.

**Next task:** `03-ui-foundation`
