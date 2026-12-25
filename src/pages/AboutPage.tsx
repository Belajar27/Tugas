import { useCorporateData } from '../context/DataContext';
import { CORPORATE_VALUES, MEDIA_ASSETS } from '../lib/placeholderData';
import { PageHeader } from '../components/PageHeader';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { dataset } = useCorporateData();

  const intro = dataset.profiles.find((p) => p.section_key === 'company_intro');
  const history = dataset.profiles.find((p) => p.section_key === 'history');
  const vision = dataset.profiles.find((p) => p.section_key === 'vision');
  const mission = dataset.profiles.find((p) => p.section_key === 'mission');
  const missionLines = (mission?.content || '').split('\n').filter(Boolean);

  return (
    <div>
      <PageHeader
        breadcrumbLabel="Tentang Kami"
        title="Profil Perusahaan"
        description="Gambaran umum, arah strategis, nilai kerja, dan kerangka struktur organisasi PT. Sorong Energi Tbk."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-20">
        <PlaceholderNotice />

        {/* Profile & History */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">
                {intro?.title || 'Profil Singkat Perusahaan'}
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                {intro?.content}
              </p>
            </div>
            <div className="pt-8 border-t border-slate-200">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">
                {history?.title || 'Sejarah Perusahaan'}
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                {history?.content}
              </p>
              <div className="mt-8 space-y-5">
                {[
                  { year: 'Fase 1', label: 'Pendirian & Legalitas [Placeholder]', desc: 'Isi dengan tanggal akta pendirian resmi dan nomor pengesahan setelah diverifikasi.' },
                  { year: 'Fase 2', label: 'Pengembangan Operasional [Placeholder]', desc: 'Isi dengan tonggak pembangunan fasilitas atau kerja sama utama yang terverifikasi.' },
                  { year: 'Fase 3', label: 'Transformasi & Keterbukaan [Placeholder]', desc: 'Isi dengan penguatan tata kelola dan rencana pengembangan jangka panjang resmi.' },
                ].map((item) => (
                  <div key={item.year} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 pt-4 border-t border-slate-100">
                    <div className="sm:col-span-3 text-sm font-mono font-semibold text-[#0866D9]">
                      {item.year}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-base font-semibold text-[#0B1F46]">{item.label}</h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3F7FC]">
              <SafeImage
                src={MEDIA_ASSETS.solarGrid}
                alt="Ilustrasi fasilitas energi surya dan gardu listrik"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Ilustrasi visual konseptual. Dokumentasi resmi dapat diperbarui melalui panel admin.
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 p-8 sm:p-10 rounded-xl bg-[#F3F7FC] border border-slate-200">
          <div>
            <p className="text-xs font-semibold text-[#0866D9] mb-2">
              {vision?.subtitle || 'Arah Jangka Panjang [Placeholder]'}
            </p>
            <h2 className="text-2xl font-bold text-[#0B1F46]">
              {vision?.title || 'Visi'}
            </h2>
            <p className="mt-4 text-base text-slate-700 leading-relaxed">
              {vision?.content}
            </p>
          </div>
          <div className="lg:pl-10 lg:border-l border-slate-200">
            <p className="text-xs font-semibold text-[#0866D9] mb-2">
              {mission?.subtitle || 'Komitmen Operasional [Placeholder]'}
            </p>
            <h2 className="text-2xl font-bold text-[#0B1F46]">
              {mission?.title || 'Misi'}
            </h2>
            <ol className="mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              {missionLines.map((line, index) => (
                <li key={index} className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-[#0866D9] mt-1 tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Core Values */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46] mb-10">
            Nilai-Nilai Perusahaan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORPORATE_VALUES.map((val) => (
              <div key={val.code} className="pt-5 border-t border-slate-200">
                <p className="text-xs font-mono text-[#0866D9] tabular-nums mb-2">{val.code}</p>
                <h3 className="text-lg font-bold text-[#0B1F46]">{val.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Organization Structure */}
        <section>
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">
              Struktur Organisasi
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Bagan kerangka organisasi di bawah ini bersifat placeholder dan wajib disesuaikan
              dengan struktur resmi perusahaan yang berlaku.
            </p>
          </div>

          <div className="p-8 rounded-xl border border-slate-200 bg-white overflow-x-auto">
            <div className="min-w-[640px] flex flex-col items-center gap-6">
              <div className="px-6 py-4 rounded-lg bg-[#0B1F46] text-white text-center min-w-[260px]">
                <p className="text-sm font-bold">Rapat Umum Pemegang Saham</p>
                <p className="text-xs text-slate-300 mt-1">Forum Tertinggi [Templat]</p>
              </div>
              <div className="w-px h-6 bg-slate-300" aria-hidden="true" />
              <div className="px-6 py-4 rounded-lg bg-[#F3F7FC] border border-slate-200 text-center min-w-[260px]">
                <p className="text-sm font-bold text-[#0B1F46]">Dewan Komisaris</p>
                <p className="text-xs text-slate-600 mt-1">Pengawasan & Nasihat [Placeholder]</p>
              </div>
              <div className="w-px h-6 bg-slate-300" aria-hidden="true" />
              <div className="px-6 py-4 rounded-lg bg-[#0866D9] text-white text-center min-w-[260px]">
                <p className="text-sm font-bold">Direktur Utama</p>
                <p className="text-xs text-blue-100 mt-1">Pengelolaan Operasional [Placeholder]</p>
              </div>
              <div className="w-3/4 h-px bg-slate-300" aria-hidden="true" />
              <div className="grid grid-cols-3 gap-6 w-full max-w-4xl">
                {[
                  { title: 'Direktorat Operasional', desc: 'Operasi, Pembangkitan, Distribusi [Placeholder]' },
                  { title: 'Direktorat Keuangan & Umum', desc: 'Keuangan, SDM, Pengadaan [Placeholder]' },
                  { title: 'Sekretaris Perusahaan & K3', desc: 'Tata Kelola, Kepatuhan, HSSE [Placeholder]' },
                ].map((node) => (
                  <div
                    key={node.title}
                    className="px-5 py-4 rounded-lg bg-white border border-slate-200 text-center"
                  >
                    <p className="text-sm font-semibold text-[#0B1F46]">{node.title}</p>
                    <p className="text-xs text-slate-500 mt-1.5">{node.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
