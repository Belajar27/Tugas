import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-5 sm:px-8 py-24">
      <div className="max-w-lg text-center">
        <p className="text-sm font-mono font-semibold text-[#0866D9] tabular-nums">404</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          Maaf, halaman yang Anda tuju tidak tersedia atau telah dipindahkan. Silakan kembali
          ke beranda untuk menelusuri informasi perusahaan.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <Link
            to="/contact"
            className="text-sm font-semibold text-[#0866D9] hover:text-[#0B1F46] transition-colors"
          >
            Hubungi Kami
          </Link>
        </div>
      </div>
    </div>
  );
}
