-- =============================================================================
-- PT. Sorong Energi Tbk. — Skema Database Awal Supabase (PostgreSQL)
-- Migrasi: 001_initial_schema.sql
-- Mencakup: profiles, admin_users, services, news, gallery, contacts, careers
-- Dilengkapi: Primary Key, Foreign Key, Index, Timestamp Trigger, dan RLS Policy
-- =============================================================================

create extension if not exists "pgcrypto";

-- Fungsi otomatis pembaruan kolom updated_at
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. Tabel admin_users (Daftar administrator yang berwenang)
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'editor' check (role in ('super_admin', 'admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Fungsi helper keamanan untuk memeriksa status admin aktif di RLS
create or replace function public.is_authorized_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users au
    where au.user_id = auth.uid()
      and au.is_active = true
  );
$$;

-- 2. Tabel profiles (Konten profil perusahaan & struktur umum)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  title text not null,
  subtitle text,
  content text not null,
  is_placeholder boolean not null default true,
  updated_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 3. Tabel services (Lini bisnis & layanan energi)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null,
  title text not null,
  category text not null check (category in (
    'Operasi Energi',
    'Infrastruktur Energi',
    'Pembangkitan Listrik',
    'Distribusi Energi',
    'Layanan Pendukung'
  )),
  summary text not null,
  description text not null,
  image_url text,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  is_placeholder boolean not null default true,
  updated_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 4. Tabel news (Berita & pengumuman perusahaan)
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (category in (
    'Perusahaan',
    'Operasional',
    'Keberlanjutan',
    'Tata Kelola',
    'Pengumuman'
  )),
  excerpt text not null,
  content text not null,
  featured_image text,
  author_name text not null default 'Redaksi [Placeholder]',
  published_at date not null default current_date,
  is_published boolean not null default true,
  is_placeholder boolean not null default true,
  created_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 5. Tabel gallery (Dokumentasi visual & galeri perusahaan)
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Infrastruktur',
  caption text,
  image_url text not null,
  taken_at date,
  is_published boolean not null default true,
  is_placeholder boolean not null default true,
  created_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 6. Tabel contacts (Pesan dari formulir kontak publik)
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) >= 2),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  company text,
  subject text not null,
  message text not null check (char_length(message) >= 10),
  status text not null default 'Baru' check (status in ('Baru', 'Dibaca', 'Ditindaklanjuti', 'Diarsipkan')),
  admin_notes text,
  handled_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 7. Tabel careers (Lowongan karier)
create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  department text not null,
  location text not null,
  employment_type text not null check (employment_type in ('Penuh Waktu', 'Kontrak', 'Magang')),
  level text not null default 'Profesional',
  deadline date,
  summary text not null,
  responsibilities text[] not null default '{}',
  qualifications text[] not null default '{}',
  application_email text not null default 'karier@contoh-sorongenergi.example',
  is_active boolean not null default true,
  is_placeholder boolean not null default true,
  created_by uuid references public.admin_users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Indeks untuk optimasi kueri
create index if not exists idx_news_published_date on public.news (is_published, published_at desc);
create index if not exists idx_news_category on public.news (category);
create index if not exists idx_services_order on public.services (is_published, sort_order asc);
create index if not exists idx_gallery_published on public.gallery (is_published, created_at desc);
create index if not exists idx_contacts_status_created on public.contacts (status, created_at desc);
create index if not exists idx_careers_active_deadline on public.careers (is_active, deadline asc);
create index if not exists idx_admin_users_user_id on public.admin_users (user_id);

-- Trigger updated_at pada seluruh tabel
drop trigger if exists trg_admin_users_updated_at on public.admin_users;
create trigger trg_admin_users_updated_at before update on public.admin_users
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at before update on public.services
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_news_updated_at on public.news;
create trigger trg_news_updated_at before update on public.news
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_gallery_updated_at on public.gallery;
create trigger trg_gallery_updated_at before update on public.gallery
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_contacts_updated_at on public.contacts;
create trigger trg_contacts_updated_at before update on public.contacts
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_careers_updated_at on public.careers;
create trigger trg_careers_updated_at before update on public.careers
  for each row execute function public.handle_updated_at();

-- =============================================================================
-- Aktifkan Row Level Security (RLS) pada semua tabel
-- =============================================================================
alter table public.admin_users enable row level security;
alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.news enable row level security;
alter table public.gallery enable row level security;
alter table public.contacts enable row level security;
alter table public.careers enable row level security;

-- Kebijakan admin_users: hanya admin yang bisa membaca barisnya sendiri atau super_admin
create policy "Admin membaca profil admin sendiri"
  on public.admin_users for select
  using (auth.uid() = user_id or public.is_authorized_admin());

create policy "Hanya super_admin mengelola admin_users"
  on public.admin_users for all
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = auth.uid()
        and au.role = 'super_admin'
        and au.is_active = true
    )
  )
  with check (
    exists (
      select 1 from public.admin_users au
      where au.user_id = auth.uid()
        and au.role = 'super_admin'
        and au.is_active = true
    )
  );

-- Kebijakan profiles: publik hanya boleh membaca; admin penuh mengelola
create policy "Publik membaca profil perusahaan"
  on public.profiles for select
  using (true);

create policy "Admin mengelola profil perusahaan"
  on public.profiles for all
  using (public.is_authorized_admin())
  with check (public.is_authorized_admin());

-- Kebijakan services: publik membaca layanan yang diterbitkan
create policy "Publik membaca layanan aktif"
  on public.services for select
  using (is_published = true or public.is_authorized_admin());

create policy "Admin mengelola layanan"
  on public.services for all
  using (public.is_authorized_admin())
  with check (public.is_authorized_admin());

-- Kebijakan news: publik membaca berita yang diterbitkan
create policy "Publik membaca berita terbit"
  on public.news for select
  using (is_published = true or public.is_authorized_admin());

create policy "Admin mengelola berita"
  on public.news for all
  using (public.is_authorized_admin())
  with check (public.is_authorized_admin());

-- Kebijakan gallery: publik membaca galeri terbit
create policy "Publik membaca galeri terbit"
  on public.gallery for select
  using (is_published = true or public.is_authorized_admin());

create policy "Admin mengelola galeri"
  on public.gallery for all
  using (public.is_authorized_admin())
  with check (public.is_authorized_admin());

-- Kebijakan contacts: publik hanya boleh INSERT pesan baru; hanya admin membaca/mengelola
create policy "Publik mengirim pesan kontak"
  on public.contacts for insert
  with check (
    char_length(full_name) >= 2
    and char_length(message) >= 10
    and status = 'Baru'
  );

create policy "Admin mengelola pesan kontak"
  on public.contacts for select
  using (public.is_authorized_admin());

create policy "Admin memperbarui pesan kontak"
  on public.contacts for update
  using (public.is_authorized_admin())
  with check (public.is_authorized_admin());

create policy "Admin menghapus pesan kontak"
  on public.contacts for delete
  using (public.is_authorized_admin());

-- Kebijakan careers: publik membaca lowongan aktif
create policy "Publik membaca lowongan aktif"
  on public.careers for select
  using (is_active = true or public.is_authorized_admin());

create policy "Admin mengelola lowongan karier"
  on public.careers for all
  using (public.is_authorized_admin())
  with check (public.is_authorized_admin());
