import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  Compass,
  Film,
  Instagram,
  Layers,
  Mail,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react';
import { BRAND } from '../data/site';
import { useSkills } from '../context/SkillsContext';
import { FAQS } from '../data/faqs';
import { BrandLogo } from './BrandLogo';
import { ContactCard } from './ContactCard';
import { DemoComingSoon, DemoVideo } from './DemoVideo';
import { FAQAccordion } from './FAQAccordion';
import { ProductCard } from './ProductCard';
import { PurchaseButton } from './PurchaseButton';

export function MarketplaceGridSection() {
  const { skills } = useSkills();

  return (
    <section id="skills-marketplace" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Special Launch Offer • 80% OFF (₹499 → ₹99)
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Explore Our Digital Skills
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Choose your creative path and discover powerful AI-powered video creation workflows.
          </p>
        </div>

        {/* Strictly 3 skill cards: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DemoShowcaseSection() {
  const { skills } = useSkills();

  return (
    <section
      id="demo-showcase"
      className="relative scroll-mt-20 border-y border-slate-800/70 bg-[#0B1020]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
            <Film className="h-3.5 w-3.5" />
            Videos Created With These Skills
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            See What You Can Create
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            We sell the AI skills—watch these real sample videos to see the exact type of Reels and
            Shorts you can create with each skill.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {skills.map((product) => (
            <div
              key={product.id}
              className="rounded-3xl border border-slate-800/80 bg-[#07090D]/75 p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
                <div>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[11px] font-semibold ${product.accentColor.badgeClass}`}
                  >
                    {product.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                    {product.cardTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Videos you can create after getting the {product.cardTitle}:
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/skills/${product.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0B1020] px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <PurchaseButton
                    product={product}
                    label={`Buy ₹${product.price}`}
                    className="px-4 py-2.5"
                  />
                </div>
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
                <div className="max-w-sm">
                  <DemoComingSoon
                    title={`${product.cardTitle} Sample`}
                    note={
                      product.demoPlaceholderNote ??
                      'Demo video preview is coming soon.'
                    }
                    highlights={['AI Script', 'ForgeGUI 3D', 'Blender Render']}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    icon: BadgeIndianRupee,
    title: 'Affordable Digital Skills',
    description: 'Every skill is priced at a simple ₹99 one-time payment with no recurring fees.',
  },
  {
    icon: Workflow,
    title: 'Practical AI-Powered Workflows',
    description: 'Structured workflows that guide you from topic or script to finished video.',
  },
  {
    icon: Play,
    title: 'Real Video Demonstrations',
    description: 'Watch genuine sample videos directly on the website before deciding to buy.',
  },
  {
    icon: Sparkles,
    title: 'Beginner-Friendly Presentation',
    description: 'Clear explanations of what each skill does, compatible tools, and expected steps.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Creator Support',
    description: 'Reach Priyank directly via Instagram DM or email for guidance and delivery.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Purchase Process',
    description: 'Simple manual UPI payment verification and direct digital skill delivery.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Why Choose Priyank Creates
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Built for Creators. Designed for Simplicity.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-800/90 bg-[#101827] p-6 transition hover:border-[#3B82F6]/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-[#3B82F6]/15 text-[#22D3EE]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    step: 'STEP 1',
    title: 'Explore Skills',
    description: 'Choose the video creation workflow that matches your content goals.',
    icon: Compass,
  },
  {
    step: 'STEP 2',
    title: 'Watch Demos',
    description: 'Explore actual sample videos to understand what you can create.',
    icon: Play,
  },
  {
    step: 'STEP 3',
    title: 'Tap Buy & Paste on Insta',
    description:
      'Click Buy Now to copy your skill message, open Instagram DM, and paste & send it.',
    icon: Instagram,
  },
  {
    step: 'STEP 4',
    title: 'Get Your Skill',
    description:
      'Complete payment using the UPI QR code and receive your digital product after payment confirmation.',
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-y border-slate-800/70 bg-[#0B1020]/55 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Layers className="h-3.5 w-3.5" />
            Simple Purchase Flow
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Get Started in 4 Simple Steps
          </h2>
        </div>

        {/* Horizontal timeline on desktop, vertical layout on mobile */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-12 right-12 top-10 hidden h-px bg-gradient-to-r from-[#3B82F6]/40 via-[#8B5CF6]/50 to-[#22D3EE]/40 lg:block" />

          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-slate-800/90 bg-[#101827] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-[#0B1020] text-[#22D3EE] shadow-lg shadow-blue-950/50">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-700 bg-[#07090D] px-3 py-1 text-[11px] font-bold tracking-wider text-slate-300">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#3B82F6]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#8B5CF6]/15 blur-3xl" />

          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center">
            <BrandLogo size="lg" />

            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                <UserCheck className="h-3.5 w-3.5" />
                About the Creator
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Welcome to Priyank Creates
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Priyank Creates is a digital skills platform focused on making AI-powered video
                creation workflows more accessible to aspiring creators.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                From mythology storytelling and 3D animation to faceless videos, our goal is to
                introduce practical digital skills through affordable products and actual video
                demonstrations.
              </p>
              <p className="mt-3 text-sm font-semibold tracking-wide text-white">
                Discover. Create. Grow.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BRAND.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:brightness-110"
                >
                  <Instagram className="h-4 w-4" />
                  Follow on Instagram
                </a>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0B1020] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#22D3EE]" />
                  Contact via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="border-t border-slate-800/70 bg-[#0B1020]/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Direct Support
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Have questions about a skill or need purchase assistance? Get in touch.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ContactCard channel="instagram" />
          <ContactCard channel="email" />
        </div>
      </div>
    </section>
  );
}

export function FAQSection({ limit }: { limit?: number }) {
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything You Need to Know
          </h2>
        </div>

        <FAQAccordion items={items} />

        {limit && limit < FAQS.length && (
          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0B1020] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-[#3B82F6]/50 hover:text-white"
            >
              View All {FAQS.length} Questions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function FinalCTASection() {
  return (
    <section className="pb-24 pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0B1020] via-[#101827] to-[#130f26] px-6 py-14 text-center shadow-2xl sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute left-1/4 top-0 h-56 w-56 -translate-y-1/2 rounded-full bg-[#3B82F6]/25 blur-[90px]" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-56 translate-y-1/2 rounded-full bg-[#8B5CF6]/25 blur-[90px]" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Create Something Amazing?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Explore AI-powered digital skills and discover new ways to create engaging content.
              Your creative journey starts here.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/skills"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 sm:w-auto"
              >
                Explore All Skills
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#07090D]/80 px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:w-auto"
              >
                Contact Priyank Creates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
