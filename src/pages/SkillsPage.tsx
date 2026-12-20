import {
  DemoShowcaseSection,
  FinalCTASection,
  HowItWorksSection,
  MarketplaceGridSection,
} from '../components/MarketplaceSections';
import { usePageMeta } from '../utils/seo';

export function SkillsPage() {
  usePageMeta({
    title: 'Explore Digital Skills | Priyank Creates (₹99 Each)',
    description:
      'Browse all three AI-powered video creation skills at Priyank Creates: Mythology Reel Skill, Blender Story Shorts Skill, and Stickman Animated Video Skill.',
  });

  return (
    <div>
      <section className="border-b border-slate-800/70 bg-[#0B1020]/50 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Special Launch Offer • ₹499 → ₹99 (80% OFF)
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Explore Our AI Video Creation Skills
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Limited-time Special Launch Price: <span className="line-through">₹499</span>{' '}
            <strong className="text-white">₹99 per skill (80% OFF)</strong>. Explore each
            skill&apos;s workflow, watch real sample videos below, and tap{' '}
            <strong>Buy ₹99</strong> to order directly on Instagram.
          </p>
        </div>
      </section>

      <MarketplaceGridSection />
      <DemoShowcaseSection />
      <HowItWorksSection />
      <FinalCTASection />
    </div>
  );
}
