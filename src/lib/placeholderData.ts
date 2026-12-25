import type { CorporateDataset } from '../types/database';

export const MEDIA_ASSETS = {
  heroCoastal: '/src/assets/images/hero_sorong_energy_1798174460634.jpg',
  powerGeneration: '/src/assets/images/business_power_generation_1798174462123.jpg',
  solarGrid: '/src/assets/images/business_solar_grid_1798174461963.jpg',
  distributionPort: '/src/assets/images/business_distribution_port_1798174462604.jpg',
  sustainabilityCoastal: '/src/assets/images/sustainability_coastal_1798174462030.jpg',
} as const;

export const INITIAL_CORPORATE_DATA: CorporateDataset = {
  profiles: [
    {
      id: 'prof-hero',
      section_key: 'hero',
      title: 'Energi untuk Masa Depan Indonesia',
      subtitle: 'PT. Sorong Energi Tbk. · Informasi Korporat [Placeholder]',
      content:
        'Kerangka portal perusahaan untuk menyampaikan arah bisnis, infrastruktur energi, tata kelola, serta keterbukaan informasi setelah seluruh data resmi diverifikasi.',
      is_placeholder: true,
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'prof-intro',
      section_key: 'company_intro',
      title: 'Mengenal PT. Sorong Energi Tbk.',
      subtitle: 'Profil Singkat Perusahaan [Placeholder — Belum Diverifikasi]',
      content:
        'PT. Sorong Energi Tbk. [Nama entitas dan status badan hukum wajib diverifikasi terhadap dokumen resmi]. Halaman ini disusun sebagai struktur informasi korporat yang siap diisi dengan profil resmi, cakupan operasi, izin usaha, dan laporan perusahaan.',
      is_placeholder: true,
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'prof-history',
      section_key: 'history',
      title: 'Sejarah & Perjalanan Perusahaan',
      subtitle: 'Kronologi Resmi [Placeholder — Perlu Verifikasi]',
      content:
        'Bagian ini disediakan untuk mendokumentasikan akta pendirian, fase pengembangan fasilitas, perubahan struktur kepemilikan, serta pencapaian strategis berdasarkan arsip resmi perusahaan.',
      is_placeholder: true,
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'prof-vision',
      section_key: 'vision',
      title: 'Visi',
      subtitle: 'Arah Jangka Panjang [Contoh Placeholder]',
      content:
        'Menjadi penyedia layanan dan infrastruktur energi yang andal, efisien, serta mendukung pembangunan ekonomi berkelanjutan di kawasan timur Indonesia dan nasional.',
      is_placeholder: true,
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'prof-mission',
      section_key: 'mission',
      title: 'Misi',
      subtitle: 'Komitmen Operasional [Contoh Placeholder]',
      content:
        'Menjalankan operasi energi secara aman, efisien, dan patuh terhadap regulasi.\nMengembangkan infrastruktur dan layanan pendukung yang berorientasi pada keandalan jangka panjang.\nMenerapkan prinsip tata kelola perusahaan yang transparan, akuntabel, dan berintegritas.\nBerkolaborasi dengan pemangku kepentingan dan masyarakat lokal dalam mendorong transisi energi bertanggung jawab.',
      is_placeholder: true,
      updated_at: '2026-12-20T08:00:00Z',
    },
  ],
  services: [
    {
      id: 'srv-01',
      slug: 'operasi-energi',
      code: '01',
      title: 'Operasi Energi',
      category: 'Operasi Energi',
      summary:
        'Kerangka pengelolaan operasional fasilitas energi, pemantauan keandalan sistem, dan disiplin keselamatan kerja. [Placeholder]',
      description:
        'Bagian ini disiapkan untuk menjelaskan lini operasi energi resmi perusahaan. Seluruh kapasitas operasional, cakupan aset, jam operasi, dan izin teknis wajib diisi ulang berdasarkan data yang telah diverifikasi.',
      image_url: MEDIA_ASSETS.powerGeneration,
      sort_order: 1,
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-01T08:00:00Z',
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'srv-02',
      slug: 'infrastruktur-energi',
      code: '02',
      title: 'Infrastruktur Energi',
      category: 'Infrastruktur Energi',
      summary:
        'Perencanaan, pembangunan, dan penguatan sarana pendukung energi terintegrasi bagi kawasan industri dan wilayah. [Placeholder]',
      description:
        'Deskripsi contoh ini memaparkan struktur informasi infrastruktur energi. Silakan tambahkan detail proyek, lokasi yang telah mendapat persetujuan resmi, serta spesifikasi teknis melalui panel admin.',
      image_url: MEDIA_ASSETS.heroCoastal,
      sort_order: 2,
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-01T08:00:00Z',
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'srv-03',
      slug: 'pembangkitan-listrik',
      code: '03',
      title: 'Pembangkitan Listrik',
      category: 'Pembangkitan Listrik',
      summary:
        'Pengelolaan unit pembangkitan listrik dengan perhatian pada efisiensi termal dan potensi energi terbarukan. [Placeholder]',
      description:
        'Informasi mengenai jenis pembangkit, kapasitas terpasang (MW), bauran energi, dan kepatuhan lingkungan merupakan data sensitif korporat yang harus dilengkapi dari dokumen teknis resmi.',
      image_url: MEDIA_ASSETS.solarGrid,
      sort_order: 3,
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-01T08:00:00Z',
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'srv-04',
      slug: 'distribusi-energi',
      code: '04',
      title: 'Distribusi Energi',
      category: 'Distribusi Energi',
      summary:
        'Sistem penyimpanan, logistik maritim, dan penyaluran energi terukur guna menjaga kesinambungan pasokan. [Placeholder]',
      description:
        'Konten ini berfungsi sebagai templat penjelasan distribusi dan rantai pasok energi. Ganti dengan rincian wilayah layanan, terminal resmi, serta standar penanganan bahan energi perusahaan.',
      image_url: MEDIA_ASSETS.distributionPort,
      sort_order: 4,
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-01T08:00:00Z',
      updated_at: '2026-12-20T08:00:00Z',
    },
    {
      id: 'srv-05',
      slug: 'layanan-pendukung',
      code: '05',
      title: 'Layanan Pendukung',
      category: 'Layanan Pendukung',
      summary:
        'Dukungan rekayasa, pemeliharaan preventif, inspeksi keselamatan industri, dan efisiensi operasional. [Placeholder]',
      description:
        'Menyediakan slot informasi bagi layanan teknis tambahan seperti pemeliharaan berkala, audit efisiensi energi internal, dan dukungan pengadaan peralatan industri.',
      image_url: MEDIA_ASSETS.sustainabilityCoastal,
      sort_order: 5,
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-01T08:00:00Z',
      updated_at: '2026-12-20T08:00:00Z',
    },
  ],
  news: [
    {
      id: 'news-01',
      slug: 'pembaruan-portal-informasi-perusahaan',
      title: '[Contoh] Pembaruan Portal Informasi Publik Perusahaan',
      category: 'Perusahaan',
      excerpt:
        'Kerangka portal digital disiapkan untuk mendukung keterbukaan informasi, dokumentasi kegiatan, dan komunikasi pemangku kepentingan.',
      content:
        'Artikel ini adalah konten contoh (placeholder) yang ditampilkan untuk memperlihatkan struktur halaman detail berita PT. Sorong Energi Tbk.\n\nSeluruh berita resmi, siaran pers, dan pengumuman korporat dapat diterbitkan, diperbarui, atau diarsipkan langsung melalui panel administrasi yang terhubung dengan Supabase.\n\nSebelum peluncuran publik, pastikan setiap artikel yang ditandai placeholder telah diganti dengan informasi resmi yang telah ditinjau oleh unit komunikasi perusahaan.',
      featured_image: MEDIA_ASSETS.heroCoastal,
      author_name: 'Redaksi Korporat [Placeholder]',
      published_at: '2026-12-18',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-18T09:00:00Z',
      updated_at: '2026-12-18T09:00:00Z',
    },
    {
      id: 'news-02',
      slug: 'standar-keselamatan-dan-efisiensi-energi',
      title: '[Contoh] Kerangka Penguatan Keselamatan Kerja & Efisiensi Energi',
      category: 'Keberlanjutan',
      excerpt:
        'Gambaran format publikasi program keberlanjutan, pengelolaan lingkungan, dan keselamatan kerja pada lini operasional energi.',
      content:
        'Halaman ini menyajikan contoh artikel kategori Keberlanjutan. Tidak ada klaim angka emisi, penghargaan, atau sertifikasi lingkungan yang dicantumkan tanpa bukti resmi.\n\nSetelah laporan keberlanjutan tahunan tersedia, administrator dapat memperbarui isi artikel ini serta menambahkan dokumentasi visual pada menu Galeri.',
      featured_image: MEDIA_ASSETS.sustainabilityCoastal,
      author_name: 'Unit Keberlanjutan [Placeholder]',
      published_at: '2026-12-10',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-10T09:00:00Z',
      updated_at: '2026-12-10T09:00:00Z',
    },
    {
      id: 'news-03',
      slug: 'modernisasi-infrastruktur-distribusi-energi',
      title: '[Contoh] Kesiapan Dokumentasi Infrastruktur Distribusi Energi',
      category: 'Operasional',
      excerpt:
        'Contoh liputan teknis mengenai tata kelola pemeliharaan sarana penyimpanan dan jaringan penyaluran energi.',
      content:
        'Berita ini dibuat sebagai ilustrasi konten kategori Operasional. Informasi mengenai lokasi fasilitas, jadwal pemeliharaan, atau nilai investasi hanya boleh diisi berdasarkan rilis resmi perusahaan.\n\nFitur pencarian dan penyaringan kategori pada halaman Berita telah terhubung dengan skema database Supabase.',
      featured_image: MEDIA_ASSETS.distributionPort,
      author_name: 'Unit Operasional [Placeholder]',
      published_at: '2026-11-28',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-11-28T09:00:00Z',
      updated_at: '2026-11-28T09:00:00Z',
    },
    {
      id: 'news-04',
      slug: 'transparansi-dan-kebijakan-tata-kelola',
      title: '[Contoh] Publikasi Kerangka Kebijakan Tata Kelola Perusahaan',
      category: 'Tata Kelola',
      excerpt:
        'Penyediaan ruang dokumen kebijakan, kode etik, dan saluran pelaporan guna mendukung prinsip tata kelola yang baik.',
      content:
        'Artikel contoh ini mengilustrasikan cara publikasi kebijakan dan dokumen tata kelola perusahaan.\n\nRincian susunan Dewan Komisaris, Direksi, serta piagam komite dapat ditambahkan ke halaman Tata Kelola setelah ditetapkan dan diverifikasi secara resmi.',
      featured_image: MEDIA_ASSETS.solarGrid,
      author_name: 'Sekretaris Perusahaan [Placeholder]',
      published_at: '2026-11-14',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-11-14T09:00:00Z',
      updated_at: '2026-11-14T09:00:00Z',
    },
  ],
  gallery: [
    {
      id: 'gal-01',
      title: 'Ilustrasi Kawasan Energi Pesisir',
      category: 'Infrastruktur',
      caption: 'Foto konseptual untuk tampilan hero dan galeri fasilitas energi pesisir [Placeholder].',
      image_url: MEDIA_ASSETS.heroCoastal,
      taken_at: '2026-12-01',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-12-01T08:00:00Z',
      updated_at: '2026-12-01T08:00:00Z',
    },
    {
      id: 'gal-02',
      title: 'Ilustrasi Ruang Pembangkitan Listrik',
      category: 'Operasional',
      caption: 'Visual konseptual ruang turbin dan sistem pembangkitan [Placeholder].',
      image_url: MEDIA_ASSETS.powerGeneration,
      taken_at: '2026-11-24',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-11-24T08:00:00Z',
      updated_at: '2026-11-24T08:00:00Z',
    },
    {
      id: 'gal-03',
      title: 'Ilustrasi Panel Surya & Gardu Induk',
      category: 'Energi Terbarukan',
      caption: 'Visual konseptual integrasi energi surya dengan jaringan distribusi [Placeholder].',
      image_url: MEDIA_ASSETS.solarGrid,
      taken_at: '2026-11-15',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-11-15T08:00:00Z',
      updated_at: '2026-11-15T08:00:00Z',
    },
    {
      id: 'gal-04',
      title: 'Ilustrasi Terminal Distribusi Energi',
      category: 'Distribusi',
      caption: 'Visual konseptual fasilitas tangki penyimpanan dan jaringan perpipaan [Placeholder].',
      image_url: MEDIA_ASSETS.distributionPort,
      taken_at: '2026-11-05',
      is_published: true,
      is_placeholder: true,
      created_at: '2026-11-05T08:00:00Z',
      updated_at: '2026-11-05T08:00:00Z',
    },
  ],
  careers: [
    {
      id: 'car-01',
      slug: 'staf-teknik-dan-pemeliharaan',
      title: '[Contoh] Staf Teknik & Pemeliharaan',
      department: 'Operasional & Teknik',
      location: 'Sorong, Papua Barat Daya [Placeholder]',
      employment_type: 'Penuh Waktu',
      level: 'Profesional',
      deadline: '2027-02-28',
      summary:
        'Posisi contoh untuk mendukung inspeksi, pemeliharaan preventif, dan pencatatan keandalan fasilitas energi. Silakan ganti dengan lowongan resmi.',
      responsibilities: [
        'Menjalankan pemeriksaan berkala terhadap perangkat dan jaringan sesuai SOP [Placeholder].',
        'Mendokumentasikan temuan teknis dan jadwal pemeliharaan preventif [Placeholder].',
        'Berkoordinasi dengan tim keselamatan kerja untuk memastikan kepatuhan K3 [Placeholder].',
      ],
      qualifications: [
        'Lulusan S1/D4 Teknik Elektro, Teknik Mesin, atau bidang relevan [Placeholder].',
        'Memahami prinsip dasar keselamatan industri dan dokumentasi teknis [Placeholder].',
        'Mampu bekerja secara kolaboratif dalam tim operasional [Placeholder].',
      ],
      application_email: 'karier@contoh-sorongenergi.example',
      is_active: true,
      is_placeholder: true,
      created_at: '2026-12-05T08:00:00Z',
      updated_at: '2026-12-05T08:00:00Z',
    },
    {
      id: 'car-02',
      slug: 'analis-keberlanjutan-dan-k3',
      title: '[Contoh] Analis Keberlanjutan & K3',
      department: 'HSSE & Keberlanjutan',
      location: 'Sorong, Papua Barat Daya [Placeholder]',
      employment_type: 'Penuh Waktu',
      level: 'Madya',
      deadline: '2027-03-15',
      summary:
        'Lowongan contoh untuk mendukung pemantauan aspek keselamatan kerja, lingkungan, serta penyusunan laporan keberlanjutan internal.',
      responsibilities: [
        'Menyusun rekapitulasi pemantauan lingkungan dan keselamatan berkala [Placeholder].',
        'Membantu pelaksanaan sosialisasi budaya keselamatan bagi seluruh unit kerja [Placeholder].',
        'Menyiapkan bahan pelaporan kepatuhan terhadap regulasi yang berlaku [Placeholder].',
      ],
      qualifications: [
        'Pendidikan minimal S1 Teknik Lingkungan, K3, atau disiplin ilmu terkait [Placeholder].',
        'Teliti dalam pengolahan data serta penulisan laporan formal Bahasa Indonesia [Placeholder].',
      ],
      application_email: 'karier@contoh-sorongenergi.example',
      is_active: true,
      is_placeholder: true,
      created_at: '2026-12-08T08:00:00Z',
      updated_at: '2026-12-08T08:00:00Z',
    },
    {
      id: 'car-03',
      slug: 'staf-sekretaris-perusahaan-dan-kepatuhan',
      title: '[Contoh] Staf Sekretaris Perusahaan & Kepatuhan',
      department: 'Tata Kelola & Hukum',
      location: 'Hibrida / Sorong [Placeholder]',
      employment_type: 'Kontrak',
      level: 'Awal–Menengah',
      deadline: '2027-02-15',
      summary:
        'Posisi contoh untuk membantu administrasi dokumentasi tata kelola, korespondensi korporat, dan keterbukaan informasi.',
      responsibilities: [
        'Mengelola arsip rapat, dokumen kebijakan, dan kalender kepatuhan internal [Placeholder].',
        'Menyusun draf surat-menyurat dan pengumuman resmi perusahaan [Placeholder].',
      ],
      qualifications: [
        'Pendidikan minimal S1 Hukum, Manajemen, atau Ilmu Komunikasi [Placeholder].',
        'Menguasai penulisan dokumen korporat yang rapi dan terstruktur [Placeholder].',
      ],
      application_email: 'karier@contoh-sorongenergi.example',
      is_active: true,
      is_placeholder: true,
      created_at: '2026-12-12T08:00:00Z',
      updated_at: '2026-12-12T08:00:00Z',
    },
  ],
  contacts: [
    {
      id: 'msg-01',
      full_name: 'Pengirim Contoh [Placeholder]',
      email: 'pengirim@contoh.example',
      phone: '+62 000-0000-0000',
      company: 'Instansi Contoh',
      subject: 'Pertanyaan Umum Kerangka Informasi',
      message:
        'Ini adalah pesan contoh untuk memperlihatkan daftar pesan masuk di halaman Panel Admin. Pesan baru dari formulir Kontak publik akan muncul di sini.',
      status: 'Baru',
      admin_notes: null,
      created_at: '2026-12-21T10:30:00Z',
      updated_at: '2026-12-21T10:30:00Z',
    },
  ],
};

