-- 物件管理アプリ用テーブル・RLSポリシー定義
-- SupabaseのSQL Editorで実行してください

-- 物件テーブルの作成
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  rent integer not null,
  area text not null,
  layout text not null,
  created_at timestamptz not null default now()
);

-- user_idごとの検索を高速化するためのインデックス
create index if not exists properties_user_id_idx on public.properties (user_id);

-- RLS（行レベルセキュリティ）を有効化
alter table public.properties enable row level security;

-- 自分が登録した物件のみ閲覧できる
create policy "properties_select_own" on public.properties
  for select
  using (auth.uid() = user_id);

-- 自分のuser_idとしてのみ物件を登録できる
create policy "properties_insert_own" on public.properties
  for insert
  with check (auth.uid() = user_id);

-- 自分が登録した物件のみ更新できる
create policy "properties_update_own" on public.properties
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 自分が登録した物件のみ削除できる
create policy "properties_delete_own" on public.properties
  for delete
  using (auth.uid() = user_id);
