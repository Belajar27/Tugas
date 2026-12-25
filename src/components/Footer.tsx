import { Link } from 'react-router-dom';
import { OFFICE_CONTACT_INFO } from '../lib/placeholderData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F46] text-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <Link to="/" className="text-xl font-bold tracking-tight text-white">
              PT. Sorong Energi Tbk.
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-md">
              Portal profil perusahaan dan keterbukaan informasi. Seluruh rincian identitas,
              alamat, struktur pengurus, dan operasi bisnis pada versi ini merupakan konten
              placeholder hingga diverifikasi secara resmi.
            </p>
            <p className="mt-5 text-xs text-slate-400">
              {OFFICE_CONTACT_INFO.address}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Perusahaan</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/business" className="hover:text-white transition-colors">
                  Bisnis Kami
                </Link>
              </li>
              <li>
                <Link to="/governance" className="hover:text-white transition-colors">
                  Tata Kelola
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Informasi</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/news" className="hover:text-white transition-colors">
                  Berita
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors">
                  Karier
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Komunikasi</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>{OFFICE_CONTACT_INFO.email}</li>
              <li className="tabular-nums">{OFFICE_CONTACT_INFO.phone}</li>
              <li className="pt-2">
                <Link
                  to="/admin"
                  className="text-sm font-medium text-[#F59E0B] hover:text-amber-300 transition-colors"
                >
                  Portal Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            © {year} PT. Sorong Energi Tbk. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Catatan: Situs ini menggunakan data placeholder sebelum verifikasi resmi perusahaan.
          </p>
        </div>
      </div>
    </footer>
  );
}
