import { Link } from 'react-router-dom';
import { ArrowRight, Box, CheckCircle2, Clapperboard, PlayCircle, Sparkles } from 'lucide-react';
import type { Product } from '../data/products';
import { PurchaseButton } from './PurchaseButton';

interface ProductCardProps {
  product: Product;
}

const ACCENT_ICON = {
  gold: Sparkles,
  purple: Box,
  cyan: Clapperboard,
} as const;

export function ProductCard({ product }: ProductCardProps) {
  const Icon = ACCENT_ICON[product.accentColor.id];
  const demoCount = product.demoVideos.length;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#101827] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/40 sm:p-7 ${product.accentColor.borderHoverClass}`}
    >
      {/* Subtle Top Ambient Accent Glow */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${product.accentColor.glowClass} opacity-80`}
      />

      {/* Card Header: Icon + Category + Launch Discount Pill */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${product.accentColor.iconBgClass}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${product.accentColor.badgeClass}`}
            >
              {product.category}
            </span>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-extrabold text-emerald-300">
          {product.discountLabel}
        </span>
      </div>

      {/* Title & Short Description */}
      <div className="relative mt-5">
        <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
          {product.cardTitle}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
          {product.shortDescription}
        </p>
      </div>

      {/* Key Highlights */}
      <ul className="relative mt-6 space-y-2.5">
        {product.features.slice(0, 4).map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Footer: Launch Price Offer (₹499 -> ₹99) + Demo Count + CTAs */}
      <div className="relative mt-auto border-t border-slate-800/80 pt-5">
        <div className="mb-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
              {product.offerBadge}
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-2xl font-extrabold text-white">
                ₹{product.price}
              </span>
              <span className="text-sm font-medium text-slate-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-xs font-semibold text-emerald-400">
                Save ₹{product.originalPrice - product.price}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <PlayCircle className="h-4 w-4 text-[#22D3EE]" />
            {demoCount} Demos
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            to={`/skills/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
          >
            <span>Explore Skill</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <PurchaseButton
            product={product}
            label={`Buy ₹${product.price}`}
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
