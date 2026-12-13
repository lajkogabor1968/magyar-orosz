-- Learner-owned review schedule only. Never stores lesson text, grades, or entitlements.
begin;
create table if not exists public.tm_study_review (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  lesson_slug text not null check (lesson_slug in (
    'a1-pekseg','a1-ruha','a1-ruhatar','a2-csomagpont',
    'a2-idopontcsere','a2-szomszed','a2-elveszett'
  )),
  item_key text not null check (
    item_key ~ '^(quiz:[0-9a-f]{64}|card:(hu|ru):[a-z][a-z-]{1,39})$'
  ),
  stage smallint not null check (stage between 0 and 4),
  due_day integer not null check (due_day between 19000 and 60000),
  primary key(user_id, lesson_slug, item_key)
);
alter table public.tm_study_review enable row level security;
alter table public.tm_study_review force row level security;
revoke all on public.tm_study_review from public, anon, authenticated;
grant select on public.tm_study_review to authenticated;
grant insert (lesson_slug,item_key,stage,due_day), update(stage,due_day) on public.tm_study_review to authenticated;
create policy tm_review_select_own on public.tm_study_review for select to authenticated
  using ((select auth.uid()) = user_id);
create policy tm_review_insert_own on public.tm_study_review for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy tm_review_update_own on public.tm_study_review for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- Bound storage per account. The same lock serializes concurrent inserts for a learner.
create function public.tm_limit_study_review()
returns trigger language plpgsql security invoker set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id::text, 2047));
  if not exists (
    select 1 from public.tm_study_review
    where user_id=new.user_id and lesson_slug=new.lesson_slug and item_key=new.item_key
  ) and (select count(*) from public.tm_study_review where user_id=new.user_id) >= 160 then
    raise exception 'Study review limit reached' using errcode = '23514';
  end if;
  return new;
end;
$$;
revoke all on function public.tm_limit_study_review() from public, anon, authenticated;
create trigger tm_review_limit before insert on public.tm_study_review
for each row execute function public.tm_limit_study_review();

create function public.tm_put_study_review(p_lesson text, p_item text, p_stage smallint, p_due integer, p_import boolean default false)
returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.tm_study_review (lesson_slug,item_key,stage,due_day)
  values (p_lesson,p_item,p_stage,p_due)
  on conflict (user_id,lesson_slug,item_key) do update
    set stage = excluded.stage, due_day = excluded.due_day
    where not p_import;
$$;
revoke all on function public.tm_put_study_review(text,text,smallint,integer,boolean) from public, anon, authenticated;
grant execute on function public.tm_put_study_review(text,text,smallint,integer,boolean) to authenticated;
commit;
