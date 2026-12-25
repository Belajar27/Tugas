import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Newspaper,
  Images,
  Building2,
  Mail,
  Briefcase,
  LogOut,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCorporateData } from '../../context/DataContext';
import { resetLocalDemoData } from '../../lib/repository';
import { AdminLoginView } from './AdminLoginView';
import { NewsManager } from './NewsManager';
import { GalleryManager } from './GalleryManager';
import { ProfileManager } from './ProfileManager';
import { ContactsManager } from './ContactsManager';
import { CareersManager } from './CareersManager';

type AdminTab = 'overview' | 'news' | 'gallery' | 'profile' | 'contacts' | 'careers';

const NAV_ITEMS: { key: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
  { key: 'news', label: 'Berita', icon: Newspaper },
  { key: 'gallery', label: 'Galeri', icon: Images },
  { key: 'profile', label: 'Profil Perusahaan', icon: Building2 },
  { key: 'contacts', label: 'Pesan Kontak', icon: Mail },
  { key: 'careers', label: 'Lowongan Karier', icon: Briefcase },
];

export function AdminDashboardPage() {
  const { user, loading: authLoading, isSupabaseMode, signOut } = useAuth();
  const { dataset, setDataset, source } = useCorporateData();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F3F7FC] flex items-center justify-center text-sm text-slate-600">
        Memeriksa sesi administrator...
      </div>
    );
  }

  if (!user) {
    return <AdminLoginView />;
  }

  const unreadContacts = dataset.contacts.filter((c) => c.status === 'Baru').length;
  const publishedNews = dataset.news.filter((n) => n.is_published).length;
  const activeCareers = dataset.careers.filter((c) => c.is_active).length;

  const handleResetDemo = () => {
    const fresh = resetLocalDemoData();
    setDataset(fresh);
  };

  return (
    <div className="min-h-screen bg-[#F3F7FC] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#0B1F46] text-slate-200 flex flex-col shrink-0">
        <div className="px-6 py-5 border-b border-white/10">
          <p className="text-base font-bold text-white tracking-tight">PT. Sorong Energi Tbk.</p>
          <p className="mt-1 text-xs text-slate-400">Panel Administrasi</p>
        </div>

        <nav aria-label="Menu Admin" className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 text-left ${
                activeTab === key
                  ? 'bg-[#0866D9] text-white'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 border-t border-white/10 space-y-2 hidden lg:block">
          <div className="px-2 pb-2">
            <p className="text-xs font-semibold text-white truncate">{user.full_name}</p>
            <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
          </div>
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            Lihat Situs Publik
          </Link>
          <button
            type="button"
            onClick={() => void signOut()}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-amber-300 hover:bg-white/10 rounded-md transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0B1F46] truncate">
              {NAV_ITEMS.find((i) => i.key === activeTab)?.label}
            </p>
            <p className="text-xs text-slate-500 truncate">
              Penyimpanan: {source === 'supabase' ? 'Supabase Live' : 'Pratinjau Lokal (browser)'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!isSupabaseMode && (
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-md whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset Contoh
              </button>
            )}
            <Link
              to="/"
              className="lg:hidden text-xs font-medium text-[#0866D9] whitespace-nowrap shrink-0"
            >
              Situs Publik
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="lg:hidden text-xs font-medium text-slate-600 whitespace-nowrap shrink-0"
            >
              Keluar
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8 flex-1 max-w-6xl w-full">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-[#0B1F46]">Ringkasan Dashboard</h1>
                <p className="mt-1 text-sm text-slate-600">
                  Jumlah konten yang tersimpan saat ini pada portal PT. Sorong Energi Tbk.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">Berita Terbit</p>
                  <p className="mt-2 text-3xl font-bold text-[#0B1F46] tabular-nums">
                    {publishedNews}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    dari {dataset.news.length} total
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">Foto Galeri</p>
                  <p className="mt-2 text-3xl font-bold text-[#0B1F46] tabular-nums">
                    {dataset.gallery.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">dokumentasi visual</p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">Pesan Baru</p>
                  <p className="mt-2 text-3xl font-bold text-[#0B1F46] tabular-nums">
                    {unreadContacts}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    dari {dataset.contacts.length} pesan
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <p className="text-xs text-slate-500">Lowongan Aktif</p>
                  <p className="mt-2 text-3xl font-bold text-[#0B1F46] tabular-nums">
                    {activeCareers}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    dari {dataset.careers.length} posisi
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-base font-bold text-[#0B1F46]">Aksi Cepat</h2>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('news')}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
                  >
                    Kelola Berita
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="px-4 py-2 text-sm font-semibold text-[#0B1F46] bg-[#F3F7FC] hover:bg-slate-200/70 rounded-md transition-colors"
                  >
                    Perbarui Profil Perusahaan
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('contacts')}
                    className="px-4 py-2 text-sm font-semibold text-[#0B1F46] bg-[#F3F7FC] hover:bg-slate-200/70 rounded-md transition-colors"
                  >
                    Tinjau Pesan Kontak
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('careers')}
                    className="px-4 py-2 text-sm font-semibold text-[#0B1F46] bg-[#F3F7FC] hover:bg-slate-200/70 rounded-md transition-colors"
                  >
                    Kelola Lowongan
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && <NewsManager />}
          {activeTab === 'gallery' && <GalleryManager />}
          {activeTab === 'profile' && <ProfileManager />}
          {activeTab === 'contacts' && <ContactsManager />}
          {activeTab === 'careers' && <CareersManager />}
        </main>
      </div>
    </div>
  );
}