export const CORPORATE_VALUES = [
  {
    code: '01',
    title: 'Integritas',
    description:
      'Menjunjung tinggi kejujuran, kepatuhan hukum, serta etika kerja yang dapat dipertanggungjawabkan dalam setiap keputusan. [Contoh Nilai]',
  },
  {
    code: '02',
    title: 'Keselamatan',
    description:
      'Menempatkan keselamatan pekerja, mitra, dan lingkungan sekitar sebagai prioritas utama pada seluruh aktivitas operasional. [Contoh Nilai]',
  },
  {
    code: '03',
    title: 'Keandalan',
    description:
      'Berupaya menjaga mutu layanan, konsistensi operasional, serta ketepatan waktu secara terukur dan berkesinambungan. [Contoh Nilai]',
  },
  {
    code: '04',
    title: 'Kolaborasi',
    description:
      'Membangun komunikasi terbuka dan kemitraan yang saling menghormati bersama pemangku kepentingan serta komunitas setempat. [Contoh Nilai]',
  },
] as const;

export const GOVERNANCE_COMMITTEES = [
  {
    title: 'Dewan Komisaris',
    subtitle: 'Fungsi Pengawasan [Placeholder]',
    members: [
      { role: 'Komisaris Utama', name: 'Nama Komisaris Utama [Placeholder]', note: 'Perlu verifikasi akta resmi' },
      { role: 'Komisaris Independen', name: 'Nama Komisaris Independen [Placeholder]', note: 'Perlu verifikasi akta resmi' },
      { role: 'Komisaris', name: 'Nama Komisaris [Placeholder]', note: 'Perlu verifikasi akta resmi' },
    ],
  },
  {
    title: 'Direksi',
    subtitle: 'Fungsi Pengelolaan [Placeholder]',
    members: [
      { role: 'Direktur Utama', name: 'Nama Direktur Utama [Placeholder]', note: 'Perlu verifikasi akta resmi' },
      { role: 'Direktur Operasional', name: 'Nama Direktur Operasional [Placeholder]', note: 'Perlu verifikasi akta resmi' },
      { role: 'Direktur Keuangan & Umum', name: 'Nama Direktur Keuangan [Placeholder]', note: 'Perlu verifikasi akta resmi' },
    ],
  },
] as const;

