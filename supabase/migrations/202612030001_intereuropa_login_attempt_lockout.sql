create table if not exists public.intereuropa_login_attempts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  failed_attempts integer not null default 0 check (failed_attempts between 0 and 3),
  last_failed_at timestamptz,
  blocked_at timestamptz
);

alter table public.intereuropa_login_attempts enable row level security;
revoke all on table public.intereuropa_login_attempts from public, anon, authenticated;
grant all on table public.intereuropa_login_attempts to service_role;

create or replace function public.register_intereuropa_login_failure(p_email text)
returns table(account_user_id uuid, failed_attempts integer, should_block boolean)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid;
  v_attempts integer;
begin
  select u.id
    into v_user_id
    from auth.users as u
   where lower(u.email) = lower(trim(p_email))
     and u.deleted_at is null
   order by u.created_at desc
   limit 1;

  if v_user_id is null then
    return query select null::uuid, 0, false;
    return;
  end if;

  insert into public.intereuropa_login_attempts as attempts
    (user_id, failed_attempts, last_failed_at)
  values
    (v_user_id, 1, now())
  on conflict (user_id) do update
    set failed_attempts = least(attempts.failed_attempts + 1, 3),
        last_failed_at = now()
  returning attempts.failed_attempts into v_attempts;

  return query select v_user_id, v_attempts, (v_attempts >= 3);
end;
$$;

create or replace function public.reset_intereuropa_login_failures(p_user_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from public.intereuropa_login_attempts
   where user_id = p_user_id;
$$;

revoke all on function public.register_intereuropa_login_failure(text) from public, anon, authenticated;
revoke all on function public.reset_intereuropa_login_failures(uuid) from public, anon, authenticated;
grant execute on function public.register_intereuropa_login_failure(text) to service_role;
grant execute on function public.reset_intereuropa_login_failures(uuid) to service_role;