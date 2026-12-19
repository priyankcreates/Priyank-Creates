import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Clapperboard,
  Film,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import {
  AboutSection,
  ContactSection,
  DemoShowcaseSection,
  FAQSection,
  FinalCTASection,
  HowItWorksSection,
  MarketplaceGridSection,
  WhyChooseSection,
} from '../components/MarketplaceSections';
import { useSkills } from '../context/SkillsContext';
import { usePageMeta } from '../utils/seo';

const HERO_SKILL_ICONS = {
  gold: Sparkles,
  purple: Box,
  cyan: Clapperboard,
} as const;

export function HomePage() {
  const { skills } = useSkills();

  usePageMeta({
    title: 'Priyank Creates | AI Video Creation Skills for ₹99',
    description:
      'Explore affordable AI-powered digital skills for mythology reels, 3D animated stories, and faceless shorts at Priyank Creates.',
  });

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-grid-pattern relative overflow-hidden border-b border-slate-800/70 pb-20 pt-14 sm:pb-24 sm:pt-20">
        {/* Ambient Electric Blue & Purple Glow */}
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#3B82F6]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#8B5CF6]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#22D3EE]">
                <Sparkles className="h-3.5 w-3.5" />
                SPECIAL LAUNCH OFFER • 80% OFF (₹499 → ₹99)
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Create Viral Content.{' '}
                <span className="bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Just ₹99.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Discover powerful AI-powered video creation workflows designed to help you create
                engaging Reels, YouTube Shorts, animated stories, and faceless content.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  to="/skills"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#22D3EE]"
                >
                  <span>Explore All Skills</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#demo-showcase"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0B1020]/90 px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                >
                  <Film className="h-4 w-4 text-[#22D3EE]" />
                  <span>Watch Demo Videos</span>
                </a>
              </div>

              {/* Supporting Points */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6 text-sm font-medium text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
                  <span>3 Creative Skills</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#3B82F6]" />
                  <span>
                    Special Launch Price: <span className="text-slate-400 line-through">₹499</span>{' '}
                    <strong className="text-white">₹99</strong> (80% OFF)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" />
                  <span>Real Video Demonstrations</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Environment: Sleek AI Skill Selector Card */}
            <div className="lg:col-span-5">
              <div className="glass-panel relative rounded-3xl p-4 shadow-2xl shadow-blue-950/40 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4 sm:mb-5">
                  <div className="flex items-center gap-3">
                    <BrandLogo size="md" />
                    <div>
                      <p className="text-sm font-bold text-white">Priyank Creates</p>
                      <p className="text-xs text-[#22D3EE]">@priyankcreates.io</p>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    80% OFF • Launch Offer
                  </span>
                </div>

                <div className="space-y-3">
                  {skills.map((product) => {
                    const Icon = HERO_SKILL_ICONS[product.accentColor.id];
                    return (
                      <Link
                        key={product.id}
                        to={`/skills/${product.slug}`}
                        className={`group flex flex-col gap-3 rounded-2xl border border-slate-800/90 bg-[#07090D]/80 p-3.5 transition-all hover:bg-[#0B1020] sm:flex-row sm:items-center sm:justify-between ${product.accentColor.borderHoverClass}`}
                      >
                        <div className="flex min-w-0 items-start gap-3 sm:items-center">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${product.accentColor.iconBgClass}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold leading-snug text-white">
                              {product.cardTitle}
                            </p>
                            <p className="mt-0.5 text-xs leading-snug text-[#94A3B8]">
                              {product.highlight ?? product.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-end gap-2 border-t border-slate-800/60 pt-2 sm:border-t-0 sm:pt-0">
                          <span className="text-xs font-medium text-slate-400 line-through">
                            ₹{product.originalPrice}
                          </span>
                          <span className="rounded-lg border border-emerald-500/30 bg-[#101827] px-2.5 py-1 text-xs font-extrabold text-emerald-300">
                            ₹{product.price}
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-[#07090D]/60 px-3.5 py-2.5 text-xs text-slate-400">
                  <span>One-time UPI purchase via Instagram DM</span>
                  <span className="whitespace-nowrap font-semibold text-[#22D3EE]">
                    No Subscriptions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PRODUCT MARKETPLACE */}
      <MarketplaceGridSection />

      {/* ACTUAL DEMO VIDEO SHOWCASE */}
      <DemoShowcaseSection />

      {/* WHY CHOOSE PRIYANK CREATES */}
      <WhyChooseSection />

      {/* HOW IT WORKS */}
      <HowItWorksSection />

      {/* ABOUT SECTION */}
      <AboutSection />

      {/* CONTACT SECTION */}
      <ContactSection />

      {/* FAQ SECTION */}
      <FAQSection limit={5} />

      {/* FINAL CTA */}
      <FinalCTASection />
    </div>
  );
}
