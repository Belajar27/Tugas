import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function AdminLoginView() {
  const { isSupabaseMode, signInWithSupabase, enterLocalPreviewSession, authError, clearError } =
    useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [previewName, setPreviewName] = useState('Administrator Pratinjau');
  const [previewEmail, setPreviewEmail] = useState('admin-pratinjau@contoh-sorongenergi.example');
  const [submitting, setSubmitting] = useState(false);

  const handleSupabaseLogin = async (event: FormEvent) => {
    event.preventDefault();
    clearError();
    setSubmitting(true);
    try {
      await signInWithSupabase(email, password);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePreviewEnter = (event: FormEvent) => {
    event.preventDefault();
    enterLocalPreviewSession(previewName, previewEmail);
  };

  return (
    <div className="min-h-screen bg-[#F3F7FC] flex flex-col justify-center px-5 py-12">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B1F46] mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Situs Publik
        </Link>

        <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#0B1F46] text-[#F59E0B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#0B1F46]">Portal Administrasi</h1>
              <p className="text-xs text-slate-500">PT. Sorong Energi Tbk.</p>
            </div>
          </div>

          {authError && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed"
            >
              {authError}
            </div>
          )}

          {isSupabaseMode ? (
            <form onSubmit={handleSupabaseLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                  Email Administrator
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@domainresmi.co.id"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                  Kata Sandi
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] disabled:opacity-60 rounded-md transition-colors"
              >
                {submitting ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
              </button>
              <p className="text-xs text-slate-500 leading-relaxed pt-2">
                Akses dibatasi hanya untuk akun Supabase Auth yang terdaftar aktif pada tabel{' '}
                <code className="font-mono text-[11px]">admin_users</code>.
              </p>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="p-3.5 rounded-lg bg-[#F3F7FC] border border-slate-200 flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                <Info className="w-4 h-4 text-[#0866D9] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Koneksi Supabase belum dikonfigurasi (<code className="font-mono">VITE_SUPABASE_URL</code> dan{' '}
                  <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> kosong). Anda dapat
                  membuka <strong>Mode Pratinjau Lokal</strong> untuk mencoba fitur pengelolaan
                  konten. Sesi ini hanya berlaku sementara di memori browser.
                </p>
              </div>

              <form onSubmit={handlePreviewEnter} className="space-y-4">
                <div>
                  <label htmlFor="preview-name" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                    Nama Tampilan Pratinjau
                  </label>
                  <input
                    id="preview-name"
                    type="text"
                    required
                    value={previewName}
                    onChange={(e) => setPreviewName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="preview-email" className="block text-sm font-medium text-[#0B1F46] mb-1.5">
                    Email Label Sesi
                  </label>
                  <input
                    id="preview-email"
                    type="email"
                    required
                    value={previewEmail}
                    onChange={(e) => setPreviewEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#0866D9] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
                >
                  Buka Dashboard (Mode Pratinjau Lokal)
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
