import { ExternalLink, Instagram, Mail } from 'lucide-react';
import { BRAND } from '../data/site';

interface ContactCardProps {
  channel: 'instagram' | 'email';
}

export function ContactCard({ channel }: ContactCardProps) {
  const isInstagram = channel === 'instagram';

  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#101827] p-6 transition-all duration-300 hover:border-[#3B82F6]/45 hover:shadow-xl hover:shadow-blue-950/30 sm:p-8">
      <div
        className={`pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full blur-3xl ${
          isInstagram ? 'bg-[#3B82F6]/15' : 'bg-[#8B5CF6]/15'
        }`}
      />

      <div className="relative">
        <div
          className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${
            isInstagram
              ? 'border-blue-400/30 bg-blue-500/15 text-[#22D3EE]'
              : 'border-violet-400/30 bg-violet-500/15 text-violet-300'
          }`}
        >
          {isInstagram ? <Instagram className="h-6 w-6" /> : <Mail className="h-6 w-6" />}
        </div>

        <div className="mb-2 flex items-center gap-2">
          <h3 className="text-xl font-bold text-white">
            {isInstagram ? 'Instagram (Primary Channel)' : 'Email Support'}
          </h3>
        </div>

        <p className="text-sm font-medium text-[#22D3EE]">
          {isInstagram ? BRAND.instagramUsername : BRAND.email}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
          {isInstagram
            ? 'Message us on Instagram for product information, purchase instructions, and direct support.'
            : 'Email us for questions and product-related assistance.'}
        </p>
      </div>

      <div className="relative mt-6 pt-2">
        {isInstagram ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={BRAND.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:brightness-110"
            >
              <Instagram className="h-4 w-4" />
              Message on Instagram
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
            <a
              href={BRAND.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              View Profile
            </a>
          </div>
        ) : (
          <a
            href={BRAND.emailHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0B1020] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#8B5CF6]/60 hover:bg-slate-900 sm:w-auto"
          >
            <Mail className="h-4 w-4 text-violet-300" />
            Send an Email
          </a>
        )}
      </div>
    </div>
  );
}
