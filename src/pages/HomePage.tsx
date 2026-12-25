import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCorporateData } from '../context/DataContext';
import { MEDIA_ASSETS, CORPORATE_VALUES } from '../lib/placeholderData';
import { formatIndonesianDate } from '../lib/validators';
import { SafeImage } from '../components/SafeImage';
import { PlaceholderNotice } from '../components/PlaceholderNotice';

export function HomePage() {
  const { dataset, loading } = useCorporateData();

  const heroProfile = dataset.profiles.find((p) => p.section_key === 'hero');
  const introProfile = dataset.profiles.find((p) => p.section_key === 'company_intro');
  const services = dataset.services.filter((s) => s.is_published).slice(0, 5);
  const latestNews = dataset.news.filter((n) => n.is_published).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#0B1F46] text-white min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden">
        <SafeImage
          src={MEDIA_ASSETS.heroCoastal}
          alt="Ilustrasi fasilitas infrastruktur energi pesisir modern saat matahari terbenam"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1F46]/92 via-[#0B1F46]/72 to-[#0B1F46]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/80 via-transparent to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F59E0B] tracking-wide mb-4">
              PT. Sorong Energi Tbk.
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-white">
              {heroProfile?.title || 'Energi untuk Masa Depan Indonesia'}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-100/90 leading-relaxed max-w-xl">
              {heroProfile?.content ||
                'Kerangka portal perusahaan untuk menyampaikan arah bisnis, infrastruktur energi, tata kelola, serta keterbukaan informasi setelah seluruh data resmi diverifikasi.'}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                to="/business"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1F46] bg-[#F59E0B] hover:bg-amber-400 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Jelajahi Bisnis Kami
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#F59E0B] transition-colors underline underline-offset-4 decoration-white/40 hover:decoration-[#F59E0B] whitespace-nowrap shrink-0"
              >
                Pelajari Profil Perusahaan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#0866D9] mb-3">
                Pengantar Perusahaan
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
                {introProfile?.title || 'Mengenal PT. Sorong Energi Tbk.'}
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-[62ch]">
                {introProfile?.content}
              </p>
              <div className="mt-7">
                <PlaceholderNotice message="Informasi identitas resmi, status pencatatan publik, alamat, izin usaha, dan laporan keuangan belum dicantumkan sebelum diverifikasi secara resmi." />
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866D9] hover:text-[#0B1F46] transition-colors"
                >
                  Selengkapnya tentang perusahaan
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden bg-[#F3F7FC]">
                <SafeImage
                  src={MEDIA_ASSETS.powerGeneration}
                  alt="Ilustrasi ruang pembangkitan dan infrastruktur teknik modern"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Grounded structural overview row (module structure, no fabricated financials) */}
          <div className="mt-16 pt-12 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-3xl font-bold text-[#0B1F46] tabular-nums">
                {String(dataset.services.filter((s) => s.is_published).length).padStart(2, '0')}
              </p>
              <p className="mt-1.5 text-sm text-slate-600">Lini Layanan Energi</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#0B1F46] tabular-nums">
                {String(CORPORATE_VALUES.length).padStart(2, '0')}
              </p>
              <p className="mt-1.5 text-sm text-slate-600">Prinsip Nilai Kerja</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#0B1F46] tabular-nums">
                {String(dataset.news.filter((n) => n.is_published).length).padStart(2, '0')}
              </p>
              <p className="mt-1.5 text-sm text-slate-600">Artikel Informasi Publik</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#0B1F46] tabular-nums">
                {String(dataset.careers.filter((c) => c.is_active).length).padStart(2, '0')}
              </p>
              <p className="mt-1.5 text-sm text-slate-600">Posisi Karier Contoh</p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Overview — Asymmetric Bento Layout */}
      <section className="py-20 lg:py-24 bg-[#F3F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#0866D9] mb-3">Bidang Usaha</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
                Fokus Operasi & Layanan Energi
              </h2>
            </div>
            <Link
              to="/business"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F46] hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0"
            >
              Lihat seluruh lini bisnis
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <article
                key={service.id}
                className={`bg-white rounded-xl border border-slate-200/90 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${
                  index === 0 ? 'lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                <div
                  className={`bg-slate-100 shrink-0 ${
                    index === 0 ? 'lg:w-1/2 aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={service.image_url}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-xs font-mono font-medium text-[#0866D9] tabular-nums mb-2">
                      {service.code} · {service.category}
                    </p>
                    <h3 className="text-xl font-bold text-[#0B1F46]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      to={`/business?kategori=${encodeURIComponent(service.category)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0B1F46] transition-colors"
                    >
                      Tinjau detail
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Company Strengths */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#0866D9] mb-3">Keunggulan & Nilai</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
              Landasan Kerja yang Terukur dan Bertanggung Jawab
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Empat prinsip kerangka kerja berikut disiapkan sebagai contoh nilai korporat dan
              dapat disesuaikan melalui pembaruan dokumen resmi perusahaan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {CORPORATE_VALUES.map((item) => (
              <div
                key={item.code}
                className="pt-6 border-t border-slate-200 flex flex-col gap-2"
              >
                <span className="text-xs font-mono text-[#0866D9] tabular-nums">
                  {item.code}
                </span>
                <h3 className="text-xl font-bold text-[#0B1F46]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-[54ch]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="bg-[#0B1F46] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[340px]">
            <SafeImage
              src={MEDIA_ASSETS.sustainabilityCoastal}
              alt="Ilustrasi integrasi energi terbarukan di kawasan pesisir Indonesia timur"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-16 py-16 lg:py-24 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#F59E0B] mb-3">
              Keberlanjutan & Lingkungan
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Menyelaraskan Keandalan Energi dengan Tanggung Jawab Lingkungan
            </h2>
            <p className="mt-5 text-base text-slate-200/90 leading-relaxed max-w-[54ch]">
              Bagian ini dirancang untuk memaparkan komitmen pengelolaan lingkungan, program
              efisiensi energi, keselamatan kerja (K3), serta kontribusi sosial masyarakat
              setelah laporan resmi perusahaan diterbitkan.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              <Link
                to="/governance"
                className="inline-flex items-center gap-2 px-5 py-3 font-semibold text-[#0B1F46] bg-white hover:bg-[#F3F7FC] rounded-md transition-colors"
              >
                Pelajari Tata Kelola
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/news?kategori=Keberlanjutan"
                className="inline-flex items-center gap-2 py-3 font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors"
              >
                Berita keberlanjutan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#0866D9] mb-3">Berita Terkini</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
                Informasi & Publikasi Terbaru
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F46] hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0"
            >
              Semua berita
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="animate-pulse">
                  <div className="aspect-[4/3] bg-slate-200 rounded-xl" />
                  <div className="mt-4 h-4 bg-slate-200 rounded w-1/2" />
                  <div className="mt-3 h-6 bg-slate-200 rounded w-5/6" />
                  <div className="mt-2 h-4 bg-slate-200 rounded w-full" />
                </div>
              ))}
            </div>
          ) : latestNews.length === 0 ? (
            <div className="p-10 rounded-xl bg-[#F3F7FC] border border-slate-200 text-center text-sm text-slate-600">
              Belum ada berita yang diterbitkan saat ini.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestNews.map((article) => (
                <article key={article.id} className="group flex flex-col">
                  <Link
                    to={`/news/${article.slug}`}
                    className="block aspect-[4/3] rounded-xl overflow-hidden bg-[#F3F7FC]"
                  >
                    <SafeImage
                      src={article.featured_image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#0866D9]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.published_at} className="tabular-nums">
                      {formatIndonesianDate(article.published_at)}
                    </time>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0B1F46] group-hover:text-[#0866D9] transition-colors leading-snug">
                    <Link to={`/news/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Callout */}
      <section className="py-16 bg-[#F3F7FC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0B1F46]">
              Butuh Informasi Lebih Lanjut?
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-xl">
              Sampaikan pertanyaan umum, peluang kerja sama, atau permintaan informasi resmi
              melalui formulir kontak perusahaan.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Buka Formulir Kontak
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
