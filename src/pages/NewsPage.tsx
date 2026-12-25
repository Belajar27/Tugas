import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useCorporateData } from '../context/DataContext';
import { formatIndonesianDate } from '../lib/validators';
import { PageHeader } from '../components/PageHeader';
import { PlaceholderNotice } from '../components/PlaceholderNotice';
import { SafeImage } from '../components/SafeImage';

const NEWS_CATEGORIES = [
  'Semua',
  'Perusahaan',
  'Operasional',
  'Keberlanjutan',
  'Tata Kelola',
  'Pengumuman',
] as const;

export function NewsPage() {
  const { dataset, loading, error } = useCorporateData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<string>(searchParams.get('kategori') || 'Semua');
  const [query, setQuery] = useState('');

  const filteredNews = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dataset.news.filter((item) => {
      if (!item.is_published) return false;
      const matchesCat = category === 'Semua' || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [dataset.news, category, query]);

  const handleCategory = (cat: string) => {
    setCategory(cat);
    if (cat === 'Semua') {
      setSearchParams({});
    } else {
      setSearchParams({ kategori: cat });
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumbLabel="Berita"
        title="Berita & Pengumuman"
        description="Informasi kegiatan, perkembangan operasional, keberlanjutan, dan keterbukaan informasi perusahaan."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 space-y-10">
        <PlaceholderNotice />

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F7FC] border border-slate-200 rounded-lg w-fit max-w-full">
            {NEWS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-white text-[#0B1F46] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F46]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita..."
              aria-label="Cari berita"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-md focus:border-[#0866D9] outline-none"
            />
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] bg-slate-200 rounded-xl" />
                <div className="mt-4 h-4 w-1/3 bg-slate-200 rounded" />
                <div className="mt-3 h-6 w-5/6 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="p-12 rounded-xl bg-[#F3F7FC] border border-slate-200 text-center">
            <h2 className="text-lg font-semibold text-[#0B1F46]">Berita tidak ditemukan</h2>
            <p className="mt-2 text-sm text-slate-600">
              Coba gunakan kata kunci pencarian atau pilih kategori berita lain.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategory('Semua');
              }}
              className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article) => (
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
                <h2 className="mt-2 text-lg font-bold text-[#0B1F46] group-hover:text-[#0866D9] transition-colors leading-snug">
                  <Link to={`/news/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {article.excerpt}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
