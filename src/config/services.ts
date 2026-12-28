export type ServiceItem = {
  id: string;
  slug: string;
  code: string; // Two-letter uppercase display code
  title: string;
  category: string;
  icon: string;
  summary: string;
  description: string;
  deliverables: string[];
  timeline: string;
  startingPrice?: number;
  priceLabel: string;
  featuredSpan?: 'wide' | 'normal';
  relatedProductSlug?: string;
};

export const services: ServiceItem[] = [
  {
    id: 'ecommerce-service',
    slug: 'e-commerce-storefronts',
    code: 'SH',
    title: 'E-Commerce Storefronts',
    category: 'E-Commerce',
    icon: 'store',
    summary: 'Calm, conversion-ready Shopify builds designed around speed and clarity.',
    description:
      'From starter launches to full branded storefronts with SEO metadata, essential apps, and mobile-first navigation. Every store stays 100% under your ownership.',
    deliverables: [
      'Responsive theme setup & brand palette',
      'Navigation, collections & core policy pages',
      'SEO metadata & domain connection check',
      'Launch QA on mobile & desktop',
    ],
    timeline: '3–7 business days',
    startingPrice: 199,
    priceLabel: 'From $199',
    featuredSpan: 'wide',
    relatedProductSlug: 'shopify-store-setup',
  },
  {
    id: 'digital-marketing-service',
    slug: 'digital-marketing-consulting',
    code: 'BM',
    title: 'Digital Marketing & Ad Setup',
    category: 'Digital Marketing',
    icon: 'layers',
    summary: 'Clean Business Manager foundations, roles, and conversion event tracking.',
    description:
      'Hands-on 1-on-1 sessions and full funnel tracking configurations so your paid campaigns stand on reliable measurement and clear asset ownership.',
    deliverables: [
      'Asset hierarchy & backup admin hygiene',
      'Pixel / conversion event mapping',
      'Tracking QA & launch checklist',
    ],
    timeline: '1–3 business days',
    startingPrice: 49,
    priceLabel: 'From $49',
    featuredSpan: 'normal',
    relatedProductSlug: 'business-manager-setup',
  },
  {
    id: 'reputation-service',
    slug: 'reputation-review-funnels',
    code: 'RM',
    title: 'Reputation Management',
    category: 'Reputation Management',
    icon: 'star',
    summary: 'Ethical post-delivery review funnels built exclusively for real customers.',
    description:
      'Collect honest public feedback naturally with concise invitation sequences, neutral links, QR card layouts, and thoughtful reply frameworks.',
    deliverables: [
      'Post-delivery timing & link setup',
      'Email & message request templates',
      'Public reply tone guidelines',
    ],
    timeline: '2–4 business days',
    startingPrice: 75,
    priceLabel: 'From $75',
    featuredSpan: 'normal',
    relatedProductSlug: 'reputation-management',
  },
  {
    id: 'website-dev-service',
    slug: 'website-development',
    code: 'SW',
    title: 'Website Development',
    category: 'Website Development',
    icon: 'globe',
    summary: 'Fast static React websites deployed cleanly on Cloudflare Pages.',
    description:
      'Modern, config-driven websites engineered with accessibility, clean SEO structure, security headers, and zero unnecessary server bloat.',
    deliverables: [
      'Custom React + Tailwind v4 architecture',
      'Cloudflare Pages CI & SPA redirects',
      'Sitemap, robots & structured metadata',
    ],
    timeline: 'Scoped per project',
    priceLabel: 'Request a Quote',
    featuredSpan: 'wide',
    relatedProductSlug: 'static-website-setup',
  },
  {
    id: 'business-config-service',
    slug: 'business-configuration',
    code: 'GM',
    title: 'Business Configuration',
    category: 'Business Configuration',
    icon: 'mail',
    summary: 'Domain DNS, custom mailboxes, authentication records & team hygiene.',
    description:
      'Organize business email, Workspace routing, SPF/DKIM/DMARC records, and role-based aliases cleanly before your team scales.',
    deliverables: [
      'DNS & authentication record setup',
      'Role-based alias structure',
      'Security & handover guide',
    ],
    timeline: '1–3 business days',
    priceLabel: 'Contact for Pricing',
    relatedProductSlug: 'business-gmail-configuration',
  },
  {
    id: 'tech-support-service',
    slug: 'technical-support',
    code: 'AI',
    title: 'Technical Support & Devices',
    category: 'Technical Support',
    icon: 'smartphone',
    summary: 'Guided Apple ID, recovery orientation & clean device setup.',
    description:
      'Patient, practical technical assistance helping owners organize recovery options, 2FA hygiene, and work/personal device boundaries.',
    deliverables: [
      '1-on-1 guided troubleshooting session',
      'Security & backup checklist',
      'Plain-language summary notes',
    ],
    timeline: '1–2 business days',
    priceLabel: 'Contact for Pricing',
    relatedProductSlug: 'apple-id-assistance',
  },
  {
    id: 'seo-service',
    slug: 'search-engine-optimization',
    code: 'ES',
    title: 'SEO Foundations',
    category: 'SEO',
    icon: 'search',
    summary: 'Technical hygiene, metadata, internal linking & honest structured data.',
    description:
      'Strengthen organic discoverability across service and storefront pages with clean headings, crawlable links, sitemaps, and authentic schema.',
    deliverables: [
      'Title & meta description mapping',
      'Internal linking & breadcrumb audit',
      'Schema & sitemap generation',
    ],
    timeline: '3–5 business days',
    priceLabel: 'Contact for Pricing',
    relatedProductSlug: 'ecommerce-seo',
  },
  {
    id: 'developer-service',
    slug: 'developer-services',
    code: 'GH',
    title: 'Developer Services',
    category: 'Developer Services',
    icon: 'code-2',
    summary: 'GitHub polish, starter templates & engineering branding packages.',
    description:
      'Present repositories, documentation, and portfolios clearly so clients and collaborators immediately trust your technical craft.',
    deliverables: [
      'Profile & README curation',
      'Branch protection defaults',
      'Starter template setup',
    ],
    timeline: '1–3 business days',
    priceLabel: 'Contact for Pricing',
    relatedProductSlug: 'github-profile-configuration',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
