export type Category = {
  id: string;
  slug: string;
  code: string; // Two-letter uppercase display code
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  heroFeature: string;
  accentColor: string;
  seoTitle: string;
  seoDescription: string;
};

export const categories: Category[] = [
  {
    id: 'email',
    slug: 'email',
    code: 'GM',
    name: 'Email & Productivity',
    shortDescription: 'Business mailboxes, migrations & DNS authentication.',
    description:
      'Client-owned email configuration, custom domain routing, Workspace setup, and SPF/DKIM/DMARC deliverability guidance.',
    icon: 'mail',
    heroFeature: 'email',
    accentColor: '#A66B42',
    seoTitle: 'Email & Productivity Setup Services',
    seoDescription: 'Professional business Gmail, Outlook, Workspace, and email deliverability configuration services.',
  },
  {
    id: 'social',
    slug: 'social',
    code: 'IG',
    name: 'Social Media & Marketing',
    shortDescription: 'Profiles, branding & Business Manager consulting.',
    description:
      'Cohesive business profile setups, branding systems, content pillars, and confirmed-price ad setup consulting.',
    icon: 'share-2',
    heroFeature: 'social',
    accentColor: '#B8795A',
    seoTitle: 'Social Media & Marketing Configuration',
    seoDescription: 'Business profile setup, social branding, and Business Manager consulting services.',
  },
  {
    id: 'developer',
    slug: 'developer',
    code: 'GH',
    name: 'Developer Resources',
    shortDescription: 'GitHub optimization, starter templates & static sites.',
    description:
      'Clean repository standards, static hosting setup, developer portfolio templates, and engineering branding packages.',
    icon: 'code-2',
    heroFeature: 'developer',
    accentColor: '#4E5847',
    seoTitle: 'Developer Resources & Static Setup',
    seoDescription: 'GitHub configuration, website starter templates, and static site setup packages.',
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce',
    code: 'SH',
    name: 'E-Commerce Solutions',
    shortDescription: 'Shopify storefronts, theme tuning & SEO.',
    description:
      'Complete client-owned storefront setup from confirmed-price starter builds to full branded stores with SEO and apps.',
    icon: 'store',
    heroFeature: 'ecommerce',
    accentColor: '#777B55',
    seoTitle: 'E-Commerce & Shopify Setup Services',
    seoDescription: 'Starter and full branded Shopify store setup, theme customization, and e-commerce SEO.',
  },
  {
    id: 'fintech',
    slug: 'fintech',
    code: 'PP',
    name: 'Banking & Fintech Assistance',
    shortDescription: 'Client-owned wallet & payment setup consultation.',
    description:
      'Guided setup consultation for your own business wallets and payment platforms. No preverified accounts sold.',
    icon: 'wallet',
    heroFeature: 'fintech',
    accentColor: '#C89462',
    seoTitle: 'Banking & Fintech Setup Consultation',
    seoDescription: 'Legitimate setup consultation for client-owned PayPal, Payoneer, Wise, and payment integrations.',
  },
  {
    id: 'verification',
    slug: 'verification',
    code: 'KY',
    name: 'Business Verification & Compliance',
    shortDescription: 'Documentation prep & merchant compliance reviews.',
    description:
      'Structured preparation guidance for legitimate business reviews and payment onboarding. Approval is always decided by the platform.',
    icon: 'file-check-2',
    heroFeature: 'verification',
    accentColor: '#777B55',
    seoTitle: 'Business Verification & Compliance Guidance',
    seoDescription: 'KYC preparation, document checklists, and merchant compliance readiness reviews.',
  },
  {
    id: 'reputation',
    slug: 'reputation',
    code: 'RM',
    name: 'Reputation Management',
    shortDescription: 'Ethical review funnels & genuine feedback kits.',
    description:
      'Respectful post-delivery review funnels, templates, and feedback automation built strictly around genuine customers.',
    icon: 'star',
    heroFeature: 'reputation',
    accentColor: '#C89462',
    seoTitle: 'Organic Reputation & Review Funnel Services',
    seoDescription: 'Confirmed-price starter review funnels and multi-channel reputation kits for genuine customer reviews.',
  },
  {
    id: 'apple',
    slug: 'apple',
    code: 'AI',
    name: 'Apple & Device Services',
    shortDescription: 'Apple ID, recovery & device setup guidance.',
    description:
      'Practical assistance configuring Apple Business accounts, client-owned Apple IDs, recovery workflows, and devices.',
    icon: 'smartphone',
    heroFeature: 'apple',
    accentColor: '#655A4E',
    seoTitle: 'Apple & Device Setup Assistance',
    seoDescription: 'Apple ID setup assistance, recovery guidance, and business device configuration.',
  },
  {
    id: 'custom',
    slug: 'custom',
    code: 'CS',
    name: 'Consulting & Custom Solutions',
    shortDescription: 'Bespoke bundles, audits & enterprise setup.',
    description:
      'Tailored technical configuration, bulk team rollouts, and dedicated strategy sessions quoted directly to your scope.',
    icon: 'sparkles',
    heroFeature: 'custom',
    accentColor: '#A66B42',
    seoTitle: 'Custom Digital Solutions & Consulting',
    seoDescription: 'Bespoke digital setups, bulk service packages, and enterprise configuration assistance.',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
