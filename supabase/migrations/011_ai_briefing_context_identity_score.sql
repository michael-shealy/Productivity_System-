-- Bust stale cached briefings when yesterday's identity score in context no longer matches
-- what was used when the cache row was written (e.g. first save used 0/5 before metrics loaded).

alter table public.daily_ai_briefings
  add column if not exists context_identity_score smallint;

comment on column public.daily_ai_briefings.context_identity_score is
  'Yesterday identity score (0–5) sent with the briefing request; cache invalid if current context differs.';
