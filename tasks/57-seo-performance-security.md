# Task 57 — Quality audit: performance, accessibility, SEO, security

**Branch:** `feature/57-seo-performance-security`
**Requirements:** SRS 6
**Before starting:** `56-general-bank-structure` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. Content audit: run `check:content` and confirm every one of the 169 sub-topics has a real lesson.
2. Performance: Lighthouse mobile on the home page and at least 5 heavy lesson pages in production; target Performance 90+ and largest contentful paint under 1.5 s on 4G. Report real numbers, including any that miss.
3. Accessibility pass on keyboard, contrast, labels, visualizers.
4. Metadata, `sitemap.ts` (public pages only), `robots.ts`.
5. Security review: run the RLS script again; check every Server Action and Route Handler for auth and validation; add security headers and test a Content Security Policy without breaking KaTeX or uploads; rate-limit considerations for auth; `npm audit`.
6. Write findings to `docs/AUDIT.md`.

## Commit plan (minimum)
1. `perf: optimise bundles and lazy loading`
2. `fix(a11y): resolve accessibility findings`
3. `feat(seo): add metadata, sitemap and robots`
4. `fix(security): add headers and close review findings`
5. `docs: add audit report`

## Done when
- [ ] `docs/AUDIT.md` has measured results, not assumptions
- [ ] No high-severity open issue without my approval
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Run Lighthouse and send me the results if you cannot run it yourself.

**Next task:** `58-production-launch`
