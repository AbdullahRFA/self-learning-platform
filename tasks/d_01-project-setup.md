# Task 01 — GitHub repository and Next.js project

**Branch:** `feature/01-project-setup`
**Requirements:** SRS 2.2, 5
**Before starting:** None.

Read the master prompt I gave you first (it becomes `AGENTS.md`). Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
This is the first task. The repository does not exist yet. I will give you `AGENTS.md` (the master prompt), `SRS.md` and `SYLLABUS.md`.

1. Check `git`, `node` (current LTS), `npm` and `gh auth status`. If anything is missing, stop and tell me how to fix it.
2. Ask me for the repository name (default `bank-exam-prep`) and whether it is public or private (default private).
3. Create the Next.js app with `create-next-app` (TypeScript, App Router, Tailwind, ESLint, `src/`, `@/*` alias, npm). The folder already holds my files, so scaffold into a temporary subfolder and move the result to the root. If the scaffold generates its own `AGENTS.md` or `CLAUDE.md`, keep mine and append any Next.js notes to the end of it.
4. Add `AGENTS.md`, a `CLAUDE.md` that only says to read `AGENTS.md`, and `docs/SRS.md`, `docs/SYLLABUS.md`, `docs/PROGRESS.md` (checklist of all task files in order), `docs/DECISIONS.md`.
5. Make the initial commit on `main`, create the GitHub repository with `gh repo create`, push `main`.
6. Then create the task branch and add: strict TypeScript, Prettier, Vitest, the folder structure from AGENTS.md, `.env.example`, a safe `.gitignore` (ignores `.env*` but keeps `!.env.example`), `.nvmrc`, and npm scripts `dev`, `build`, `start`, `lint`, `typecheck`, `test` (passes with no tests), `check:content` (stub that succeeds), `verify` (runs lint, typecheck, test, check:content, build in that order).
7. Write a README with setup steps.

## Commit plan (minimum)
1. `chore: initial Next.js scaffold and project docs (on main)`
2. `chore: configure strict TypeScript, ESLint and Prettier`
3. `test: add Vitest and verify script`
4. `chore: add folder structure and env example`
5. `docs: write setup README`

## Done when
- [ ] GitHub repository exists and `main` is pushed
- [ ] `npm run verify` passes from a fresh clone
- [ ] No secrets and no Docker or workflow files
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Run `gh auth login` if the GitHub CLI is not signed in.

**Next task:** `02-vercel-first-deploy`
