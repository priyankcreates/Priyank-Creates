import { Link } from 'react-router-dom';
import { AlertTriangle, FileText } from 'lucide-react';
import { BRAND } from '../data/site';
import { usePageMeta } from '../utils/seo';

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalLayoutProps {
  badge?: string;
  title: string;
  subtitle: string;
  draftBanner?: string;
  sections: LegalSection[];
}

function LegalLayout({
  badge = 'Policy & Information',
  title,
  subtitle,
  draftBanner,
  sections,
}: LegalLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
          <FileText className="h-3.5 w-3.5" />
          {badge}
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-[#94A3B8] sm:text-base">{subtitle}</p>
      </div>

      {draftBanner && (
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <p className="font-semibold text-amber-100">Creator Review Notice</p>
            <p className="mt-1 leading-relaxed text-amber-200/90">{draftBanner}</p>
          </div>
        </div>
      )}

      <div className="space-y-6 rounded-3xl border border-slate-800/90 bg-[#101827] p-6 sm:p-10">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-2.5 border-b border-slate-800/70 pb-6 last:border-b-0 last:pb-0">
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {p}
              </p>
            ))}
          </section>
        ))}

        <div className="border-t border-slate-800/80 pt-6 text-xs text-slate-400">
          Questions about this policy? Contact{' '}
          <a href={BRAND.emailHref} className="text-[#22D3EE] hover:underline">
            {BRAND.email}
          </a>{' '}
          or message{' '}
          <a
            href={BRAND.instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#22D3EE] hover:underline"
          >
            {BRAND.instagramUsername}
          </a>{' '}
          on Instagram. Return to{' '}
          <Link to="/" className="text-white underline">
            Home
          </Link>
          .
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy | Priyank Creates',
    description: 'Editable Privacy Policy draft for Priyank Creates digital skills marketplace.',
  });

  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How Priyank Creates handles communication and purchase verification details."
      sections={[
        {
          heading: '1. Overview & Website Data',
          paragraphs: [
            'Priyank Creates operates as a static informational marketplace showcasing three digital skills priced at ₹99 each. This website does not require user account registration, login credentials, or on-site checkout forms.',
          ],
        },
        {
          heading: '2. Information Shared During Manual Purchase',
          paragraphs: [
            'Purchases are initiated manually through Instagram Direct Messages (@priyankcreates.io) or email (priyankchandel2014@gmail.com). When you contact us to purchase a digital skill, you may share your Instagram handle, email address, and UPI payment confirmation details.',
            'This information is used solely to verify your ₹99 payment, deliver the purchased digital skill, and provide product-related support.',
          ],
        },
        {
          heading: '3. Third-Party Platforms',
          paragraphs: [
            'When you click Instagram DM or email links, you interact with external services (Instagram / Meta or your email provider) governed by their respective privacy policies.',
          ],
        },
        {
          heading: '4. Data Retention & Contact',
          paragraphs: [
            'We do not sell or rent customer contact details to third parties. For questions or requests regarding your communication records, email priyankchandel2014@gmail.com.',
          ],
        },
      ]}
    />
  );
}

export function TermsPage() {
  usePageMeta({
    title: 'Terms and Conditions | Priyank Creates',
    description:
      'Editable Terms and Conditions draft covering ₹99 one-time pricing, manual UPI verification, and digital skill delivery at Priyank Creates.',
  });

  return (
    <LegalLayout
      title="Terms and Conditions"
      subtitle="Terms governing the purchase and use of ₹99 digital skills from Priyank Creates."
      sections={[
        {
          heading: '1. Digital Products & Pricing',
          paragraphs: [
            'Priyank Creates offers three digital skills: Mythology Reel Skill, Blender Story Shorts Skill, and Stickman Animated Video Skill. Each digital skill is priced at ₹99 as a one-time purchase with no recurring subscription fees.',
          ],
        },
        {
          heading: '2. Purchase, UPI Payment & Manual Delivery',
          paragraphs: [
            'All purchases are processed manually through Instagram DM (@priyankcreates.io). After you send a product-specific purchase message, we share a UPI QR code for the ₹99 payment.',
            'Once payment is completed and transaction details are manually verified, the digital skill is delivered manually via Instagram or email.',
          ],
        },
        {
          heading: '3. Third-Party AI Tools & Software',
          paragraphs: [
            'Digital skills provide workflows designed for compatible AI agents and third-party tools (such as Claude AI, Google Antigravity, Muse AI, ForgeGUI, or Blender, depending on the product). Third-party tools are subject to their own terms, usage limits, pricing, and hardware requirements.',
          ],
        },
        {
          heading: '4. No Guaranteed Views or Outcomes',
          paragraphs: [
            'Sample videos demonstrate creative possibilities, not guaranteed performance. Social media reach, views, engagement, and output speed depend on content quality, audience interest, computer hardware, and platform behavior.',
          ],
        },
        {
          heading: '5. Permitted Use',
          paragraphs: [
            'Purchased skills are intended for your own content creation use. Redistribution, unauthorized resale, or public sharing of the skill files is prohibited.',
          ],
        },
      ]}
    />
  );
}

export function RefundPolicyPage() {
  usePageMeta({
    title: 'Refund Policy | Priyank Creates',
    description:
      'No-refund policy for ₹99 digital skills purchased from Priyank Creates after payment verification and delivery.',
  });

  return (
    <LegalLayout
      title="Refund Policy"
      subtitle="All ₹99 digital skill sales at Priyank Creates are final and non-refundable."
      sections={[
        {
          heading: '1. Nature of Digital Products',
          paragraphs: [
            'All products offered by Priyank Creates (Mythology Reel Skill, Blender Story Shorts Skill, and Stickman Animated Video Skill) are non-tangible, deliverable digital skills priced at ₹99 one-time.',
          ],
        },
        {
          heading: '2. Before Purchasing',
          paragraphs: [
            'Visitors are encouraged to review the skill descriptions, compatible AI agents/software requirements, hardware notes, and available demo videos on the website before completing a ₹99 UPI payment.',
          ],
        },
        {
          heading: '3. Strict No-Refund Policy',
          paragraphs: [
            'Due to the digital and non-returnable nature of these skills, all sales are final. Once a ₹99 payment is verified and the digital skill is delivered via Instagram DM or email, no refunds, returns, or exchanges will be issued.',
            'Exceptions apply solely in the case of a verified duplicate UPI payment for the same order or an unresolved delivery failure on our end.',
          ],
        },
        {
          heading: '4. Payment Verification & Support',
          paragraphs: [
            'If you experience an issue during manual UPI verification or product delivery, contact @priyankcreates.io on Instagram or email priyankchandel2014@gmail.com with your transaction details.',
          ],
        },
      ]}
    />
  );
}
