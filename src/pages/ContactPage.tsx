import { ContactSection, HowItWorksSection } from '../components/MarketplaceSections';
import { BRAND } from '../data/site';
import { PRODUCTS } from '../data/products';
import { PurchaseButton } from '../components/PurchaseButton';
import { usePageMeta } from '../utils/seo';

export function ContactPage() {
  usePageMeta({
    title: 'Contact | Priyank Creates (@priyankcreates.io)',
    description:
      'Contact Priyank Creates on Instagram @priyankcreates.io or email priyankchandel2014@gmail.com for product info, UPI payment instructions, and support.',
  });

  return (
    <div>
      <section className="border-b border-slate-800/70 bg-[#0B1020]/50 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Instagram & Email Support
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Contact Priyank Creates
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Instagram DM (<span className="font-semibold text-white">{BRAND.instagramUsername}</span>)
            is our primary purchase and delivery channel.
          </p>
        </div>
      </section>

      <ContactSection />

      {/* Quick Skill Purchase Bar */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-800/90 bg-[#101827] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Quick Purchase via Instagram DM (₹99 Each)
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Tap any skill below to copy its purchase message and open our Instagram DM directly.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PRODUCTS.map((product) => (
                <PurchaseButton
                  key={product.id}
                  product={product}
                  label={`${product.cardTitle} – ₹${product.price}`}
                  className="w-full"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <HowItWorksSection />
    </div>
  );
}
