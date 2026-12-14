begin;

insert into auth.users (id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at)
values
  ('00000000-0000-4000-8000-000000000041', 'authenticated', 'authenticated', 'rls-a@example.invalid', '', now(), now(), now()),
  ('00000000-0000-4000-8000-000000000042', 'authenticated', 'authenticated', 'rls-b@example.invalid', '', now(), now(), now());

insert into public.chapter_progress (user_id, track_id, chapter_slug)
values
  ('00000000-0000-4000-8000-000000000041', 'it-bank', '01-computer-fundamentals'),
  ('00000000-0000-4000-8000-000000000042', 'it-bank', '01-computer-fundamentals');
insert into public.practice_logs (user_id, chapter_slug, subtopic_slug)
values
  ('00000000-0000-4000-8000-000000000041', '01-computer-fundamentals', 'computer-generations'),
  ('00000000-0000-4000-8000-000000000042', '01-computer-fundamentals', 'computer-generations');
insert into public.mcq_attempts (
  user_id, track_id, chapter_slug, total_questions,
  correct_count, wrong_count, skipped_count, score, max_score,
  time_taken_seconds, answers_snapshot
)
values
  ('00000000-0000-4000-8000-000000000041', 'it-bank', '01-computer-fundamentals', 0, 0, 0, 0, 0, 0, 0, '[]'),
  ('00000000-0000-4000-8000-000000000042', 'it-bank', '01-computer-fundamentals', 0, 0, 0, 0, 0, 0, 0, '[]');
insert into public.written_attempts (
  user_id, track_id, chapter_slug, written_answers, max_score, time_taken_seconds
)
values
  ('00000000-0000-4000-8000-000000000041', 'it-bank', '01-computer-fundamentals', '[]', 0, 0),
  ('00000000-0000-4000-8000-000000000042', 'it-bank', '01-computer-fundamentals', '[]', 0, 0);

set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000041';

do $$
declare
  affected integer;
begin
  if exists (select 1 from public.profiles where id = '00000000-0000-4000-8000-000000000042') then
    raise exception 'user A read user B profile';
  end if;
  if exists (select 1 from public.chapter_progress where user_id = '00000000-0000-4000-8000-000000000042') then
    raise exception 'user A read user B chapter progress';
  end if;
  if exists (select 1 from public.practice_logs where user_id = '00000000-0000-4000-8000-000000000042') then
    raise exception 'user A read user B practice log';
  end if;
  if exists (select 1 from public.mcq_attempts where user_id = '00000000-0000-4000-8000-000000000042') then
    raise exception 'user A read user B MCQ attempt';
  end if;
  if exists (select 1 from public.written_attempts where user_id = '00000000-0000-4000-8000-000000000042') then
    raise exception 'user A read user B written attempt';
  end if;

  update public.profiles set full_name = 'unauthorized change' where id = '00000000-0000-4000-8000-000000000042';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user A changed user B profile'; end if;
  update public.chapter_progress set is_completed = true where user_id = '00000000-0000-4000-8000-000000000042';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user A changed user B chapter progress'; end if;
  update public.practice_logs set questions_attempted = 1 where user_id = '00000000-0000-4000-8000-000000000042';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user A changed user B practice log'; end if;
  update public.mcq_attempts set score = 1 where user_id = '00000000-0000-4000-8000-000000000042';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user A changed user B MCQ attempt'; end if;
  update public.written_attempts set self_assessed_score = 1 where user_id = '00000000-0000-4000-8000-000000000042';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user A changed user B written attempt'; end if;
end;
$$;

set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000042';

do $$
declare
  affected integer;
begin
  if exists (select 1 from public.profiles where id = '00000000-0000-4000-8000-000000000041') then
    raise exception 'user B read user A profile';
  end if;
  if exists (select 1 from public.chapter_progress where user_id = '00000000-0000-4000-8000-000000000041') then
    raise exception 'user B read user A chapter progress';
  end if;
  if exists (select 1 from public.practice_logs where user_id = '00000000-0000-4000-8000-000000000041') then
    raise exception 'user B read user A practice log';
  end if;
  if exists (select 1 from public.mcq_attempts where user_id = '00000000-0000-4000-8000-000000000041') then
    raise exception 'user B read user A MCQ attempt';
  end if;
  if exists (select 1 from public.written_attempts where user_id = '00000000-0000-4000-8000-000000000041') then
    raise exception 'user B read user A written attempt';
  end if;

  update public.profiles set full_name = 'unauthorized change' where id = '00000000-0000-4000-8000-000000000041';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user B changed user A profile'; end if;
  update public.chapter_progress set is_completed = true where user_id = '00000000-0000-4000-8000-000000000041';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user B changed user A chapter progress'; end if;
  update public.practice_logs set questions_attempted = 1 where user_id = '00000000-0000-4000-8000-000000000041';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user B changed user A practice log'; end if;
  update public.mcq_attempts set score = 1 where user_id = '00000000-0000-4000-8000-000000000041';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user B changed user A MCQ attempt'; end if;
  update public.written_attempts set self_assessed_score = 1 where user_id = '00000000-0000-4000-8000-000000000041';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'user B changed user A written attempt'; end if;
end;
$$;

do $$ begin
  raise notice 'PASS: both simulated users are isolated from the other user across all five public tables.';
end $$;

reset role;
rollback;

select 'PASS: both simulated users are isolated from the other user across all five public tables.' as rls_isolation_result;
