import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const PRIMARY_NAV = [
  { to: '/about', label: 'Tentang' },
  { to: '/business', label: 'Bisnis' },
  { to: '/governance', label: 'Tata Kelola' },
  { to: '/news', label: 'Berita' },
  { to: '/careers', label: 'Karier' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-[#0B1F46] whitespace-nowrap shrink-0 hover:text-[#0866D9] transition-colors"
        >
          PT. Sorong Energi Tbk.
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#0B1F46] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#0866D9]'
                    : 'hover:text-[#0B1F46]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Hubungi Kami
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0B1F46] hover:bg-[#F3F7FC] transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi Mobile"
          className="lg:hidden bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'bg-[#F3F7FC] text-[#0866D9]' : 'text-[#0B1F46] hover:bg-[#F3F7FC]'
                }`
              }
            >
              Beranda
            </NavLink>
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                    isActive ? 'bg-[#F3F7FC] text-[#0866D9]' : 'text-[#0B1F46] hover:bg-[#F3F7FC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
              >
                Hubungi Kami
              </Link>
              <Link
                to="/admin"
                className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0B1F46] text-center"
              >
                Portal Admin
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
