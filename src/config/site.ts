export const siteConfig = {
  name: 'Digital',
  nameSuffix: 'Marketing',
  fullName: 'Digital Marketing',
  tagline: 'INSTANT DISPATCH · CLIENT-OWNED CONFIGURATIONS',
  description:
    'Digital marketplace for email infrastructure, social setups, developer stacks, and e-commerce storefronts.',
  url: 'https://demodigitalmarketing.mahmudulhasanridoy3.workers.dev',
  currency: 'USD',
  announcement: 'Instant Direct Dispatch · 24/7 Support via Telegram & WhatsApp',
  developer: {
    label: 'RubiscoCoder(Hridoy)',
    url: 'https://t.me/WhyRubisco',
  },
  contact: {
    // Redirect endpoints (not displayed beside button labels)
    whatsapp: '8801715787895',
    whatsappUsername: '@who_hridoyy',
    telegram: 'WhyRubisco',
    email: 'contact@digitalmarketing.studio',
  },
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
};

export function isContactConfigured(channel: 'whatsapp' | 'telegram' | 'email'): boolean {
  return Boolean(siteConfig.contact[channel].trim());
}
