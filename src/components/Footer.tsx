import { Link } from 'react-router-dom';
import { Instagram, Lock, Mail } from 'lucide-react';
import { BRAND, LEGAL_LINKS, NAV_LINKS } from '../data/site';
import { useSkills } from '../context/SkillsContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { skills } = useSkills();

  return (
    <footer className="border-t border-slate-800/80 bg-[#07090D]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandLogo size="md" />
              <div>
                <p className="font-display text-lg font-bold text-white">{BRAND.name}</p>
                <p className="text-xs font-medium text-[#22D3EE]">{BRAND.tagline}</p>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#94A3B8]">
              Practical AI-powered video creation skills for aspiring Reels, Shorts, 3D animation,
              and faceless content creators.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#94A3B8] transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Skills (Strictly the 3 Products) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Digital Skills (₹99 Each)
            </h3>
            <ul className="mt-4 space-y-2.5">
              {skills.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/skills/${product.slug}`}
                    className="text-sm text-[#94A3B8] transition hover:text-white"
                  >
                    {product.cardTitle}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Legal
            </h3>
            <ul className="mt-3 space-y-2">
              {LEGAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#94A3B8] transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-[#22D3EE]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Admin Panel</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Contact & Purchase
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={BRAND.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-slate-300 transition hover:text-[#22D3EE]"
                >
                  <Instagram className="h-4 w-4 text-[#3B82F6]" />
                  <span>Instagram {BRAND.instagramUsername}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2.5 break-all text-sm text-slate-300 transition hover:text-[#22D3EE]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-slate-800/80 bg-[#0B1020] p-3 text-xs leading-relaxed text-[#94A3B8]">
              {BRAND.purchaseNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {BRAND.copyrightYear} {BRAND.name}. All rights reserved.</p>
          <p>One-time ₹99 per digital skill • Manual UPI verification & delivery</p>
        </div>
      </div>
    </footer>
  );
}
