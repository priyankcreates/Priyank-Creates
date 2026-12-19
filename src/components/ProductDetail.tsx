import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Film,
  Layers,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { BRAND } from '../data/site';
import type { Product } from '../data/products';
import { useSkills } from '../context/SkillsContext';
import { DemoComingSoon, DemoVideo } from './DemoVideo';
import { ProductCard } from './ProductCard';
import { PurchaseButton } from './PurchaseButton';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { getRelatedSkills } = useSkills();
  const relatedProducts = getRelatedSkills(product.slug);

  return (
    <div className="relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-gradient-to-b from-[#0B1020] via-[#07090D] to-transparent" />
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-72 w-[640px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ backgroundColor: product.accentColor.dotColor }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All 3 Digital Skills
          </Link>
        </div>

        {/* Hero Overview */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${product.accentColor.badgeClass}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {product.category}
              </span>
              <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                {product.offerBadge} • {product.discountLabel}
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {product.highlight && (
              <p className="mt-4 text-lg font-semibold text-[#22D3EE]">{product.highlight}</p>
            )}

            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {product.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PurchaseButton
                product={product}
                label={product.ctaLabel}
                className="px-7 py-3.5 text-base"
              />
              <a
                href="#demo-videos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0B1020] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Film className="h-4 w-4 text-[#22D3EE]" />
                {product.secondaryCtaLabel}
              </a>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-[#0B1020]/80 p-3.5 text-xs text-slate-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
              <span>{BRAND.purchaseNote}</span>
            </div>
          </div>

          {/* Right Summary Card */}
          <aside className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6 shadow-2xl sm:p-7">
              <div className="mb-5 flex items-baseline justify-between border-b border-slate-800 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {product.offerBadge} • One-Time
                  </p>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <p className="font-display text-4xl font-extrabold text-white">
                      ₹{product.price}
                    </p>
                    <span className="text-lg font-medium text-slate-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                  </div>
                </div>
                <span className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-300">
                  {product.discountLabel} • Save ₹{product.originalPrice - product.price}
                </span>
              </div>

              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-200">
                <PackageCheck className="h-4 w-4 text-[#22D3EE]" />
                What You Will Get
              </h2>
              <ul className="space-y-2.5">
                {product.whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <h3 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Cpu className="h-4 w-4 text-[#8B5CF6]" />
                  Compatible AI Agents & Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.compatibility.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-700/80 bg-[#07090D] px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </section>

        {/* How It Works & Features */}
        <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800/90 bg-[#101827] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/15 text-[#22D3EE]">
                <Layers className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                How It Works
              </h2>
            </div>
            <ol className="space-y-4">
              {product.howItWorks.map((step, index) => (
                <li key={step} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#101827] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                <Zap className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                Key Features & Benefits
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-[#0B1020]/70 px-3.5 py-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
              {product.benefits.map((benefit) => (
                <p key={benefit} className="text-sm leading-relaxed text-[#94A3B8]">
                  • {benefit}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Video Formats or Styles + Daily Target */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {(product.videoFormats || product.videoStyles) && (
            <div className="rounded-2xl border border-slate-800/90 bg-[#0B1020] p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-white">
                {product.videoFormats ? 'Supported Video Formats' : 'Five Unique Video Styles'}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {(product.videoFormats ?? product.videoStyles ?? []).map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-slate-700/80 bg-[#101827] px-3.5 py-2 text-sm font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div
            className={`rounded-2xl border border-slate-800/90 bg-[#0B1020] p-6 sm:p-7 ${
              !product.videoFormats && !product.videoStyles ? 'lg:col-span-2' : ''
            }`}
          >
            <h2 className="font-display text-lg font-bold text-white">
              Daily Video Creation Target & Notes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{product.dailyTarget}</p>
            {product.importantNote && (
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                Note: {product.importantNote}
              </p>
            )}
          </div>
        </section>

        {/* Demo Videos Section */}
        <section id="demo-videos" className="mt-16 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Output Created With This Skill
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Videos You Can Create With {product.cardTitle}
              </h2>
            </div>
            <PurchaseButton product={product} label={product.ctaLabel} />
          </div>

          {product.demoVideos.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {product.demoVideos.map((video) => (
                <DemoVideo
                  key={video.id}
                  video={video}
                  accentLabel={product.cardTitle}
                />
              ))}
            </div>
          ) : (
            <div className="max-w-md">
              <DemoComingSoon
                title={`${product.cardTitle} Demo`}
                note={
                  product.demoPlaceholderNote ??
                  'Sample video preview is being prepared and will be published soon.'
                }
                highlights={['Claude AI Script', 'ForgeGUI 3D', 'Blender Render']}
              />
            </div>
          )}
        </section>

        {/* Related Skills (Strictly the other 2 of the 3 products) */}
        <section className="mt-20 border-t border-slate-800/80 pt-16">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
              Explore More
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Other Digital Skills (₹99 Each)
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Conversion Bar (Button placed left so bottom-right badges never overlap it) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-800/90 bg-[#07090D]/95 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <PurchaseButton
            product={product}
            label={`Buy ₹${product.price}`}
            className="shrink-0 px-4 py-2.5 text-xs"
          />
          <div className="min-w-0 text-right">
            <p className="truncate text-xs font-semibold text-white">{product.cardTitle}</p>
            <div className="flex items-center justify-end gap-1.5 text-xs">
              <span className="font-bold text-[#22D3EE]">₹{product.price}</span>
              <span className="text-slate-400 line-through">₹{product.originalPrice}</span>
              <span className="font-semibold text-emerald-400">{product.discountLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
