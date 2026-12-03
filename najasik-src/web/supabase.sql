-- 나자식키우기 저장소. Supabase > SQL Editor에 통째로 붙여 넣고 Run을 누르세요.

-- 1) 내 기록 (나만 읽고 쓸 수 있어요)
create table if not exists public.user_state (
  uid uuid primary key references auth.users(id) on delete cascade,
  s jsonb not null,
  updated_at timestamptz not null default now(),
  constraint user_state_size check (pg_column_size(s) < 3000000)
);
alter table public.user_state enable row level security;
drop policy if exists "user_state_select_own" on public.user_state;
drop policy if exists "user_state_insert_own" on public.user_state;
drop policy if exists "user_state_update_own" on public.user_state;
create policy "user_state_select_own" on public.user_state for select to authenticated using (auth.uid() = uid);
create policy "user_state_insert_own" on public.user_state for insert to authenticated with check (auth.uid() = uid);
create policy "user_state_update_own" on public.user_state for update to authenticated using (auth.uid() = uid) with check (auth.uid() = uid);

-- 2) 성장 마을 (로그인한 주민은 모두 보고, 자기 집만 고쳐요)
create table if not exists public.village (
  uid uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint village_size check (pg_column_size(data) < 20000)
);
alter table public.village enable row level security;
drop policy if exists "village_select_all" on public.village;
drop policy if exists "village_insert_own" on public.village;
drop policy if exists "village_update_own" on public.village;
drop policy if exists "village_delete_own" on public.village;
create policy "village_select_all" on public.village for select to authenticated using (true);
create policy "village_insert_own" on public.village for insert to authenticated with check (auth.uid() = uid);
create policy "village_update_own" on public.village for update to authenticated using (auth.uid() = uid) with check (auth.uid() = uid);
create policy "village_delete_own" on public.village for delete to authenticated using (auth.uid() = uid);

-- 3) 응원 (모두 보고, 자기 응원함만 고쳐요)
create table if not exists public.cheers (
  uid uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint cheers_size check (pg_column_size(data) < 20000)
);
alter table public.cheers enable row level security;
drop policy if exists "cheers_select_all" on public.cheers;
drop policy if exists "cheers_insert_own" on public.cheers;
drop policy if exists "cheers_update_own" on public.cheers;
drop policy if exists "cheers_delete_own" on public.cheers;
create policy "cheers_select_all" on public.cheers for select to authenticated using (true);
create policy "cheers_insert_own" on public.cheers for insert to authenticated with check (auth.uid() = uid);
create policy "cheers_update_own" on public.cheers for update to authenticated using (auth.uid() = uid) with check (auth.uid() = uid);
create policy "cheers_delete_own" on public.cheers for delete to authenticated using (auth.uid() = uid);

grant select, insert, update, delete on public.user_state, public.village, public.cheers to authenticated;
