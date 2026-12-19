export const BRAND = {
  name: 'Priyank Creates',
  tagline: 'Create Viral Content. Just ₹99.',
  logoPath: '/images/logo.webp',
  logoAlt: 'Priyank Creates official creator portrait logo',
  instagramUsername: '@priyankcreates.io',
  instagramProfileUrl: 'https://www.instagram.com/priyankcreates.io/',
  instagramDmUrl: 'https://ig.me/m/priyankcreates.io/',
  email: 'priyankchandel2014@gmail.com',
  emailHref: 'mailto:priyankchandel2014@gmail.com',
  currencySymbol: '₹',
  copyrightYear: 2026,
  purchaseNote:
    'Copy the pre-written message, open Instagram DM, paste and send it. We will share the ₹99 UPI QR code and deliver your skill after confirmation.',
} as const;

export function buildInstagramDmUrl(message: string): string {
  return `${BRAND.instagramDmUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Skills', to: '/skills' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms' },
  { label: 'Refund Policy', to: '/refund-policy' },
] as const;
