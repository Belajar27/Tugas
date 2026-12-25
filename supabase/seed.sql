-- =============================================================================
-- PT. Sorong Energi Tbk. — Data Contoh Awal (Placeholder — Belum Diverifikasi)
-- Jalankan setelah 001_initial_schema.sql.
-- PENTING: Seluruh data di bawah ini adalah contoh awal dan WAJIB diganti
-- dengan informasi resmi perusahaan yang telah diverifikasi.
-- =============================================================================

insert into public.profiles (section_key, title, subtitle, content, is_placeholder)
values
  (
    'hero',
    'Energi untuk Masa Depan Indonesia',
    'PT. Sorong Energi Tbk. — [Profil Contoh Belum Diverifikasi]',
    'Menyajikan kerangka situs profil perusahaan untuk menampilkan arah bisnis, tata kelola, program keberlanjutan, serta keterbukaan informasi setelah data resmi perusahaan diverifikasi.',
    true
  ),
  (
    'company_intro',
    'Profil Singkat Perusahaan',
    'Ringkasan Organisasi [Placeholder]',
    'Teks ini merupakan placeholder profil perusahaan PT. Sorong Energi Tbk. Silakan perbarui melalui panel admin atau Supabase setelah dokumen resmi, izin usaha, status pencatatan, dan ruang lingkup operasi diverifikasi.',
    true
  ),
  (
    'history',
    'Sejarah Perusahaan',
    'Lini Masa [Placeholder — Perlu Verifikasi]',
    'Bagian ini disediakan untuk mencatat tonggak pendirian, pengembangan infrastruktur, dan pencapaian penting perusahaan secara kronologis berdasarkan dokumen akta dan laporan resmi.',
    true
  ),
  (
    'vision',
    'Visi',
    'Arah Jangka Panjang [Placeholder]',
    'Menjadi perusahaan penyedia layanan dan infrastruktur energi yang andal, efisien, dan berkelanjutan bagi pembangunan wilayah serta ketahanan energi nasional. [Rumusan contoh — perlu persetujuan resmi manajemen].',
    true
  ),
  (
    'mission',
    'Misi',
    'Komitmen Strategis [Placeholder]',
    E'1. Menjaga keandalan layanan operasional dan standar keselamatan kerja yang terukur.\n2. Mengembangkan infrastruktur energi dengan memperhatikan efisiensi dan dampak lingkungan.\n3. Menerapkan prinsip tata kelola perusahaan yang transparan dan akuntabel.\n4. Membangun kemitraan jangka panjang bersama pemangku kepentingan dan masyarakat lokal.',
    true
  )
on conflict (section_key) do nothing;

insert into public.services (slug, code, title, category, summary, description, sort_order, is_published, is_placeholder)
values
  (
    'operasi-energi',
    '01',
    'Operasi Energi',
    'Operasi Energi',
    'Kerangka informasi pengelolaan operasi energi terpadu dan pemantauan keandalan sistem. [Placeholder]',
    'Deskripsi ini bersifat contoh untuk menjelaskan lini operasi energi perusahaan. Detail teknis, kapasitas terpasang, lokasi fasilitas, serta izin operasional wajib diperbarui berdasarkan data resmi yang telah diverifikasi.',
    1, true, true
  ),
  (
    'infrastruktur-energi',
    '02',
    'Infrastruktur Energi',
    'Infrastruktur Energi',
    'Pengembangan dan pemeliharaan jaringan serta fasilitas pendukung energi wilayah. [Placeholder]',
    'Bagian ini disiapkan untuk merinci proyek pembangunan, modernisasi, dan pemeliharaan infrastruktur energi termasuk ruang lingkup rekayasa dan standar keselamatan kerja.',
    2, true, true
  ),
  (
    'pembangkitan-listrik',
    '03',
    'Pembangkitan Listrik',
    'Pembangkitan Listrik',
    'Gambaran umum portofolio pembangkitan listrik dan transisi menuju energi yang lebih bersih. [Placeholder]',
    'Silakan lengkapi informasi bauran energi, jenis pembangkit, kapasitas resmi, serta dokumen kepatuhan lingkungan sesuai laporan resmi perusahaan.',
    3, true, true
  ),
  (
    'distribusi-energi',
    '04',
    'Distribusi Energi',
    'Distribusi Energi',
    'Informasi layanan penyimpanan, penyaluran, dan pengelolaan rantai pasok energi. [Placeholder]',
    'Konten ini merupakan placeholder untuk menjabarkan cakupan wilayah distribusi, armada logistik, fasilitas penyimpanan, dan prosedur keselamatan distribusi.',
    4, true, true
  ),
  (
    'layanan-pendukung',
    '05',
    'Layanan Pendukung',
    'Layanan Pendukung',
    'Dukungan teknis, pemeliharaan berkala, konsultasi efisiensi, dan layanan keselamatan industri. [Placeholder]',
    'Perbarui bagian ini dengan daftar layanan teknis pendukung resmi yang disediakan bagi mitra industri maupun instansi.',
    5, true, true
  )
