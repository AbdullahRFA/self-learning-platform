# Task 56 — General Bank structure

**Branch:** `feature/56-general-bank-structure`
**Requirements:** FR-DASH-02, SRS 7 Phase 4
**Before starting:** `55-chapter-30-numerical-analysis` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `content/general-bank/subjects.ts` with Bangla, English, Math, General Knowledge, Analytical Ability.
2. `/general-bank/[subjectSlug]` "Coming soon" pages, structured so a syllabus and lessons can be added later.
3. Write `docs/GENERAL_BANK_PLAN.md` listing what I must supply before content can be built. Write no lessons or questions.

## Commit plan (minimum)
1. `feat(general-bank): add subject registry`
2. `feat(general-bank): add subject pages`
3. `docs: add general bank content plan`

## Done when
- [ ] All five subject pages work; unknown slugs return 404
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `57-seo-performance-security`
