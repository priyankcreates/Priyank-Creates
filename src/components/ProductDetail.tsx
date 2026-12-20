import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  Volume2,
} from 'lucide-react';
import { BRAND } from '../data/site';
import type { Product } from '../data/products';
import { useSkills } from '../context/SkillsContext';
import { DemoComingSoon } from './DemoVideo';
import { ProductCard } from './ProductCard';
import { PurchaseButton } from './PurchaseButton';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { getRelatedSkills } = useSkills();
  const relatedProducts = getRelatedSkills(product.slug);

  const videos = product.demoVideos;
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  const safeIndex = videos.length > 0 ? activeIndex % videos.length : 0;
  const activeVideo = videos[safeIndex];

  const handlePrev = () => {
    if (videos.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const handleNext = () => {
    if (videos.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const savingsPercent =
    product.originalPrice > 0
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const pipelineTextBySlug: Record<string, string> = {
    'mythology-reel-creation':
      'Generates script, divine 3D scenes, captions & final 9:16 MP4 automatically.',
    'blender-story-shorts':
      'Generates script, 3D characters, animations & final 9:16 MP4 automatically.',
    'faceless-shorts':
      'Generates script, scene visuals, voiceover & final 9:16 MP4 automatically.',
  };

  const keyFeatures = [
    {
      title: '100% Free Workflow:',
      description: 'Built for Antigravity — no paid Claude plan needed.',
    },
    {
      title: 'Ready-to-Run Pipeline:',
      description:
        pipelineTextBySlug[product.slug] ??
        'Generates script, scenes, captions & final 9:16 MP4 automatically.',
    },
    {
      title: 'Easy Customization:',
      description: 'Swap characters, voiceover & story hooks in minutes.',
    },
  ];

  return (
    <div className="bg-dot-matrix relative min-h-screen overflow-hidden bg-[#050811] pb-24 md:pb-12">
      {/* Top Ambient Blue Glow */}
      <div
        className="pointer-events-none absolute left-1/2 -top-16 h-80 w-[130%] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.18) 0%, transparent 70%)',
        }}
      />

      {/* Centered Single-Column Shell (matching reference 440px mobile -> 900px desktop) */}
      <div className="bg-dot-matrix relative mx-auto max-w-[440px] border-x border-blue-500/15 bg-[#080d1a]/95 px-5 pb-10 pt-9 shadow-[0_0_60px_rgba(0,0,0,0.75)] md:max-w-[900px] md:px-9 md:pt-11">
        {/* 1. Back Pill */}
        <header className="mb-5">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-slate-900/70 px-3.5 py-2 text-[13px] font-medium text-slate-100 backdrop-blur-md transition hover:border-sky-400/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Skills</span>
          </Link>
        </header>

        {/* 2. Hero Overview */}
        <section className="mb-5">
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-slate-900/85 px-3 py-1 text-xs font-semibold text-[#38bdf8]">
              {product.category}
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-500 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.35)]">
              {product.discountLabel}
            </span>
          </div>

          <h1 className="font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#f8fafc] sm:text-[38px]">
            {product.name}
          </h1>

          <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.6] text-[#94a3b8]">
            {product.description}
          </p>

          {/* 3-Column Specs Strip */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-blue-500/20 overflow-hidden rounded-[14px] border border-blue-500/25 bg-slate-900/65 backdrop-blur-md">
            <div className="px-3 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[11px] font-medium text-[#94a3b8]">Video format</p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-[#f8fafc] sm:text-base">
                9:16 HD
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                Reels &amp; Shorts 3D render
              </p>
            </div>
            <div className="px-3 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[11px] font-medium text-[#94a3b8]">AI / API cost</p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-[#f8fafc] sm:text-base">
                ₹0 Free
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                Runs natively inside Antigravity
              </p>
            </div>
            <div className="px-3 py-3.5 sm:px-5 sm:py-4">
              <p className="text-[11px] font-medium text-[#94a3b8]">On-screen text</p>
              <p className="mt-0.5 font-display text-sm font-extrabold text-[#f8fafc] sm:text-base">
                Beat-synced
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                Captions, SFX &amp; camera cuts
              </p>
            </div>
          </div>
        </section>

        {/* 3. Examples Made With This Skill (Interactive Carousel Card) */}
        <section
          id="demo-videos"
          className="mb-4 scroll-mt-24 rounded-2xl border border-sky-400/35 bg-gradient-to-br from-blue-900/35 to-slate-900/90 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.55)] backdrop-blur-md sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-[#38bdf8]">
              Examples Made With This Skill ({videos.length})
            </h2>
            {activeVideo?.durationLabel && (
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/30 bg-slate-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                <Volume2 className="h-3 w-3 text-[#38bdf8]" />
                {activeVideo.durationLabel}
              </span>
            )}
          </div>

          {videos.length > 0 ? (
            <div>
              {/* Carousel Stage */}
              <div className="relative overflow-hidden py-1">
                {/* Side Edge Fade Masks */}
                {videos.length > 1 && (
                  <>
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0a1224] to-transparent" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0a1224] to-transparent" />
                  </>
                )}

                <div className="relative flex items-center justify-center">
                  {/* Left Blurred Peek Slide (Desktop/Tablet) */}
                  {videos.length > 1 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous demo video"
                      className="hidden aspect-[9/16] w-[150px] -translate-x-4 scale-[0.84] cursor-pointer overflow-hidden rounded-[14px] border border-blue-500/20 bg-slate-950 opacity-50 blur-[3px] transition hover:opacity-70 sm:block"
                    >
                      <img
                        src={videos[(safeIndex - 1 + videos.length) % videos.length].poster}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )}

                  {/* Active Center Video */}
                  <div className="relative z-20 aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-[14px] border border-sky-400/45 bg-[#050811] shadow-2xl shadow-blue-950/70 sm:max-w-[260px]">
                    {!videoErrors[activeVideo.id] ? (
                      <video
                        key={activeVideo.id}
                        controls
                        playsInline
                        preload="metadata"
                        poster={activeVideo.poster}
                        aria-label={activeVideo.title}
                        className="h-full w-full bg-[#050811] object-contain"
                        onError={() =>
                          setVideoErrors((prev) => ({ ...prev, [activeVideo.id]: true }))
                        }
                      >
                        <source src={activeVideo.src} type="video/mp4" />
                        Your browser does not support HTML5 video playback.
                      </video>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center">
                        <Film className="h-7 w-7 text-slate-500" />
                        <p className="text-xs font-medium text-slate-300">Video unavailable</p>
                      </div>
                    )}
                  </div>

                  {/* Right Blurred Peek Slide (Desktop/Tablet) */}
                  {videos.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next demo video"
                      className="hidden aspect-[9/16] w-[150px] translate-x-4 scale-[0.84] cursor-pointer overflow-hidden rounded-[14px] border border-blue-500/20 bg-slate-950 opacity-50 blur-[3px] transition hover:opacity-70 sm:block"
                    >
                      <img
                        src={videos[(safeIndex + 1) % videos.length].poster}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )}

                  {/* Left / Right Circular Navigation Arrows */}
                  {videos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous sample"
                        className="absolute left-1 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-sky-400/35 bg-slate-900/90 text-white shadow-lg backdrop-blur-md transition hover:border-sky-400 hover:bg-slate-800"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next sample"
                        className="absolute right-1 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-sky-400/35 bg-slate-900/90 text-white shadow-lg backdrop-blur-md transition hover:border-sky-400 hover:bg-slate-800"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Active Video Title & Caption */}
              <div className="mt-4 text-center">
                <p className="text-sm font-bold text-[#f8fafc]">{activeVideo.title}</p>
                <p className="mt-1 text-xs text-[#94a3b8]">{activeVideo.caption}</p>
              </div>

              {/* Carousel Pill Dots */}
              {videos.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-2">
                  {videos.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View sample ${idx + 1}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === safeIndex
                          ? 'w-6 bg-gradient-to-r from-[#2563eb] to-[#38bdf8]'
                          : 'w-2 bg-slate-600 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <DemoComingSoon
              title={`${product.cardTitle} Demo`}
              note={
                product.demoPlaceholderNote ??
                'Sample video preview is being prepared and will be published soon.'
              }
            />
          )}
        </section>

        {/* 4. Workflow & Compatibility Table Card (matching System Requirements layout) */}
        <section className="mb-4 rounded-2xl border border-blue-500/25 bg-slate-900/70 p-5 backdrop-blur-md sm:p-6">
          <h2 className="mb-4 font-display text-lg font-bold text-[#f8fafc]">
            Workflow &amp; Compatibility
          </h2>

          <dl className="space-y-3 text-sm">
            <div className="grid grid-cols-[100px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
              <dt className="text-[#94a3b8]">AI Agents</dt>
              <dd className="text-[#e2e8f0]">
                <span className="font-bold text-emerald-400">
                  {product.compatibility.join(', ')}
                </span>
              </dd>
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
              <dt className="text-[#94a3b8]">What You Get</dt>
              <dd className="text-[#e2e8f0]">{product.whatYouGet.join(' · ')}</dd>
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
              <dt className="text-[#94a3b8]">How It Works</dt>
              <dd className="space-y-1 text-[#e2e8f0]">
                {product.howItWorks.map((step, index) => (
                  <p key={step}>
                    <span className="font-semibold text-[#38bdf8]">{index + 1}.</span> {step}
                  </p>
                ))}
              </dd>
            </div>

            {(product.videoFormats || product.videoStyles) && (
              <div className="grid grid-cols-[100px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
                <dt className="text-[#94a3b8]">
                  {product.videoFormats ? 'Formats' : 'Video Styles'}
                </dt>
                <dd className="text-[#e2e8f0]">
                  {(product.videoFormats ?? product.videoStyles ?? []).join(' · ')}
                </dd>
              </div>
            )}

            <div className="grid grid-cols-[100px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
              <dt className="text-[#94a3b8]">Daily Target</dt>
              <dd className="text-[#e2e8f0]">{product.dailyTarget}</dd>
            </div>

            <div className="grid grid-cols-[100px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
              <dt className="text-[#94a3b8]">Payment</dt>
              <dd className="text-[#e2e8f0]">
                Manual UPI QR via Instagram DM ({BRAND.instagramUsername})
              </dd>
            </div>
          </dl>
        </section>

        {/* 5. Key Features Card (matching clean 3-bullet emerald checkmark layout) */}
        <section className="mb-4 rounded-2xl border border-blue-500/25 bg-slate-900/70 p-5 backdrop-blur-md sm:p-6">
          <h2 className="mb-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#38bdf8]">
            KEY FEATURES
          </h2>

          <ul className="space-y-2.5 text-sm leading-relaxed text-[#94a3b8]">
            {keyFeatures.map((item) => (
              <li key={item.title} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="font-semibold text-[#f8fafc]">{item.title}</strong>{' '}
                  {item.description}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. Pricing & Instagram Checkout Card */}
        <section className="rounded-2xl border border-sky-400/35 bg-gradient-to-br from-blue-900/35 to-slate-900/90 p-5 shadow-[0_8px_28px_rgba(15,23,42,0.55)] backdrop-blur-md sm:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-display text-[36px] font-extrabold leading-none text-[#f8fafc] sm:text-[42px]">
              ₹{product.price}
            </span>
            <span className="text-lg font-medium text-slate-400 line-through">
              ₹{product.originalPrice}
            </span>
            {savingsPercent > 0 && (
              <span className="inline-flex items-center rounded-full border border-emerald-500/50 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                Save {savingsPercent}%
              </span>
            )}
          </div>

          <PurchaseButton
            product={product}
            variant="primary"
            hideIcon
            label="Buy this skill  →"
            className="h-12 w-full rounded-xl bg-gradient-to-r from-[#2563eb] to-[#38bdf8] text-[15px] font-bold text-white shadow-[0_6px_22px_rgba(37,99,235,0.38)] hover:brightness-110"
          />

          <p className="mt-3 text-center text-xs leading-relaxed text-[#94a3b8]">
            One-time payment · Instant download · Works with Antigravity (free) and other AI coding
            agents that can run code on your laptop
          </p>
        </section>

        {/* 7. Other Digital Skills */}
        <section className="mt-10 border-t border-blue-500/15 pt-8">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.06em] text-[#38bdf8]">
            Explore Other Digital Skills
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Conversion Bar (Button placed left so bottom-right badges never overlap it) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-blue-500/20 bg-[#050811]/95 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <PurchaseButton
            product={product}
            variant="primary"
            label={`Buy ₹${product.price}`}
            className="shrink-0 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#38bdf8] px-4 py-2.5 text-xs font-bold text-white"
          />
          <div className="min-w-0 text-right">
            <p className="truncate text-xs font-semibold text-white">{product.cardTitle}</p>
            <div className="flex items-center justify-end gap-1.5 text-xs">
              <span className="font-bold text-[#38bdf8]">₹{product.price}</span>
              <span className="text-slate-400 line-through">₹{product.originalPrice}</span>
              <span className="font-semibold text-emerald-400">{product.discountLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
