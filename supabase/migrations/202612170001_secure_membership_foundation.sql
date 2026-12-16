-- PAM Upgrade 28.0: secure membership and monetization foundation
-- Apply with the Supabase SQL migration system after creating a Supabase project.
-- Never expose the service-role key in browser code.

create extension if not exists pgcrypto;

create table if not exists public.pam_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pam_plans (
  id text primary key,
  name text not null,
  description text,
  billing_interval text not null check (billing_interval in ('month','year','one_time')),
  price_minor bigint not null check (price_minor >= 0),
  currency text not null check (currency in ('PGK','USD')),
  active boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.pam_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  plan_id text not null references public.pam_plans(id),
  status text not null check (status in ('pending','active','past_due','cancelled','expired','refunded')),
  provider text,
  provider_customer_ref text,
  provider_subscription_ref text unique,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists pam_subscriptions_user_status_idx
  on public.pam_subscriptions(user_id, status, current_period_end desc);

create table if not exists public.pam_marketplace_sales (
  id uuid primary key default gen_random_uuid(),
  creator_user_id uuid not null references auth.users(id) on delete restrict,
  buyer_user_id uuid references auth.users(id) on delete set null,
  product_reference text not null,
  gross_amount_minor bigint not null check (gross_amount_minor > 0),
  creator_amount_minor bigint not null check (creator_amount_minor >= 0),
  pam_commission_minor bigint not null check (pam_commission_minor >= 0),
  currency text not null check (currency in ('PGK','USD')),
  status text not null check (status in ('pending','paid','refunded','disputed','cancelled')),
  provider text,
  provider_payment_ref text unique,
  created_at timestamptz not null default now(),
  constraint pam_sale_split_balances check (
    creator_amount_minor + pam_commission_minor = gross_amount_minor
  )
);

create index if not exists pam_marketplace_sales_creator_date_idx
  on public.pam_marketplace_sales(creator_user_id, created_at desc);

create table if not exists public.pam_creator_payouts (
  id uuid primary key default gen_random_uuid(),
  creator_user_id uuid not null references auth.users(id) on delete restrict,
  amount_minor bigint not null check (amount_minor > 0),
  currency text not null check (currency in ('PGK','USD')),
  status text not null check (status in ('requested','under_review','approved','paid','rejected')),
  payment_reference text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists pam_creator_payouts_creator_date_idx
  on public.pam_creator_payouts(creator_user_id, created_at desc);

-- Public-facing plan catalogue only. Real prices remain disabled until approved and configured.
alter table public.pam_plans enable row level security;
create policy "Anyone can view active PAM plans"
  on public.pam_plans for select
  using (active = true);

-- A member can see only their own profile. Profile writes are limited to safe fields
-- through a future server endpoint; direct client writes are intentionally disabled.
alter table public.pam_profiles enable row level security;
create policy "Members can read their own PAM profile"
  on public.pam_profiles for select
  to authenticated
  using (auth.uid() = user_id);

-- Subscription records are private and read-only to the owning member.
alter table public.pam_subscriptions enable row level security;
create policy "Members can read their own subscription records"
  on public.pam_subscriptions for select
  to authenticated
  using (auth.uid() = user_id);

-- Sales and payout records are private and read-only to the creator.
alter table public.pam_marketplace_sales enable row level security;
create policy "Creators can read their own sale records"
  on public.pam_marketplace_sales for select
  to authenticated
  using (auth.uid() = creator_user_id);

alter table public.pam_creator_payouts enable row level security;
create policy "Creators can read their own payout records"
  on public.pam_creator_payouts for select
  to authenticated
  using (auth.uid() = creator_user_id);

-- No browser insert/update/delete policies are provided for subscriptions,
-- sales or payouts. Only trusted server-side code using a protected service key
-- may verify provider webhooks and write financial records.

create or replace function public.pam_has_creative_lab_access()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    coalesce(auth.jwt() -> 'app_metadata' ->> 'pam_role', '') = 'founder'
    or exists (
      select 1
      from public.pam_subscriptions s
      join public.pam_plans p on p.id = s.plan_id
      where s.user_id = auth.uid()
        and s.status = 'active'
        and p.active = true
        and (s.current_period_end is null or s.current_period_end > now())
    );
$$;

revoke all on function public.pam_has_creative_lab_access() from public;
grant execute on function public.pam_has_creative_lab_access() to authenticated;

-- IMPORTANT:
-- Assign pam_role='founder' only to the verified founder account using trusted
-- Supabase server-side Admin API / app_metadata. Never read founder status from
-- user-editable user_metadata, localStorage, query strings, or browser code.
