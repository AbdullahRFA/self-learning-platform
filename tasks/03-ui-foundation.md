# Task 03 — Design system and app shell

**Branch:** `feature/03-ui-foundation`
**Requirements:** SRS 6 (NFR 2)
**Before starting:** `02-vercel-first-deploy` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. Theme tokens for light and dark, readable typography for long study sessions, one accent colour, system-friendly fonts loaded with `next/font`.
2. `components/ui`: Button, Card, Input, Label, Badge, Tabs, Dialog, ProgressBar, Skeleton, Toast, EmptyState, `ScrollX` wrapper for wide tables and code.
3. `components/layout`: public header/footer and signed-in shell (desktop sidebar, mobile menu), skip-to-content link, theme toggle with no flash on load.
4. The shell must stay static: no `cookies()` or user queries in layouts.

## Commit plan (minimum)
1. `style(ui): add theme tokens and typography`
2. `feat(ui): add base form and card components`
3. `feat(ui): add progress, feedback and overlay components`
4. `feat(layout): add responsive headers and navigation`
5. `feat(theme): add dark and light toggle`

## Done when
- [ ] A temporary local preview shows every component correctly in both themes; remove it before merging
- [ ] No horizontal page scroll at 360 px
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `04-database-and-rls`
