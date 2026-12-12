-- Sandbox only; apply in a dedicated project, never the school database.
begin;
create table if not exists public.tm_checkout (
 transaction_id text primary key check(transaction_id like 'txn_%'),
 user_id uuid not null references auth.users(id) on delete cascade,
 price_id text not null,
 created_at timestamptz not null default now()
);
create table if not exists public.tm_subscription (
 subscription_id text primary key check(subscription_id like 'sub_%'),
 user_id uuid not null references auth.users(id) on delete cascade,
 price_id text not null,
 status text not null,
 provider_updated_at timestamptz not null,
 paid_until timestamptz not null,
 review_hold boolean not null default false
);
create index if not exists tm_subscription_user_idx on public.tm_subscription(user_id);
create table if not exists public.tm_payment (
 transaction_id text primary key,
 subscription_id text not null references public.tm_subscription(subscription_id) on delete cascade,
 paid_until timestamptz not null
);
create table if not exists public.tm_adjustment (
 adjustment_id text primary key,
 transaction_id text not null,
 created_at timestamptz not null default now()
);
create index if not exists tm_adjustment_txn_idx on public.tm_adjustment(transaction_id);
alter table public.tm_checkout enable row level security;
alter table public.tm_subscription enable row level security;
alter table public.tm_payment enable row level security;
alter table public.tm_adjustment enable row level security;
revoke all on public.tm_checkout,public.tm_subscription,public.tm_payment,public.tm_adjustment from public,anon,authenticated;
grant select,insert,update,delete on public.tm_checkout,public.tm_subscription,public.tm_payment,public.tm_adjustment to service_role;
-- Only the trusted backend can invoke payment reconciliation.
create or replace function public.tm_apply_payment(p_tx text,p_sub text,p_price text,p_status text,p_updated timestamptz,p_until timestamptz)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare owner_id uuid; expected_price text; existing_owner uuid;
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_tx,1));
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_sub,0));
 select user_id,price_id into owner_id,expected_price from public.tm_subscription where subscription_id=p_sub;
 if owner_id is null then
   select user_id,price_id into owner_id,expected_price from public.tm_checkout where transaction_id=p_tx;
 end if;
 if owner_id is null or expected_price<>p_price then return false; end if;
 insert into public.tm_subscription(subscription_id,user_id,price_id,status,provider_updated_at,paid_until)
 values(p_sub,owner_id,p_price,p_status,p_updated,p_until)
 on conflict(subscription_id) do update set
 paid_until=greatest(public.tm_subscription.paid_until,excluded.paid_until),
 status=case when excluded.provider_updated_at>=public.tm_subscription.provider_updated_at then excluded.status else public.tm_subscription.status end,
 provider_updated_at=greatest(public.tm_subscription.provider_updated_at,excluded.provider_updated_at)
 where public.tm_subscription.user_id=excluded.user_id and public.tm_subscription.price_id=excluded.price_id;
 select user_id into existing_owner from public.tm_subscription where subscription_id=p_sub;
 if existing_owner is distinct from owner_id then raise exception 'Subscription ownership conflict'; end if;
 insert into public.tm_payment(transaction_id,subscription_id,paid_until) values(p_tx,p_sub,p_until) on conflict(transaction_id) do nothing;
 if not exists(select 1 from public.tm_payment where transaction_id=p_tx and subscription_id=p_sub) then raise exception 'Transaction ownership conflict'; end if;
 if exists(select 1 from public.tm_adjustment where transaction_id=p_tx) then update public.tm_subscription set review_hold=true where subscription_id=p_sub; end if;
 return true;
end $$;
create or replace function public.tm_hold_adjustment(p_id text,p_tx text)
returns void language plpgsql security invoker set search_path = '' as $$
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_tx,1));
 insert into public.tm_adjustment(adjustment_id,transaction_id) values(p_id,p_tx) on conflict do nothing;
 update public.tm_subscription s set review_hold=true from public.tm_payment t where t.transaction_id=p_tx and t.subscription_id=s.subscription_id;
end $$;
revoke all on function public.tm_apply_payment(text,text,text,text,timestamptz,timestamptz),public.tm_hold_adjustment(text,text) from public,anon,authenticated;
grant execute on function public.tm_apply_payment(text,text,text,text,timestamptz,timestamptz),public.tm_hold_adjustment(text,text) to service_role;
commit;
