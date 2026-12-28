/** The site lives under this path (`base` in astro.config.mjs). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const SITE = {
  name: 'Promptreel Bootcamp',
  url: 'https://www.tryedgegrowth.com/promptreel',
  /** Every Join button uses this. Swap in the checkout or community link when it exists. */
  joinUrl: '/#pricing',
  supportEmail: 'support@edgecoms.com',
  logo: '/media/logo.png',
};

/** Trackers and the cookie banner only load when PUBLIC_ANALYTICS=true and the matching ID is filled in. */
export const ANALYTICS = {
  enabled: import.meta.env.PUBLIC_ANALYTICS === 'true',
  ga4: '',
  gtm: '',
  ahrefs: '',
  cloudflare: '',
  yandexVerification: '',
};

export const NAV = [
  { href: '/blog/', label: 'Blog' },
  { href: '/curriculum/', label: 'Curriculum' },
  { href: '/results/', label: 'Results' },
  { href: '/community/', label: 'Community' },
  { href: '/faq/', label: 'FAQ' },
];

/** Blog categories that have their own listing page at /blog/tag/<slug>/. */
export const CATEGORIES = [
  { slug: 'foundations-tools', name: 'Foundations & Tools' },
  { slug: 'visual-production', name: 'Visual Production' },
  { slug: 'audio-voice', name: 'Audio & Voice' },
  { slug: 'formats-monetization', name: 'Formats & Monetization' },
  { slug: 'distribution-growth', name: 'Distribution & Growth' },
  { slug: 'platform-strategy', name: 'Platform Strategy' },
];
