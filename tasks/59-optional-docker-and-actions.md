# Task 59 — OPTIONAL: Docker and GitHub Actions

**Branch:** `feature/59-optional-docker-and-actions`
**Requirements:** Not in SRS
**Before starting:** `58-production-launch` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
**Run this only if I explicitly ask after v1.0.0.** This task lifts the Docker and GitHub Actions ban in AGENTS.md section 3 (record that in `docs/DECISIONS.md`). Ask me which of the two I want.

- GitHub Actions: on pull request and push to `main`, run `npm ci` and `npm run verify` with non-secret placeholder variables. Vercel keeps doing the deployment.
- Docker: multi-stage Dockerfile using Next.js `output: 'standalone'`, `.dockerignore`, non-root user. Vercel deployment must keep working.

## Commit plan (minimum)
1. `ci: add verify workflow`
2. `build(docker): add Dockerfile and dockerignore`
3. `docs: document CI and Docker usage`

## Done when
- [ ] Whatever I chose works and the Vercel deployment is unaffected
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.
