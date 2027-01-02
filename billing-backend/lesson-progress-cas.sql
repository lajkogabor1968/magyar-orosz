-- Additive, review-only migration. Apply to a disposable sandbox before deploying
-- the matching Edge Function and frontend; existing scores/rows remain intact.
begin;
alter table public.tm_lesson_progress
 add column if not exists revision uuid not null default gen_random_uuid();

-- Preserve the existing legacy API (including B1/B2), but every old write
-- also invalidates a revision obtained before that write during rollout.
create or replace function public.tm_save_progress(p_user uuid,p_slug text,p_total int,p_answered int,p_score int)
returns void language sql security invoker set search_path='' as $$
 insert into public.tm_lesson_progress as old(user_id,slug,total,answered,score,best)
 values(p_user,p_slug,p_total,p_answered,p_score,case when p_answered=p_total then p_score end)
 on conflict (user_id,slug) do update set
 total=excluded.total,answered=excluded.answered,score=excluded.score,
 best=case when old.total=excluded.total then greatest(old.best,excluded.best) else excluded.best end,
 revision=gen_random_uuid(),updated_at=now();
$$;
create or replace function public.tm_save_progress_cas(
 p_user uuid,p_slug text,p_total int,p_answered int,p_score int,
 p_expected uuid,p_operation uuid
) returns jsonb language plpgsql security invoker set search_path='' as $$
declare saved public.tm_lesson_progress%rowtype;
begin
 if p_operation is null or p_operation=p_expected then return null; end if;
 if p_expected is null then
  -- Only the first answer can create a new progress row.
  if p_answered<>1 then return null; end if;
  insert into public.tm_lesson_progress(user_id,slug,total,answered,score,best,revision)
  values(p_user,p_slug,p_total,p_answered,p_score,case when p_answered=p_total then p_score end,p_operation)
  on conflict(user_id,slug) do nothing returning * into saved;
 else
  update public.tm_lesson_progress as old set
   total=p_total,answered=p_answered,score=p_score,
   best=case when old.total=p_total then greatest(old.best,case when p_answered=p_total then p_score end)
             else case when p_answered=p_total then p_score end end,
   revision=p_operation,updated_at=now()
  where old.user_id=p_user and old.slug=p_slug and old.revision=p_expected
    and (p_answered=1 or (old.total=p_total and old.answered=p_answered-1))
  returning * into saved;
 end if;
 if found then return jsonb_build_object('total',saved.total,'answered',saved.answered,'score',saved.score,'best',saved.best,'revision',saved.revision); end if;
 -- A response may have been lost. Only the exact operation on that row is acknowledged.
 select * into saved from public.tm_lesson_progress where user_id=p_user and slug=p_slug and revision=p_operation;
 if found and saved.total=p_total and saved.answered=p_answered and saved.score=p_score then
  return jsonb_build_object('total',saved.total,'answered',saved.answered,'score',saved.score,'best',saved.best,'revision',saved.revision);
 end if;
 return null;
end;
$$;
revoke all on function public.tm_save_progress_cas(uuid,text,int,int,int,uuid,uuid) from public,anon,authenticated;
grant execute on function public.tm_save_progress_cas(uuid,text,int,int,int,uuid,uuid) to service_role;
commit;
