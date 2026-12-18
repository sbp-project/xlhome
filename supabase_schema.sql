-- ============================================================
--  Skema Database Supabase - XL Home Grobogan
--  Jalankan seluruh query ini di: Dashboard Supabase -> SQL Editor
-- ============================================================

-- Extension untuk gen_random_uuid()
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- 1. Tabel promos
-- ------------------------------------------------------------
create table if not exists promos (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  subtitle text,
  price_text text not null,
  speed_text text default 'Up To 100 Mbps',
  description text,
  banner_url text,
  valid_until date,
  is_active boolean default true,
  is_featured boolean default false,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 2. Tabel articles
-- ------------------------------------------------------------
create table if not exists articles (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  thumbnail_url text,
  meta_title text,
  meta_description text,
  is_published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ------------------------------------------------------------
-- 3. Trigger updated_at otomatis untuk articles
-- ------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists articles_set_updated_at on articles;
create trigger articles_set_updated_at
  before update on articles
  for each row execute function set_updated_at();

-- ------------------------------------------------------------
-- 4. Aktifkan Row Level Security (RLS)
-- ------------------------------------------------------------
alter table promos enable row level security;
alter table articles enable row level security;

-- ------------------------------------------------------------
-- 5. Policy: pengunjung (anon) hanya boleh membaca data publik
-- ------------------------------------------------------------
drop policy if exists "Publik bisa baca promo aktif" on promos;
create policy "Publik bisa baca promo aktif"
  on promos for select
  using (is_active = true);

drop policy if exists "Publik bisa baca artikel terbit" on articles;
create policy "Publik bisa baca artikel terbit"
  on articles for select
  using (is_published = true);

-- ------------------------------------------------------------
-- 6. Policy: hanya admin (user login) yang boleh CRUD
-- ------------------------------------------------------------
drop policy if exists "Admin kelola promos" on promos;
create policy "Admin kelola promos"
  on promos for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin kelola articles" on articles;
create policy "Admin kelola articles"
  on articles for all
  to authenticated
  using (true)
  with check (true);

-- ------------------------------------------------------------
-- 7. Storage bucket publik "media" (untuk banner & thumbnail)
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Publik baca media" on storage.objects;
create policy "Publik baca media"
  on storage.objects for select
  using (bucket_id = 'media');

drop policy if exists "Admin kelola media" on storage.objects;
create policy "Admin kelola media"
  on storage.objects for all
  to authenticated
  using (bucket_id = 'media')
  with check (bucket_id = 'media');

-- ============================================================
--  Selesai. Akun admin dibuat manual di: Authentication -> Users
-- ============================================================
