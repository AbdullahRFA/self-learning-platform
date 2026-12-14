# Task 04 — Supabase schema, RLS, grants and storage

**Branch:** `feature/04-database-and-rls`
**Requirements:** SRS 4, FR-EXAM-02
**Before starting:** `03-ui-foundation` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Write all schema changes as SQL files in `supabase/migrations/`. Apply them to the hosted project with `npx supabase link` and `npx supabase db push`. No local Supabase stack. If a CLI command demands Docker, use the SQL editor instead and tell me.

**Tables:** create `profiles`, `chapter_progress`, `practice_logs`, `mcq_attempts`, `written_attempts` as in SRS 4.1, with these changes:
- `chapter_progress`: add `last_visited_at TIMESTAMPTZ` (used by Resume, so completion toggles do not affect it)
- `practice_logs`: add `track_id TEXT NOT NULL DEFAULT 'it-bank'`
- `mcq_attempts`: add `mode TEXT NOT NULL DEFAULT 'exam'` (`exam` or `mistake_review`), `negative_mark NUMERIC(3,2) NOT NULL DEFAULT 0`, `time_limit_seconds INT` (null = untimed)
- `CHECK` constraints for `track_id`, `mode`, non-negative counts, and correct + wrong + skipped = total
- `attempt_number` assigned by a `BEFORE INSERT` trigger that is safe under concurrent submits (advisory lock), with a unique constraint per user, track, chapter (and mode for MCQ)
- Indexes on every `user_id` and on the columns analytics filters by

**Functions and triggers:** `handle_new_user` (security definer, empty `search_path`) creating a profile from `auth.users`; `updated_at` triggers; `record_activity()` (security definer, empty `search_path`, acts only on `auth.uid()`) that updates `study_streak` and `last_active_date` atomically using the Asia/Dhaka date (same day: unchanged; next day: +1; gap: reset to 1).

**RLS:** enable on every table. `profiles` compares `(select auth.uid()) = id`; all others compare it with `user_id`. Separate policies for select, insert, update, delete.

**Grants:** explicit `GRANT`s to `authenticated` for each table and function, nothing to `anon`. Users must not be able to edit `profiles.email`, `study_streak` or `last_active_date` directly (use column-level update grants and let `record_activity()` handle the streak securely).

**Storage:** private buckets `avatars` (2 MB; JPEG, PNG, WebP) and `written-answers` (5 MB; JPEG, PNG, WebP, PDF). Policies allow a user only inside the folder named with their own user id.

**Code:** generate database types (`supabase gen types typescript --project-id …`), add the three files in `lib/supabase/`.

Add `supabase/tests/rls.sql` that simulates two users inside a transaction that rolls back, and proves neither can read or change the other's rows.

## Commit plan (minimum)
1. `feat(db): add profiles table and new-user trigger`
2. `feat(db): add progress and practice tables`
3. `feat(db): add exam attempt tables and attempt numbering`
4. `feat(db): add RLS policies and grants`
5. `feat(db): add private storage buckets and policies`
6. `feat(supabase): add server, browser clients and DAL`
7. `test(db): add RLS isolation script`

## Done when
- [ ] Migrations applied to the hosted project without errors
- [ ] The RLS script passes and I have seen its output
- [ ] Generated types are committed; no secrets are committed
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Create the Supabase project (choose a region near Bangladesh), copy the project URL and publishable key into `.env.local` and Vercel, and complete `supabase login` / link.

**Next task:** `05-auth-email`
