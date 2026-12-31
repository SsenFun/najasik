-- 나자식키우기 운영실 (admin.html) 준비
-- Supabase > SQL Editor에 통째로 붙여 넣고 Run을 누르세요. 기존 표는 건드리지 않고, 새 표 1개와 함수 1개만 추가해요.

-- 1) 운영자 명단. 정책이 없어서 앱에서는 아무도 읽거나 쓸 수 없고, 아래 함수만 확인해요.
create table if not exists public.admins (
  uid uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- 2) 운영실이 보는 숫자. 운영자만 부를 수 있고, 주민마다 필요한 칸만 골라서 줘요.
create or replace function public.admin_rows()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.admins a where a.uid = auth.uid()) then
    raise exception 'not_admin';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'name',     u.s->>'name',
      'xp',       u.s->'xp',
      'gold',     u.s->'gold',
      'dia',      u.s->'dia',
      'earned',   u.s->'earned',
      'streak',   u.s->'streak',
      'shield',   u.s->'shield',
      'hist',     case when jsonb_typeof(u.s->'hist') = 'object' then u.s->'hist' else '{}'::jsonb end,
      'partner',  jsonb_typeof(u.s->'partner') = 'object',
      'work',     (select count(*) from jsonb_object_keys(case when jsonb_typeof(u.s->'workLog') = 'object' then u.s->'workLog' else '{}'::jsonb end)),
      'furn',     (select count(*) from jsonb_each(case when jsonb_typeof(u.s->'furn') = 'object' then u.s->'furn' else '{}'::jsonb end) e where e.value not in ('0'::jsonb, 'false'::jsonb, 'null'::jsonb)),
      'fish',     (select coalesce(sum(e.value::numeric), 0) from jsonb_each_text(case when jsonb_typeof(u.s->'fish') = 'object' then u.s->'fish' else '{}'::jsonb end) e where e.value ~ '^[0-9]+$'),
      'nemo',     coalesce((u.s->'nemo'->'tot'->>'e')::int, 0) + coalesce((u.s->'nemo'->'tot'->>'m')::int, 0) + coalesce((u.s->'nemo'->'tot'->>'h')::int, 0),
      'lotto',    coalesce((u.s->'lotto'->>'tot')::int, 0),
      'notes',    (select count(*) from jsonb_object_keys(case when jsonb_typeof(u.s->'notes') = 'object' then u.s->'notes' else '{}'::jsonb end)),
      'routines', case when jsonb_typeof(u.s->'routines') = 'array' then jsonb_array_length(u.s->'routines') else 0 end,
      'village',  exists (select 1 from public.village v where v.uid = u.uid),
      'updated',  u.updated_at
    ))
    from public.user_state u
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.admin_rows() from public, anon;
grant execute on function public.admin_rows() to authenticated;

-- 3) 운영자 등록: najasik.vercel.app/admin.html 을 열면 보이는 '내 ID'를 아래 따옴표 안에 넣고 이 한 줄만 다시 Run 하세요.
-- insert into public.admins (uid) values ('여기에-ID-붙여넣기') on conflict do nothing;
