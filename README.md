# PT. Sorong Energi Tbk. — Website Profil Perusahaan

Website profil perusahaan berbahasa Indonesia yang dilengkapi halaman publik korporat, formulir kontak tervalidasi, panel administrasi terautentikasi, skema database Supabase dengan Row Level Security (RLS), serta konfigurasi siap deployment ke Vercel.

> **Pemberitahuan Konten:** Seluruh identitas legal, alamat kantor, susunan pengurus, nomor kontak, lowongan, berita, dan deskripsi bisnis saat ini menggunakan **data placeholder yang belum diverifikasi**. Ganti seluruh konten contoh tersebut dengan dokumen resmi perusahaan sebelum peluncuran publik.

---

## Ringkasan Arsitektur

Aplikasi ini berjalan menggunakan **React 19 + Vite + TypeScript + Tailwind CSS v4 + React Router + Lucide React + `@supabase/supabase-js`**, dilengkapi migrasi SQL Supabase lengkap di `supabase/migrations/` serta konfigurasi Vercel (`vercel.json`).

**Catatan Transparansi Framework:** Lingkungan runtime ini menggunakan React + Vite (bukan Next.js App Router) agar pratinjau langsung dan proses build berjalan stabil tanpa merombak runtime platform. Skema database Supabase, pola autentikasi, RLS, serta variabel lingkungan (`NEXT_PUBLIC_*` dan `VITE_*`) telah didokumentasikan agar mudah dihubungkan atau diadaptasi apabila di kemudian hari dipindahkan ke Next.js App Router.

---

## Halaman & Fitur Utama

1. **Beranda (`/`)**: Hero dengan fotografi infrastruktur energi dan tajuk *"Energi untuk Masa Depan Indonesia"*, pengantar perusahaan, ringkasan lini bisnis asimetris, nilai kerja, keberlanjutan, dan berita terkini.
2. **Tentang Kami (`/about`)**: Profil singkat, sejarah, visi & misi, nilai perusahaan, dan bagan struktur organisasi.
3. **Bisnis Kami (`/business`)**: 5 lini layanan (Operasi Energi, Infrastruktur Energi, Pembangkitan Listrik, Distribusi Energi, Layanan Pendukung) dengan filter kategori dan galeri dokumentasi.
4. **Tata Kelola (`/governance`)**: Prinsip GCG, susunan Dewan Komisaris & Direksi `[Placeholder]`, serta daftar kerangka kebijakan transparansi.
5. **Berita (`/news` & `/news/:slug`)**: Daftar berita, filter kategori, pencarian langsung, halaman detail artikel dinamis, serta penanganan 404.
6. **Karier (`/careers` & `/careers/:slug`)**: Pengantar karier, filter tipe pekerjaan, daftar lowongan, halaman detail, dan tautan pengiriman lamaran email.
7. **Kontak (`/contact`)**: Informasi kantor `[Placeholder]`, formulir kontak tervalidasi (menyimpan ke Supabase atau penyimpanan browser lokal saat mode pratinjau), serta placeholder peta lokasi.
8. **Panel Admin (`/admin`)**:
   - Autentikasi Supabase Auth + verifikasi otorisasi tabel `admin_users` aktif saat Supabase dikonfigurasi.
   - Mode Pratinjau Lokal (sesi sementara di memori browser) saat kredensial Supabase belum diisi.
   - Ringkasan statistik konten berdasarkan jumlah data aktual.
   - CRUD Berita, Galeri, Lowongan Karier, penyuntingan Profil Perusahaan, serta pengelolaan status & penghapusan Pesan Kontak.

---

## 1. Instalasi Lokal

```bash
npm install
cp .env.example .env
npm run dev
```

Isi file `.env` untuk mengaktifkan koneksi Supabase langsung:

```env
VITE_SUPABASE_URL=https://PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
```

> Jangan pernah memasukkan `SUPABASE_SERVICE_ROLE_KEY` ke variabel frontend (`VITE_*` atau `NEXT_PUBLIC_*`).

---

## 2. Konfigurasi Supabase

1. Buat proyek baru di [Supabase](https://supabase.com) (kompatibel dengan free tier).
2. Buka menu **SQL Editor** dan jalankan:
   - `supabase/migrations/001_initial_schema.sql` (membuat 7 tabel: `admin_users`, `profiles`, `services`, `news`, `gallery`, `contacts`, `careers`, lengkap dengan primary key, foreign key, indeks, trigger `updated_at`, fungsi `is_authorized_admin()`, dan kebijakan RLS ketat).
   - `supabase/seed.sql` (opsional, untuk memuat data contoh awal yang ditandai `[Placeholder]`).
3. Buat akun pengguna pertama di **Authentication → Users**.
4. Daftarkan UUID pengguna tersebut sebagai administrator aktif di SQL Editor:

```sql
insert into public.admin_users (user_id, email, full_name, role, is_active)
values (
  'UUID-PENGGUNA-DARI-AUTH-USERS',
  'admin@domainresmi.co.id',
  'Administrator Utama',
  'super_admin',
  true
);
```

---

## 3. Pengaturan GitHub

```bash
git init
git add .
git commit -m "feat: initial corporate profile website PT. Sorong Energi Tbk."
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```

Pastikan file `.env` tidak ikut ter-commit (sudah dikecualikan oleh `.gitignore`).

---

## 4. Deployment ke Vercel

1. Impor repositori GitHub ke [Vercel](https://vercel.com).
2. Vercel akan membaca `vercel.json` secara otomatis (`buildCommand: npm run build`, `outputDirectory: dist`, SPA rewrite ke `/index.html`).
3. Tambahkan Environment Variables di menu **Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Klik **Deploy**.

---

## 5. Keterbatasan yang Diketahui (Known Limitations)

1. **Data Placeholder:** Seluruh informasi identitas, sejarah, alamat, nomor telepon, nama pengurus, kebijakan, lowongan, dan berita bersifat contoh dan belum diverifikasi secara resmi.
2. **Koneksi Supabase Live:** Kredensial Supabase belum dikonfigurasi pada lingkungan pratinjau ini sehingga aplikasi otomatis berjalan di **Mode Pratinjau Lokal** (`localStorage` untuk data contoh dan sesi admin sementara di memori React).
3. **Runtime Vite vs Next.js:** Proyek ini dibangun dengan React + Vite + React Router sesuai lingkungan runtime aktif, bukan Next.js App Router.
4. **Peta Lokasi:** Halaman Kontak menampilkan placeholder peta hingga koordinat resmi kantor tersedia.
5. **Unggah Berkas Gambar:** Form galeri dan berita di Panel Admin saat ini menerima URL gambar (`https://` atau jalur lokal `/src/assets/images/...`). Integrasi Supabase Storage bucket dapat ditambahkan setelah proyek Supabase aktif.
6. **Validasi End-to-End Supabase:** Pengujian login Supabase Auth dan RLS secara langsung di server Supabase belum dijalankan karena belum ada kredensial proyek Supabase yang disediakan.
