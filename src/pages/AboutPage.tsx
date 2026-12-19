import {
  AboutSection,
  FinalCTASection,
  HowItWorksSection,
  WhyChooseSection,
} from '../components/MarketplaceSections';
import { usePageMeta } from '../utils/seo';

export function AboutPage() {
  usePageMeta({
    title: 'About | Priyank Creates',
    description:
      'Learn about Priyank Creates, our ₹99 AI-powered video creation skills, and our straightforward creator workflow approach.',
  });

  return (
    <div>
      <section className="border-b border-slate-800/70 bg-[#0B1020]/50 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            About Priyank Creates
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Making AI Video Workflows Accessible
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Discover. Create. Grow. Practical digital skills priced at ₹99 per skill with real
            sample videos.
          </p>
        </div>
      </section>

      <AboutSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <FinalCTASection />
    </div>
  );
}
