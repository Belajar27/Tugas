import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCorporateData } from '../context/DataContext';
import { formatIndonesianDate } from '../lib/validators';
import { PageHeader } from '../components/PageHeader';
import { PlaceholderNotice } from '../components/PlaceholderNotice';

const EMPLOYMENT_FILTERS = ['Semua', 'Penuh Waktu', 'Kontrak', 'Magang'] as const;

export function CareersPage() {
  const { dataset, loading } = useCorporateData();
  const [filter, setFilter] = useState<string>('Semua');

  const activeJobs = useMemo(() => {
    return dataset.careers.filter((job) => {
      if (!job.is_active) return false;
      return filter === 'Semua' || job.employment_type === filter;
    });
  }, [dataset.careers, filter]);

  return (
    <div>
      <PageHeader
        breadcrumbLabel="Karier"
        title="Peluang Karier"
        description="Bergabunglah membangun standar kerja yang profesional, aman, dan bertanggung jawab di sektor energi."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        <PlaceholderNotice message="Daftar posisi lowongan, alamat email rekrutmen, dan tanggal penutupan pada halaman ini merupakan data contoh (placeholder) untuk keperluan pengujian alur aplikasi." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-2xl font-bold text-[#0B1F46]">
              Lingkungan Kerja & Pengembangan
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kami mengedepankan budaya keselamatan kerja, integritas, serta pengembangan
              kompetensi berkelanjutan. Rekrutmen resmi hanya diumumkan melalui saluran
              perusahaan yang terverifikasi dan tidak memungut biaya apa pun.
            </p>
            <div className="pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
              <p className="font-semibold text-[#0B1F46]">Informasi Umum Lamaran</p>
              <p>Siapkan CV terbaru dan surat lamaran dalam format PDF.</p>
              <p>Seluruh proses seleksi mengikuti kebijakan resmi perusahaan.</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-bold text-[#0B1F46]">
                Daftar Lowongan ({activeJobs.length})
              </h2>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F7FC] border border-slate-200 rounded-lg">
                {EMPLOYMENT_FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      filter === item
                        ? 'bg-white text-[#0B1F46] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B1F46]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-28 rounded-xl bg-slate-100 animate-pulse" />
                ))}
              </div>
            ) : activeJobs.length === 0 ? (
              <div className="p-10 rounded-xl bg-[#F3F7FC] border border-slate-200 text-center text-sm text-slate-600">
                Belum ada lowongan aktif untuk kategori {filter}.
              </div>
            ) : (
              <div className="border-t border-slate-200">
                {activeJobs.map((job) => (
                  <article
                    key={job.id}
                    className="py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                        <span className="font-medium text-[#0866D9]">{job.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.employment_type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.location}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0B1F46]">
                        <Link
                          to={`/careers/${job.slug}`}
                          className="hover:text-[#0866D9] transition-colors"
                        >
                          {job.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 max-w-xl leading-relaxed">
                        {job.summary}
                      </p>
                      {job.deadline && (
                        <p className="mt-2 text-xs text-slate-500 tabular-nums">
                          Batas lamaran: {formatIndonesianDate(job.deadline)}
                        </p>
                      )}
                    </div>
                    <Link
                      to={`/careers/${job.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0B1F46] bg-[#F3F7FC] hover:bg-[#0B1F46] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      Lihat Detail
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
