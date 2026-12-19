create schema if not exists private;

revoke all on schema private from public, anon, authenticated;

create or replace function private.handle_new_pam_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.pam_profiles (user_id, display_name)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), '')
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

revoke all on function private.handle_new_pam_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_pam_profile on auth.users;

create trigger on_auth_user_created_pam_profile
  after insert on auth.users
  for each row execute function private.handle_new_pam_user();
