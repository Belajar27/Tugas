import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { useCorporateData } from '../context/DataContext';
import { formatIndonesianDate } from '../lib/validators';
import { PlaceholderNotice } from '../components/PlaceholderNotice';

export function CareerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { dataset, loading } = useCorporateData();

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 animate-pulse space-y-6">
        <div className="h-4 w-32 bg-slate-200 rounded" />
        <div className="h-10 w-2/3 bg-slate-200 rounded" />
        <div className="h-48 bg-slate-200 rounded-xl" />
      </div>
    );
  }

  const job = dataset.careers.find((c) => c.slug === slug && c.is_active);

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#0B1F46]">Lowongan Tidak Ditemukan</h1>
        <p className="mt-3 text-slate-600">
          Posisi yang Anda cari mungkin sudah ditutup atau alamat tautannya tidak sesuai.
        </p>
        <Link
          to="/careers"
          className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Karier
        </Link>
      </div>
    );
  }

  const mailtoSubject = encodeURIComponent(`Lamaran: ${job.title}`);
  const mailtoHref = `mailto:${job.application_email}?subject=${mailtoSubject}`;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B1F46] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Daftar Lowongan
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
          <span className="font-semibold text-[#0866D9]">{job.department}</span>
          <span aria-hidden="true">·</span>
          <span>{job.employment_type}</span>
          <span aria-hidden="true">·</span>
          <span>{job.level}</span>
          <span aria-hidden="true">·</span>
          <span>{job.location}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
          {job.title}
        </h1>

        {job.deadline && (
          <p className="mt-3 text-sm text-slate-500 tabular-nums">
            Batas pengiriman lamaran: {formatIndonesianDate(job.deadline)}
          </p>
        )}

        {job.is_placeholder && (
          <div className="mt-6">
            <PlaceholderNotice message="Lowongan kerja ini merupakan konten contoh (placeholder). Jangan mengirimkan data pribadi sensitif ke alamat email contoh." />
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <section>
              <h2 className="text-xl font-bold text-[#0B1F46] mb-3">Ringkasan Posisi</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{job.summary}</p>
            </section>

            <section className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-bold text-[#0B1F46] mb-4">Tanggung Jawab Utama</h2>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed list-disc pl-5">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="pt-8 border-t border-slate-200">
              <h2 className="text-xl font-bold text-[#0B1F46] mb-4">Kualifikasi</h2>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed list-disc pl-5">
                {job.qualifications.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="p-6 rounded-xl bg-[#F3F7FC] border border-slate-200 sticky top-24 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[#0B1F46]">Informasi Lamaran</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Kirimkan CV dan surat lamaran resmi dengan mencantumkan judul posisi pada
                  subjek email.
                </p>
              </div>
              <div className="text-xs text-slate-600 pt-4 border-t border-slate-200">
                <p className="font-semibold text-[#0B1F46] mb-1">Email Rekrutmen</p>
                <p className="break-all font-mono">{job.application_email}</p>
              </div>
              <a
                href={mailtoHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Kirim Lamaran via Email
              </a>
              <Link
                to="/contact"
                className="block text-center text-xs font-medium text-[#0866D9] hover:text-[#0B1F46] transition-colors"
              >
                Pertanyaan seputar rekrutmen? Hubungi kami
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
