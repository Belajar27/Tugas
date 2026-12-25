import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCorporateData } from '../context/DataContext';
import { formatIndonesianDate } from '../lib/validators';
import { PageHeader } from '../components/PageHeader';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import { SafeImage } from '../components/SafeImage';

const SERVICE_CATEGORIES = [
  'Semua',
  'Operasi Energi',
  'Infrastruktur Energi',
  'Pembangkitan Listrik',
  'Distribusi Energi',
  'Layanan Pendukung',
] as const;

export function BusinessPage() {
  const { dataset, loading } = useCorporateData();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('kategori') || 'Semua';
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  const filteredServices = useMemo(() => {
    const published = dataset.services.filter((s) => s.is_published);
    if (activeCategory === 'Semua') return published;
    return published.filter((s) => s.category === activeCategory);
  }, [dataset.services, activeCategory]);

  const galleryItems = dataset.gallery.filter((g) => g.is_published);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'Semua') {
      setSearchParams({});
    } else {
      setSearchParams({ kategori: cat });
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumbLabel="Bisnis Kami"
        title="Lini Bisnis & Layanan Energi"
        description="Cakupan struktur bisnis mulai dari operasi energi, infrastruktur, pembangkitan listrik, distribusi, hingga layanan pendukung."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-20">
        <PlaceholderNotice />

        {/* Interactive Category Tabs */}
        <section>
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3F7FC] border border-slate-200 rounded-lg mb-10 w-fit max-w-full">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-white text-[#0B1F46] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F46]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-8">
              {[1, 2].map((i) => (
                <div key={i} className="h-64 rounded-xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="p-10 rounded-xl bg-[#F3F7FC] border border-slate-200 text-center text-sm text-slate-600">
              Tidak ada layanan pada kategori ini.
            </div>
          ) : (
            <div className="space-y-12">
              {filteredServices.map((service, idx) => (
                <article
                  key={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 border-b border-slate-200 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <div className="aspect-[4/3] h-full rounded-xl overflow-hidden bg-[#F3F7FC]">
                      <SafeImage
                        src={service.image_url}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-7 flex flex-col justify-center ${
                      idx % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="text-xs font-mono font-medium text-[#0866D9] tabular-nums mb-2">
                      {service.code} · {service.category}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base text-slate-700 leading-relaxed max-w-[62ch]">
                      {service.summary}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-[62ch]">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Documentation Gallery */}
        <section className="pt-12 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F46]">
              Galeri Dokumentasi
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Visual ilustrasi berikut dapat dikelola dan diganti dengan dokumentasi resmi
              perusahaan melalui Panel Admin.
            </p>
          </div>

          {galleryItems.length === 0 ? (
            <div className="p-10 rounded-xl bg-[#F3F7FC] border border-slate-200 text-center text-sm text-slate-600">
              Belum ada foto galeri yang dipublikasikan.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {galleryItems.map((item) => (
                <figure key={item.id} className="group flex flex-col">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F3F7FC]">
                    <SafeImage
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="text-xs text-slate-500">
                      <span className="text-[#0866D9] font-medium">{item.category}</span>
                      {item.taken_at && (
                        <>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span className="tabular-nums">{formatIndonesianDate(item.taken_at)}</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-[#0B1F46]">{item.title}</h3>
                    {item.caption && (
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
