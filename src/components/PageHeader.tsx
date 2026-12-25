import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHeader({ title, description, breadcrumbLabel }: PageHeaderProps) {
  return (
    <section className="bg-[#0B1F46] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-300">
          <Link to="/" className="hover:text-white transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-white font-medium">{breadcrumbLabel}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
