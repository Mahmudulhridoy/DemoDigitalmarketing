import { siteConfig } from './site';

export const seoDefaults = {
  siteName: siteConfig.fullName,
  titleTemplate: `%s | ${siteConfig.fullName}`,
  defaultTitle: `${siteConfig.fullName} — Digital Marketplace & Configuration Services`,
  defaultDescription: siteConfig.description,
  baseUrl: siteConfig.url,
  ogImage: '/og-image.png',
};