export const TRANSPARENCY_POLICIES = [
  {
    code: '01',
    title: 'Pedoman Kode Etik Perusahaan',
    status: 'Templat Dokumen [Belum Diverifikasi]',
    description:
      'Kerangka standar perilaku bagi seluruh jajaran perusahaan, termasuk pencegahan benturan kepentingan dan perlindungan kerahasiaan informasi.',
  },
  {
    code: '02',
    title: 'Kebijakan Keterbukaan Informasi',
    status: 'Templat Dokumen [Belum Diverifikasi]',
    description:
      'Panduan penyampaian informasi korporat secara akurat, tepat waktu, dan mudah diakses oleh pemangku kepentingan.',
  },
  {
    code: '03',
    title: 'Kebijakan Keselamatan Kerja & Lingkungan',
    status: 'Templat Dokumen [Belum Diverifikasi]',
    description:
      'Prinsip pengelolaan risiko operasional, perlindungan lingkungan hidup, serta pelaporan insiden secara transparan.',
  },
  {
    code: '04',
    title: 'Saluran Pelaporan Pelanggaran',
    status: 'Templat Dokumen [Belum Diverifikasi]',
    description:
      'Prosedur pelaporan internal yang aman dan rahasia terkait dugaan pelanggaran etika atau kepatuhan. Tautan resmi dapat diaktifkan setelah sistem ditetapkan.',
  },
] as const;

export const OFFICE_CONTACT_INFO = {
  companyName: 'PT. Sorong Energi Tbk.',
  address: 'Jl. Contoh Alamat Kantor [Placeholder — Belum Diverifikasi], Kota Sorong, Papua Barat Daya',
  email: 'info@contoh-sorongenergi.example',
  phone: '+62 (000) 000-0000 [Placeholder]',
  hours: 'Senin – Jumat, 08.00 – 17.00 WIT [Placeholder]',
  note: 'Alamat, email, nomor telepon, dan jam layanan di atas merupakan data contoh sementara.',
} as const;
