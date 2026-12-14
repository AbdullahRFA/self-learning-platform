# Task 10 — IT Bank chapter grid and routes

**Branch:** `feature/10-it-bank-navigation`
**Requirements:** FR-CONT-01, 03 (layout)
**Before starting:** `09-dashboard` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/it-bank`: grid of 30 chapters with sub-topic count, high-yield badge and a place for completion status.
2. `/it-bank/[chapterSlug]`: overview, ordered sub-topic list, places for the Mark Complete button and exam links (exam links disabled and labelled until those tasks are done).
3. `/it-bank/[chapterSlug]/[subtopicSlug]`: loads the lesson through `chapter-loaders.ts`; show a "Lesson coming soon" state when it is missing. Breadcrumbs, previous/next.
4. `generateStaticParams` from the registry; unknown slugs return 404.

## Commit plan (minimum)
1. `feat(it-bank): add chapter grid`
2. `feat(it-bank): add chapter overview`
3. `feat(it-bank): add lesson route and loader`
4. `feat(it-bank): add breadcrumbs and pagination`

## Done when
- [ ] All 30 chapter pages and 169 sub-topic routes build statically
- [ ] An invalid slug returns 404
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `11-lesson-engine`
