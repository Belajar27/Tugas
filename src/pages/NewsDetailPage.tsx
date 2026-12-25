import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCorporateData } from '../context/DataContext';
import { formatIndonesianDate } from '../lib/validators';
import { SafeImage } from '../components/SafeImage';
import { PlaceholderNotice } from '../components/PlaceholderNotice';

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { dataset, loading } = useCorporateData();

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 animate-pulse space-y-6">
        <div className="h-4 w-32 bg-slate-200 rounded" />
        <div className="h-10 w-3/4 bg-slate-200 rounded" />
        <div className="aspect-[16/9] bg-slate-200 rounded-xl" />
      </div>
    );
  }

  const article = dataset.news.find((n) => n.slug === slug && n.is_published);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#0B1F46]">Artikel Tidak Ditemukan</h1>
        <p className="mt-3 text-slate-600">
          Berita yang Anda cari mungkin telah dihapus, belum diterbitkan, atau alamat tautannya
          tidak sesuai.
        </p>
        <Link
          to="/news"
          className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F46] hover:bg-[#0866D9] rounded-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Daftar Berita
        </Link>
      </div>
    );
  }

  const paragraphs = article.content.split(/\n+/).filter(Boolean);
  const related = dataset.news
    .filter((n) => n.is_published && n.id !== article.id)
    .slice(0, 2);

  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          to="/news"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B1F46] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Berita
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-4">
          <span className="font-semibold text-[#0866D9]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.published_at} className="tabular-nums">
            {formatIndonesianDate(article.published_at)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{article.author_name}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46] leading-tight">
          {article.title}
        </h1>

        <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-[65ch]">
          {article.excerpt}
        </p>

        {article.is_placeholder && (
          <div className="mt-6">
            <PlaceholderNotice message="Artikel ini berstatus placeholder (contoh) dan belum merupakan siaran pers resmi PT. Sorong Energi Tbk." />
          </div>
        )}

        <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden bg-[#F3F7FC]">
          <SafeImage
            src={article.featured_image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-10 space-y-5 text-base text-slate-700 leading-[1.75] max-w-[70ch]">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-xl font-bold text-[#0B1F46] mb-6">Berita Lainnya</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.slug}`}
                  className="p-5 rounded-xl border border-slate-200 hover:border-[#0866D9]/50 transition-colors"
                >
                  <p className="text-xs text-slate-500">
                    <span className="text-[#0866D9] font-medium">{item.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{formatIndonesianDate(item.published_at)}</span>
                  </p>
                  <h3 className="mt-2 text-base font-bold text-[#0B1F46]">{item.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
