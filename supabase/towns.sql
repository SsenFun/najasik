-- 나자식키우기 · 여러 마을 만들기
-- Supabase > SQL Editor에 통째로 붙여 넣고 Run을 누르세요.
-- 기존 표(user_state · village · cheers)는 지우거나 바꾸지 않아요. 새 표 3개와 함수 몇 개를 추가하고,
-- 지금 마을에 사는 주민들을 '성장 마을'(이장: 운영자)로 옮겨 적어요. 여러 번 실행해도 안전해요.

-- 1) 마을
create table if not exists public.towns (
  id text primary key check (char_length(id) between 3 and 40),
  name text not null check (char_length(name) between 2 and 12),
  code text not null unique check (code ~ '^[A-Z0-9]{6}$'),
  public boolean not null default true,
  intro text not null default '' check (char_length(intro) <= 40),
  mayor uuid not null references auth.users(id) on delete cascade,
  mayor_name text not null default '' check (char_length(mayor_name) <= 10),
  created_at timestamptz not null default now()
);

-- 2) 마을 주민 명단 (한 사람은 한 마을에만)
create table if not exists public.town_members (
  uid uuid primary key references auth.users(id) on delete cascade,
  town_id text not null references public.towns(id) on delete cascade,
  joined_at timestamptz not null default now()
);
create index if not exists town_members_town on public.town_members(town_id);

-- 3) 가입 신청서 (한 사람은 한 번에 한 곳에만)
create table if not exists public.town_apps (
  uid uuid primary key references auth.users(id) on delete cascade,
  town_id text not null references public.towns(id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 2000),
  created_at timestamptz not null default now()
);
create index if not exists town_apps_town on public.town_apps(town_id);

alter table public.towns enable row level security;
alter table public.town_members enable row level security;
alter table public.town_apps enable row level security;

-- 도우미 함수
create or replace function public.my_town() returns text language sql stable security definer set search_path = public as $$
  select town_id from public.town_members where uid = auth.uid()
$$;
create or replace function public.is_mayor(t text) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.towns where id = t and mayor = auth.uid())
$$;
create or replace function public.town_count(t text) returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.town_members where town_id = t
$$;

-- 마을: 공개 마을과 내 마을만 보여요. 만든 사람이 이장이고, 이장만 고쳐요.
drop policy if exists "towns_select" on public.towns;
drop policy if exists "towns_insert" on public.towns;
drop policy if exists "towns_update" on public.towns;
drop policy if exists "towns_delete" on public.towns;
create policy "towns_select" on public.towns for select to authenticated
  using (public or mayor = auth.uid() or id = public.my_town());
create policy "towns_insert" on public.towns for insert to authenticated
  with check (mayor = auth.uid() and public.my_town() is null);
create policy "towns_update" on public.towns for update to authenticated
  using (mayor = auth.uid())
  with check (exists (select 1 from public.town_members m where m.uid = towns.mayor and m.town_id = towns.id));
create policy "towns_delete" on public.towns for delete to authenticated
  using (mayor = auth.uid() and public.town_count(id) <= 1);

-- 명단: 나와 같은 마을 주민만 보여요. 이장이 신청서를 받아야 들어가요(정원 30명). 나가기는 본인, 내보내기는 이장.
drop policy if exists "town_members_select" on public.town_members;
drop policy if exists "town_members_insert" on public.town_members;
drop policy if exists "town_members_delete" on public.town_members;
create policy "town_members_select" on public.town_members for select to authenticated
  using (uid = auth.uid() or town_id = public.my_town());
create policy "town_members_insert" on public.town_members for insert to authenticated
  with check (
    public.is_mayor(town_id) and public.town_count(town_id) < 30 and
    (uid = auth.uid() or exists (select 1 from public.town_apps a where a.uid = town_members.uid and a.town_id = town_members.town_id))
  );
create policy "town_members_delete" on public.town_members for delete to authenticated
  using (uid = auth.uid() or public.is_mayor(town_id));

-- 신청서: 본인과 그 마을 이장만 봐요. 내는 건 town_apply 함수로만, 취소는 본인, 거절은 이장.
drop policy if exists "town_apps_select" on public.town_apps;
drop policy if exists "town_apps_delete" on public.town_apps;
create policy "town_apps_select" on public.town_apps for select to authenticated
  using (uid = auth.uid() or public.is_mayor(town_id));
