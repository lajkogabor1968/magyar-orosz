-- Additive, review-only. Apply to a disposable sandbox before paired Edge/UI.
-- Free A1/A2 completed-quiz metadata only; no learner drafts or credentials.
begin;
create table if not exists public.tm_free_progress_snapshot(
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision uuid not null,
 snapshot jsonb not null check(jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=65536),
 updated_at timestamptz not null default now()
);
alter table public.tm_free_progress_snapshot enable row level security;
revoke all on public.tm_free_progress_snapshot from public,anon,authenticated;
grant select,insert,update on public.tm_free_progress_snapshot to service_role;
create or replace function public.tm_put_free_progress_snapshot(
 p_user uuid,p_expected uuid,p_operation uuid,p_snapshot jsonb
) returns jsonb language plpgsql security invoker set search_path='' as $$
declare saved public.tm_free_progress_snapshot%rowtype;
begin
 if p_operation is null or p_operation=p_expected then return null; end if;
 if p_expected is null then
  insert into public.tm_free_progress_snapshot(user_id,revision,snapshot)
  values(p_user,p_operation,p_snapshot)
  on conflict(user_id) do nothing returning * into saved;
 else
  update public.tm_free_progress_snapshot as old
  set revision=p_operation,snapshot=p_snapshot,updated_at=now()
  where old.user_id=p_user and old.revision=p_expected
    -- A valid revision must not authorize accidental deletion or degradation
    -- of any existing completion, even if a future client is buggy.
    and not exists (
      select 1 from jsonb_each(old.snapshot->'completed') as e(id,record)
      where not ((p_snapshot->'completed') ? e.id)
         or ((p_snapshot->'completed'->e.id->>'bestScore')::int * (e.record->>'bestMax')::int
             < (e.record->>'bestScore')::int * (p_snapshot->'completed'->e.id->>'bestMax')::int)
         or (p_snapshot->'completed'->e.id->>'attempts')::int < (e.record->>'attempts')::int
         or ((e.record->>'date') is not null and
             ((p_snapshot->'completed'->e.id->>'date') is null or
              (p_snapshot->'completed'->e.id->>'date') < (e.record->>'date')))
    )
  returning * into saved;
 end if;
 if found then return jsonb_build_object('revision',saved.revision,'snapshot',saved.snapshot); end if;
 -- A lost response can be acknowledged by an exact repeat, not a stale write.
 select * into saved from public.tm_free_progress_snapshot where user_id=p_user and revision=p_operation and snapshot=p_snapshot;
 if found then return jsonb_build_object('revision',saved.revision,'snapshot',saved.snapshot); end if;
 return null;
end;
$$;
revoke all on function public.tm_put_free_progress_snapshot(uuid,uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.tm_put_free_progress_snapshot(uuid,uuid,uuid,jsonb) to service_role;
commit;
