import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Instagram, Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/site';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-nav shadow-lg shadow-black/40'
          : 'border-b border-transparent bg-[#07090D]/60 backdrop-blur-md'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Left: Official Logo + Brand Name */}
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
        >
          <BrandLogo size="sm" />
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              {BRAND.name}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-400 sm:block">
              AI Video Skills • ₹99
            </span>
          </div>
        </Link>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right: Instagram Icon + Explore Skills CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={BRAND.instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow ${BRAND.name} on Instagram (${BRAND.instagramUsername})`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1020] text-slate-300 transition hover:border-[#3B82F6]/50 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
          >
            <Instagram className="h-4.5 w-4.5" />
          </a>

          <Link
            to="/skills"
            className="hidden rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#22D3EE] sm:inline-flex"
          >
            Explore Skills
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1020] text-slate-200 transition hover:border-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Hamburger Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#07090D]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#3B82F6]/15 text-white ring-1 ring-[#3B82F6]/30'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800/80 pt-4">
            <Link
              to="/skills"
              className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white"
            >
              Explore All 3 Skills – ₹99
            </Link>
            <a
              href={BRAND.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#0B1020] px-4 py-3 text-sm font-medium text-slate-200"
            >
              <Instagram className="h-4 w-4 text-[#22D3EE]" />
              Instagram {BRAND.instagramUsername}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
