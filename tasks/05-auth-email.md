# Task 05 — Email sign-up, login, verification and password reset

**Branch:** `feature/05-auth-email`
**Requirements:** FR-AUTH-01, 03, 04
**Before starting:** `04-database-and-rls` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. `/register`, `/login`, `/forgot-password`, `/reset-password` with Server Actions, Zod validation and friendly errors that do not reveal whether an email is registered.
2. `/auth/confirm` route that verifies `token_hash` with `verifyOtp` for sign-up and recovery. Give me the exact email template links to paste into Supabase.
3. `src/proxy.ts`: refresh the session, redirect guests from signed-in routes to `/login`, redirect signed-in users away from login and register.
4. Redirect to `/dashboard` after login (add a temporary minimal dashboard page). Sign-out action.
5. Accept a `next` redirect only if it is a safe internal path.
6. Cookie settings exactly as in AGENTS.md decision 3.

Supabase's built-in email sends only to project team members with a very low hourly limit, so custom SMTP is required before real users can register.

## Commit plan (minimum)
1. `feat(auth): configure session cookies and proxy`
2. `feat(auth): add registration and email confirmation`
3. `feat(auth): add login and logout`
4. `feat(auth): add password recovery flow`
5. `test(auth): cover validation and safe redirects`

## Done when
- [ ] Register, verify, login, logout and reset all work in the deployed site
- [ ] Auth cookies show `HttpOnly` in the browser
- [ ] Guests cannot open `/dashboard`
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Configure custom SMTP (for example Resend with a verified domain, or another provider) in Supabase, set Site URL and redirect URLs for localhost and production, and paste the email templates.

**Next task:** `06-auth-google`
