create table public.mcq_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  track_id text not null,
  chapter_slug text not null,
  mode text not null default 'exam',
  attempt_number integer not null,
  total_questions integer not null,
  correct_count integer not null,
  wrong_count integer not null,
  skipped_count integer not null,
  score numeric(5,2) not null,
  max_score numeric(5,2) not null,
  negative_mark numeric(3,2) not null default 0,
  time_limit_seconds integer,
  time_taken_seconds integer not null,
  wrong_question_ids jsonb not null default '[]'::jsonb,
  answers_snapshot jsonb not null,
  created_at timestamptz not null default now(),
  constraint mcq_attempts_track_id_check check (track_id in ('it-bank', 'general-bank')),
  constraint mcq_attempts_mode_check check (mode in ('exam', 'mistake_review')),
  constraint mcq_attempts_counts_nonnegative check (
    attempt_number > 0 and total_questions >= 0 and correct_count >= 0
    and wrong_count >= 0 and skipped_count >= 0 and time_taken_seconds >= 0
    and (time_limit_seconds is null or time_limit_seconds >= 0)
    and negative_mark >= 0 and max_score >= 0
  ),
  constraint mcq_attempts_counts_sum check (
    correct_count + wrong_count + skipped_count = total_questions
  ),
  constraint mcq_attempts_user_track_chapter_mode_attempt_key
    unique (user_id, track_id, chapter_slug, mode, attempt_number)
);

create table public.written_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  track_id text not null,
  chapter_slug text not null,
  attempt_number integer not null,
  written_answers jsonb not null,
  self_assessed_score numeric(5,2),
  max_score numeric(5,2) not null,
  time_taken_seconds integer not null,
  created_at timestamptz not null default now(),
  constraint written_attempts_track_id_check check (track_id in ('it-bank', 'general-bank')),
  constraint written_attempts_counts_nonnegative check (
    attempt_number > 0 and max_score >= 0 and time_taken_seconds >= 0
    and (self_assessed_score is null or self_assessed_score >= 0)
  ),
  constraint written_attempts_user_track_chapter_attempt_key
    unique (user_id, track_id, chapter_slug, attempt_number)
);

create index mcq_attempts_user_id_idx on public.mcq_attempts (user_id);
create index mcq_attempts_user_created_idx on public.mcq_attempts (user_id, created_at desc);
create index mcq_attempts_user_track_chapter_mode_idx
  on public.mcq_attempts (user_id, track_id, chapter_slug, mode);
create index written_attempts_user_id_idx on public.written_attempts (user_id);
create index written_attempts_user_created_idx on public.written_attempts (user_id, created_at desc);
create index written_attempts_user_track_chapter_idx
  on public.written_attempts (user_id, track_id, chapter_slug);

create or replace function public.assign_mcq_attempt_number()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(
      new.user_id::text || ':' || new.track_id || ':' || new.chapter_slug || ':' || new.mode,
      0
    )
  );
  select coalesce(max(attempt_number), 0) + 1 into new.attempt_number
  from public.mcq_attempts
  where user_id = new.user_id and track_id = new.track_id
    and chapter_slug = new.chapter_slug and mode = new.mode;
  return new;
end;
$$;

create or replace function public.assign_written_attempt_number()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(
      new.user_id::text || ':' || new.track_id || ':' || new.chapter_slug,
      0
    )
  );
  select coalesce(max(attempt_number), 0) + 1 into new.attempt_number
  from public.written_attempts
  where user_id = new.user_id and track_id = new.track_id
    and chapter_slug = new.chapter_slug;
  return new;
end;
$$;

create trigger mcq_attempts_assign_number
  before insert on public.mcq_attempts
  for each row execute function public.assign_mcq_attempt_number();
create trigger written_attempts_assign_number
  before insert on public.written_attempts
  for each row execute function public.assign_written_attempt_number();

alter table public.mcq_attempts enable row level security;
alter table public.written_attempts enable row level security;

create policy mcq_attempts_select_own on public.mcq_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy mcq_attempts_insert_own on public.mcq_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy mcq_attempts_update_own on public.mcq_attempts
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy mcq_attempts_delete_own on public.mcq_attempts
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy written_attempts_select_own on public.written_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy written_attempts_insert_own on public.written_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy written_attempts_update_own on public.written_attempts
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy written_attempts_delete_own on public.written_attempts
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.mcq_attempts, public.written_attempts from public, anon;
grant select, insert, update, delete on public.mcq_attempts, public.written_attempts to authenticated;
revoke all on function public.assign_mcq_attempt_number() from public, anon;
revoke all on function public.assign_written_attempt_number() from public, anon;
grant execute on function public.assign_mcq_attempt_number() to authenticated;
grant execute on function public.assign_written_attempt_number() to authenticated;
