begin;
create table if not exists public.tm_premium_lesson (
 slug text primary key check (slug ~ '^[a-z0-9-]{1,80}$'),
 title text not null,
 content text not null,
 published boolean not null default false
);
alter table public.tm_premium_lesson enable row level security;
revoke all on public.tm_premium_lesson from public, anon, authenticated;
grant select on public.tm_premium_lesson to service_role;
commit;