on conflict (slug) do nothing;

insert into public.news (slug, title, category, excerpt, content, author_name, published_at, is_published, is_placeholder)
values
  (
    'contoh-pembaruan-portal-informasi-perusahaan',
    '[Contoh] Pembaruan Portal Informasi Publik Perusahaan',
    'Perusahaan',
    'Artikel contoh untuk menguji tampilan daftar dan halaman detail berita pada portal profil perusahaan.',
    E'Ini adalah artikel contoh (placeholder) yang disiapkan guna memastikan fitur kategori, pencarian, dan halaman detail berita berfungsi dengan baik.\n\nSeluruh tanggal, judul, dan isi berita dapat dikelola secara dinamis melalui Panel Admin setelah koneksi Supabase diaktifkan.',
    'Tim Komunikasi [Placeholder]',
    current_date - interval '2 days',
    true, true
  ),
  (
    'contoh-komitmen-keselamatan-dan-lingkungan',
    '[Contoh] Penguatan Standar Keselamatan Kerja dan Lingkungan',
    'Keberlanjutan',
    'Kerangka rilis berita terkait program K3, efisiensi energi, dan pengelolaan lingkungan operasional.',
    E'Konten ini merupakan teks sementara untuk bagian berita keberlanjutan. Tidak ada klaim sertifikasi atau capaian resmi yang dipublikasikan sebelum dokumen pendukung diverifikasi.\n\nGanti artikel ini melalui dashboard administrasi dengan siaran pers resmi perusahaan.',
    'Tim Keberlanjutan [Placeholder]',
    current_date - interval '12 days',
    true, true
  )
on conflict (slug) do nothing;

insert into public.careers (slug, title, department, location, employment_type, level, deadline, summary, responsibilities, qualifications, is_active, is_placeholder)
values
  (
    'contoh-staf-teknik-energi',
    '[Contoh] Staf Teknik & Pemeliharaan',
    'Operasional & Teknik',
    'Sorong, Papua Barat Daya [Placeholder]',
    'Penuh Waktu',
    'Profesional',
    current_date + interval '45 days',
    'Lowongan contoh untuk memperlihatkan alur daftar lowongan dan halaman detail karier. Sesuaikan dengan kebutuhan rekrutmen resmi.',
    array['Melaksanakan inspeksi rutin sesuai prosedur keselamatan kerja [Placeholder]', 'Menyusun laporan pemeliharaan berkala dan koordinasi lintas tim [Placeholder]'],
    array['Pendidikan minimal S1/D4 Teknik atau bidang relevan [Placeholder]', 'Memahami dasar keselamatan dan kesehatan kerja (K3) [Placeholder]'],
    true, true
  )
on conflict (slug) do nothing;

-- Untuk mengaktifkan administrator pertama setelah pengguna mendaftar di Supabase Auth:
-- insert into public.admin_users (user_id, email, full_name, role, is_active)
-- values ('<UUID_DARI_AUTH_USERS>', 'admin@domainresmi.co.id', 'Administrator Utama', 'super_admin', true);
