import type { PendulumFontId } from './theme';

export type HeroFeature = {
  id: string;
  code: string;
  label: string;
  eyebrow: string;
  title: string;
  answer: string;
  questions: string[];
  description: string;
  icon: string;
  objectType: string;
  background: string;
  background2: string;
  inkColor: string;
  paperColor: string;
  tileColor: string;
  accentColor: string;
  wipe: boolean;
  fontId: PendulumFontId;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
};

// Single signature Pendulum configuration covering all Digital Marketing catalog products
export const heroFeatures: HeroFeature[] = [
  {
    id: 'marketplace',
    code: 'DM',
    label: 'Digital Marketing',
    eyebrow: 'INSTANT DIRECT DISPATCH · NO SIGNUP REQUIRED · 24/7 SUPPORT',
    title: 'Digital Marketing Marketplace',
    answer: 'WE GOT YOU.',
    questions: [
      'NEED GMAIL?',
      'NEED GOOGLE VOICE?',
      'NEED OUTLOOK?',
      'NEED LINKEDIN?',
      'NEED GITHUB?',
      'NEED SHOPIFY?',
      'NEED AD SETUP?',
      'NEED REVIEWS?',
    ],
    description:
      'One-stop digital marketplace for email setups, social profiles, developer stacks, e-commerce stores, and marketing infrastructure.',
    icon: 'shopping-bag',
    objectType: 'code-tile',
    background: '#C46335',
    background2: '#26231F',
    inkColor: '#3A1506',
    paperColor: '#FFF9F0',
    tileColor: '#241108',
    accentColor: '#C46335',
    wipe: false,
    fontId: 'archivo',
    primaryCta: { label: 'Explore Catalog', href: '/catalog' },
    secondaryCta: { label: 'Contact Desk', href: '/contact' },
  },
];

export const defaultHeroFeature = heroFeatures[0];

export function getHeroFeatureById(id: string): HeroFeature {
  return heroFeatures.find((item) => item.id === id) ?? defaultHeroFeature;
}
