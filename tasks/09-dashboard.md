# Task 09 — Dashboard and track cards

**Branch:** `feature/09-dashboard`
**Requirements:** FR-DASH-01, 02, 03
**Before starting:** `08-landing-and-syllabus-preview` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/dashboard` with a parent card titled exactly **Bank Exam Preparation** containing two cards: **General Bank Preparation** and **IT Bank Preparation**.
2. `/general-bank`: five "Coming soon" subject cards (Bangla, English, Math, General Knowledge, Analytical Ability).
3. Summary widgets: completion `X / 30 Chapters`, study streak, recent activity, Resume button. Read real data through the DAL and show proper empty states; progress writing arrives in a later task.
4. A streak older than yesterday (Asia/Dhaka) displays as 0.

## Commit plan (minimum)
1. `feat(dashboard): add preparation and track cards`
2. `feat(general-bank): add coming-soon overview`
3. `feat(dashboard): add summary queries`
4. `feat(dashboard): add summary widgets with empty states`

## Done when
- [ ] A new user sees 0 / 30, streak 0 and helpful empty states
- [ ] No fake data anywhere
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `10-it-bank-navigation`
