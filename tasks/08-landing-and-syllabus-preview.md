# Task 08 — Landing page and public syllabus preview

**Branch:** `feature/08-landing-and-syllabus-preview`
**Requirements:** SRS 2.1
**Before starting:** `07-syllabus-registry` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/`: what the platform is, the four-step mastery loop, the two tracks, sign-up and login buttons. No invented user numbers, testimonials or success claims.
2. `/syllabus`: read-only list of the 30 chapters with expandable sub-topics from the registry. No lesson content for guests.
3. Metadata and Open Graph tags. Both pages static.

## Commit plan (minimum)
1. `feat(landing): add hero and mastery loop`
2. `feat(landing): add track overview and calls to action`
3. `feat(syllabus): add public syllabus preview`

## Done when
- [ ] Both pages are prerendered and work signed out
- [ ] Proxy still protects lesson routes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `09-dashboard`
