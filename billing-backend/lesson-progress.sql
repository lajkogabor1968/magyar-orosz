create table public.tm_lesson_progress(
 user_id uuid references auth.users(id) on delete cascade,
 slug text references public.tm_premium_lesson(slug) on delete cascade,
 total int not null check(total between 1 and 200),
 answered int not null check(answered between 1 and total),
 score int not null check(score between 0 and answered),
 best int check(best between 0 and total),
 updated_at timestamptz not null default now(),
 primary key(user_id,slug)
);
alter table public.tm_lesson_progress enable row level security;
revoke all on public.tm_lesson_progress from anon,authenticated,public;
grant select,insert,update on public.tm_lesson_progress to service_role;
create function public.tm_save_progress(p_user uuid,p_slug text,p_total int,p_answered int,p_score int)
returns void language sql security invoker set search_path='' as $$
 insert into public.tm_lesson_progress as old(user_id,slug,total,answered,score,best)
 values(p_user,p_slug,p_total,p_answered,p_score,case when p_answered=p_total then p_score end)
 on conflict (user_id,slug) do update set
 total=excluded.total,answered=excluded.answered,score=excluded.score,
 best=case when old.total=excluded.total then greatest(old.best,excluded.best) else excluded.best end,
 updated_at=now();
$$;
revoke all on function public.tm_save_progress(uuid,text,int,int,int) from public,anon,authenticated;
grant execute on function public.tm_save_progress(uuid,text,int,int,int) to service_role;
create table public.tm_lesson_audio(
 sentence text primary key check(length(sentence) between 1 and 1500),
 mp3_base64 text not null check(length(mp3_base64) between 100 and 2000000),
 published boolean not null default false
);
alter table public.tm_lesson_audio enable row level security;
revoke all on public.tm_lesson_audio from public,anon,authenticated;
grant select on public.tm_lesson_audio to service_role;