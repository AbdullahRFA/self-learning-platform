alter table public.mcq_attempts
  alter column attempt_number set default 1;

alter table public.written_attempts
  alter column attempt_number set default 1;
