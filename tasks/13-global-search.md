# Task 13 — Instant search

**Branch:** `feature/13-global-search`
**Requirements:** FR-CONT-04
**Before starting:** `12-progress-and-streaks` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. Client-side search over registry titles and short keywords (add a `keywords` field, for example Dijkstra → shortest path), with no database calls.
2. Open from the header and with Ctrl/Cmd+K; full keyboard navigation; filter by chapter.
3. Load the search code only when opened.

## Commit plan (minimum)
1. `feat(search): add keyword index`
2. `feat(search): add ranking logic with tests`
3. `feat(search): add keyboard search dialog`

## Done when
- [ ] "Normalization" and "Dijkstra" lead straight to the correct sub-topics
- [ ] Search adds no weight to initial page load beyond its trigger
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `14-chapter-03-c-programming-part-1`