create policy "town_apps_delete" on public.town_apps for delete to authenticated
  using (uid = auth.uid() or public.is_mayor(town_id));

grant select, insert, update, delete on public.towns, public.town_members to authenticated;
grant select, delete on public.town_apps to authenticated;

-- 공개 마을 목록 (주민 수가 많은 순서, 최대 100곳)
create or replace function public.town_list() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by (x->>'n')::int desc), '[]'::jsonb) from (
    select jsonb_build_object('id', t.id, 'name', t.name, 'code', t.code, 'intro', t.intro, 'mayor_name', t.mayor_name,
      'n', (select count(*) from public.town_members m where m.town_id = t.id)) as x
    from public.towns t where t.public
    order by (select count(*) from public.town_members m where m.town_id = t.id) desc
    limit 100
  ) s
$$;

-- 초대 코드로 마을 찾기 (비공개 마을도 찾을 수 있어요)
create or replace function public.town_find(c text) returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', t.id, 'name', t.name, 'code', t.code, 'intro', t.intro, 'mayor_name', t.mayor_name, 'public', t.public,
    'n', (select count(*) from public.town_members m where m.town_id = t.id))
  from public.towns t where t.code = upper(c)
$$;

-- 가입 신청서 내기 (초대 코드로. 이미 낸 신청서가 있으면 새 것으로 바꿔요)
create or replace function public.town_apply(c text, d jsonb) returns text language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if auth.uid() is null then raise exception 'not_logged_in'; end if;
  if public.my_town() is not null then raise exception 'already_member'; end if;
  select id into t from public.towns where code = upper(c);
  if t is null then raise exception 'no_town'; end if;
  if public.town_count(t) >= 30 then raise exception 'town_full'; end if;
  if pg_column_size(d) >= 2000 then raise exception 'too_big'; end if;
  delete from public.town_apps where uid = auth.uid();
  insert into public.town_apps (uid, town_id, data) values (auth.uid(), t, coalesce(d, '{}'::jsonb));
  return t;
end;
$$;

revoke all on function public.town_list() from public, anon;
revoke all on function public.town_find(text) from public, anon;
revoke all on function public.town_apply(text, jsonb) from public, anon;
grant execute on function public.town_list() to authenticated;
grant execute on function public.town_find(text) to authenticated;
grant execute on function public.town_apply(text, jsonb) to authenticated;

-- 4) 지금 주민들을 '성장 마을'로 옮겨 적기 (이장: 운영자)
do $$
declare m uuid; mn text;
begin
  if exists (select 1 from public.towns where id = 'growth') then
    raise notice '성장 마을이 이미 있어요. 건너뛰어요.';
  else
    begin select uid into m from public.admins order by added_at limit 1; exception when others then m := null; end;
    if m is null then
      begin execute 'select uid::uuid from public.village_admin limit 1' into m; exception when others then m := null; end;
    end if;
    if m is null then
      raise exception '운영자(이장)를 찾지 못했어요. admin.sql의 운영자 등록을 먼저 해 주세요.';
    end if;
    select left(coalesce(data->>'name', ''), 10) into mn from public.village where uid = m;
    insert into public.towns (id, name, code, public, intro, mayor, mayor_name)
      values ('growth', '성장 마을', 'GROWTH', true, '나자식키우기 첫 번째 마을', m, coalesce(mn, ''));
  end if;
  insert into public.town_members (uid, town_id)
    select v.uid, 'growth' from public.village v
    where not exists (select 1 from public.town_members x where x.uid = v.uid)
      and not exists (select 1 from public.village_ban b where b.uid::text = v.uid::text)
    on conflict do nothing;
  insert into public.town_members (uid, town_id)
    select t.mayor, t.id from public.towns t where t.id = 'growth' on conflict do nothing;
  update public.village set data = data || '{"town":"growth"}'::jsonb where not (data ? 'town');
  update public.cheers set data = data || '{"town":"growth"}'::jsonb where not (data ? 'town');
end $$;
