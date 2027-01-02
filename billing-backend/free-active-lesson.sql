-- Review only; apply after free-progress-snapshot.sql in isolated sandbox.
-- One explicitly saved draft in the same private row/revision as completed
-- scores. No public grants, no new tokens or live transactions.
begin;
alter table public.tm_free_progress_snapshot add column if not exists active_lesson jsonb
 check(active_lesson is null or (jsonb_typeof(active_lesson)='object' and octet_length(active_lesson::text)<=35000));
create or replace function public.tm_put_free_progress_active(
 p_user uuid,p_expected uuid,p_operation uuid,p_active jsonb
) returns jsonb language plpgsql security invoker set search_path='' as $$
declare saved public.tm_free_progress_snapshot%rowtype;
begin
 if p_operation is null or p_operation=p_expected then return null; end if;
 if p_expected is null then
  if p_active is null then return null; end if;
  insert into public.tm_free_progress_snapshot(user_id,revision,snapshot,active_lesson)
  values(p_user,p_operation,'{"completed":{},"migratedFirstUnit20261121":true}'::jsonb,p_active)
  on conflict(user_id) do nothing returning * into saved;
 else
  update public.tm_free_progress_snapshot
  set revision=p_operation,active_lesson=p_active,updated_at=now()
  where user_id=p_user and revision=p_expected returning * into saved;
 end if;
 if found then return jsonb_build_object('revision',saved.revision,'active',saved.active_lesson); end if;
 select * into saved from public.tm_free_progress_snapshot
 where user_id=p_user and revision=p_operation and active_lesson is not distinct from p_active;
 if found then return jsonb_build_object('revision',saved.revision,'active',saved.active_lesson); end if;
 return null;
end;
$$;
revoke all on function public.tm_put_free_progress_active(uuid,uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.tm_put_free_progress_active(uuid,uuid,uuid,jsonb) to service_role;
commit;
