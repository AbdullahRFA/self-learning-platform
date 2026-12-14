# Task 06 — Login with Google

**Branch:** `feature/06-auth-google`
**Requirements:** FR-AUTH-02, 04
**Before starting:** `05-auth-email` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
1. A "Continue with Google" button on login and register. A Server Action calls `signInWithOAuth` and redirects to the returned URL, so the PKCE verifier stays in server cookies.
2. `/auth/callback/route.ts` exchanges the code, handles errors and redirects to `/dashboard` or a safe `next` path.
3. Make sure the new-user trigger fills `full_name` and `avatar_url` from Google data.

## Commit plan (minimum)
1. `feat(auth): add Google sign-in action and button`
2. `feat(auth): add OAuth callback route`
3. `fix(db): map Google metadata into profiles`

## Done when
- [ ] Google sign-in works locally and in production
- [ ] A profile row is created for a new Google user
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Create the OAuth client in Google Cloud, set the Supabase callback URL there, and enable the Google provider in Supabase. Give me the exact values.

**Next task:** `07-syllabus-registry`
