import { useEffect } from 'react';
import { seoDefaults } from '@/config/seo';

type SeoOptions = {
  title: string;
  description?: string;
  path?: string;
  type?: 'website' | 'article' | 'product';
  noindex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
};

export function usePageSeo({
  title,
  description,
  path,
  type = 'website',
  noindex,
  schema,
}: SeoOptions): void {
  useEffect(() => {
    const fullTitle =
      title === seoDefaults.defaultTitle
        ? title
        : seoDefaults.titleTemplate.replace('%s', title);
    document.title = fullTitle;

    const descText = description || seoDefaults.defaultDescription;
    const cleanPath = path ? (path.startsWith('/') ? path : `/${path}`) : window.location.pathname;
    const fullUrl = `${seoDefaults.baseUrl}${cleanPath}`;

    setMetaTag('name', 'description', descText);
    setMetaTag('property', 'og:site_name', seoDefaults.siteName);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', descText);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:image', `${seoDefaults.baseUrl}${seoDefaults.ogImage}`);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', descText);

    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // Dynamic JSON-LD structured data
    const existingScript = document.getElementById('dynamic-page-jsonld');
    if (schema) {
      const script =
        existingScript ??
        Object.assign(document.createElement('script'), {
          id: 'dynamic-page-jsonld',
          type: 'application/ld+json',
        });
      script.textContent = JSON.stringify(schema);
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, type, noindex, schema]);
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}
