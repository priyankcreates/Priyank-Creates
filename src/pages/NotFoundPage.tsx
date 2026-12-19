import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | Priyank Creates',
    description: 'The requested page was not found on Priyank Creates.',
  });

  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-[#22D3EE]">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
        The page you are looking for doesn&apos;t exist. Explore our three digital skills or return
        home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/skills"
          className="inline-flex items-center rounded-xl border border-slate-700 bg-[#0B1020] px-6 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
        >
          Explore Skills
        </Link>
      </div>
    </div>
  );
}
