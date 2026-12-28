export type FAQItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    id: 'no-registration',
    category: 'Ordering',
    question: 'Do I need to create an account to place an order?',
    answer:
      'No signup is needed. Select your preferred package option and quantity on any product, then send your order directly via WhatsApp or Telegram.',
  },
  {
    id: 'tier-options',
    category: 'Options',
    question: 'What package tiers are available on products?',
    answer:
      'Most products include Fresh Starter, 2FA Hardened, 1Yr+ Legacy Workspace, and multi-unit Agency Pack options so you can match your exact workflow.',
  },
  {
    id: 'dispatch-speed',
    category: 'Delivery',
    question: 'How fast are orders delivered?',
    answer:
      'Standard email, voice, and social configurations typically start the same day, while full storefront builds follow the timeline shown on each product.',
  },
  {
    id: 'replacement-policy',
    category: 'Support',
    question: 'What does your 7-Day Support Policy cover?',
    answer:
      'If any delivered configuration misses an agreed checklist item, reach out on WhatsApp or Telegram within 7 days and we will fix it promptly at no extra cost.',
  },
  {
    id: 'bulk-orders',
    category: 'Bulk',
    question: 'Do you offer bulk rates for agencies and teams?',
    answer:
      'Yes. Choose an Agency Pack option directly on any product or message us on Telegram or WhatsApp for custom volume pricing.',
  },
];
