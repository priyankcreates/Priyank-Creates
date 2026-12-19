import { ContactSection, FAQSection, FinalCTASection } from '../components/MarketplaceSections';
import { usePageMeta } from '../utils/seo';

export function FAQPage() {
  usePageMeta({
    title: 'FAQ | Priyank Creates',
    description:
      'Answers to common questions about Priyank Creates digital skills, ₹99 pricing, UPI payment, manual delivery, and compatibility.',
  });

  return (
    <div>
      <section className="border-b border-slate-800/70 bg-[#0B1020]/50 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
            Support & Information
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Clear, transparent answers about our three ₹99 digital skills and manual Instagram
            purchase process.
          </p>
        </div>
      </section>

      <FAQSection />
      <ContactSection />
      <FinalCTASection />
    </div>
  );
}
