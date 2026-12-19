-- PAM Creator Authentication, Consent and AI Production Request Guardrails
-- Stage 1: records creator permissions and safely queues requests.
-- This migration does NOT call HeyGen/D-ID, upload files, or enable spending.
-- Apply only to a PAM-controlled Supabase project after reviewing the schema.

create table if not exists public.pam_creator_consents (
  id uuid primary key default gen_random_uuid(),
  creator_user_id uuid not null references auth.users(id) on delete restrict,
  asset_type text not null check (asset_type in ('likeness','voice','music','script')),
  rights_basis text not null check (rights_basis in ('self','rights_holder','authorised_representative')),
  permission_scope text not null check (permission_scope in ('ai_avatar_video','ai_voice_video','ai_music_video')),
  consent_version text not null,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  constraint pam_consent_revocation_after_grant
    check (revoked_at is null or revoked_at >= granted_at)
);

create index if not exists pam_creator_consents_owner_scope_idx
  on public.pam_creator_consents(creator_user_id, permission_scope, granted_at desc);

alter table public.pam_creator_consents enable row level security;

drop policy if exists "Creators can read their own consent records" on public.pam_creator_consents;
create policy "Creators can read their own consent records"
  on public.pam_creator_consents for select
  to authenticated
  using (auth.uid() = creator_user_id);

-- A creator may record a grant only for their own account. Revocation and
-- administrative corrections are server-side operations, not direct browser updates.
drop policy if exists "Creators can record their own consent grants" on public.pam_creator_consents;
create policy "Creators can record their own consent grants"
  on public.pam_creator_consents for insert
  to authenticated
  with check (
    auth.uid() = creator_user_id
    and revoked_at is null
  );

create table if not exists public.pam_ai_production_requests (
  id uuid primary key default gen_random_uuid(),
  creator_user_id uuid not null references auth.users(id) on delete restrict,
  consent_id uuid not null references public.pam_creator_consents(id) on delete restrict,
  provider_candidate text not null check (provider_candidate in ('heygen','d-id')),
  production_type text not null check (production_type in ('avatar_video','voice_video','music_video')),
  request_status text not null default 'submitted'
    check (request_status in ('submitted','needs_review','approved','rejected','cancelled','completed','failed')),
  creator_notes text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  constraint pam_ai_request_review_time
    check (reviewed_at is null or reviewed_at >= created_at)
);

create index if not exists pam_ai_production_requests_owner_date_idx
  on public.pam_ai_production_requests(creator_user_id, created_at desc);

alter table public.pam_ai_production_requests enable row level security;

drop policy if exists "Creators can read their own AI production requests" on public.pam_ai_production_requests;
create policy "Creators can read their own AI production requests"
  on public.pam_ai_production_requests for select
  to authenticated
  using (auth.uid() = creator_user_id);

-- Creators can submit requests only when a matching, unrevoked consent exists.
-- Requests always enter submitted status. The browser cannot approve or complete them.
drop policy if exists "Creators can submit consent-backed production requests" on public.pam_ai_production_requests;
create policy "Creators can submit consent-backed production requests"
  on public.pam_ai_production_requests for insert
  to authenticated
  with check (
    auth.uid() = creator_user_id
    and request_status = 'submitted'
    and reviewed_at is null
    and exists (
      select 1
      from public.pam_creator_consents c
      where c.id = consent_id
        and c.creator_user_id = auth.uid()
        and c.revoked_at is null
        and (
          (production_type = 'avatar_video' and c.permission_scope = 'ai_avatar_video'
            and c.asset_type in ('likeness','script'))
          or
          (production_type = 'voice_video' and c.permission_scope = 'ai_voice_video'
            and c.asset_type in ('likeness','voice','script'))
          or
          (production_type = 'music_video' and c.permission_scope = 'ai_music_video'
            and c.asset_type in ('music','script'))
        )
    )
  );

-- No browser update/delete policies are intentionally provided. Approval,
-- revocation, provider execution, cost accounting and completion remain server-side.
revoke all on public.pam_creator_consents from anon;
revoke all on public.pam_ai_production_requests from anon;
grant select, insert on public.pam_creator_consents to authenticated;
grant select, insert on public.pam_ai_production_requests to authenticated;
