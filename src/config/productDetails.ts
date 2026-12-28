export type ProductDetailExtra = {
  requirements: string[];
  support: string;
  faq: { q: string; a: string }[];
  relatedGuideSlugs: string[];
};

const defaultDetail: ProductDetailExtra = {
  requirements: [
    'Client-owned domain or account access (never share raw banking details or SSNs).',
    'Primary contact email or preferred messaging handle for scheduling.',
    'Brief summary of your goals, current setup, and timeline.',
  ],
  support:
    'Includes written handover documentation and follow-up Q&A to clarify every configuration step completed under your ownership.',
  faq: [
    {
      q: 'Do you sell preverified accounts belonging to others?',
      a: 'No. Every offering is a legitimate configuration or consultation service applied strictly to your own client-owned assets.',
    },
    {
      q: 'How is payment handled?',
      a: 'This site does not collect online card payments. Confirmed-price packages generate a clear order summary you can send via WhatsApp, Telegram, or Email to confirm availability and next steps.',
    },
    {
      q: 'Are platform approvals guaranteed?',
      a: 'No. Third-party platforms independently review every business and user application. We help you prepare clean, accurate setups and consistent documentation.',
    },
  ],
  relatedGuideSlugs: ['choosing-digital-business-services'],
};

const specificDetails: Record<string, Partial<ProductDetailExtra>> = {
  'shopify-store-setup': {
    requirements: [
      'Your own Shopify account (or willingness to create one during kickoff).',
      'Logo, brand colors, product images, and confirmed product pricing.',
      'Shipping, return, and contact details for policy pages.',
    ],
    relatedGuideSlugs: ['shopify-launch-checklist', 'choosing-digital-business-services'],
  },
  'business-manager-setup': {
    requirements: [
      'Your own active Business Manager or ad account.',
      'Website URL where tracking events will be reviewed.',
      'Primary goal for the session (structure, permissions, or conversion events).',
    ],
    relatedGuideSlugs: ['social-media-branding'],
  },
  'reputation-management': {
    requirements: [
      'Public profile URL(s) where genuine customers leave reviews (e.g. Google or Trustpilot).',
      'Preferred post-delivery channel (email, SMS, or WhatsApp).',
      'Brand tone preferences for request and response scripts.',
    ],
    relatedGuideSlugs: ['genuine-customer-review-collection'],
  },
  'business-gmail-configuration': {
    relatedGuideSlugs: ['professional-business-email-setup'],
  },
  'kyc-process-consultation': {
    relatedGuideSlugs: ['understanding-business-verification'],
  },
};

export function getProductDetailExtra(slug: string): ProductDetailExtra {
  const extra = specificDetails[slug];
  if (!extra) return defaultDetail;
  return {
    requirements: extra.requirements ?? defaultDetail.requirements,
    support: extra.support ?? defaultDetail.support,
    faq: extra.faq ?? defaultDetail.faq,
    relatedGuideSlugs: extra.relatedGuideSlugs ?? defaultDetail.relatedGuideSlugs,
  };
}
