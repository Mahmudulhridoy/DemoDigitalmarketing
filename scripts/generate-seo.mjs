import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const blogDir = path.join(root, 'content', 'blog');
const siteFile = path.join(root, 'src', 'config', 'site.ts');
const catalogFile = path.join(root, 'src', 'config', 'catalog.ts');
const categoriesFile = path.join(root, 'src', 'config', 'categories.ts');
const servicesFile = path.join(root, 'src', 'config', 'services.ts');

if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run vite build first.');
  process.exit(1);
}

const siteRaw = fs.readFileSync(siteFile, 'utf8');
const urlMatch = siteRaw.match(/url:\s*'([^']+)'/);
const nameMatch = siteRaw.match(/fullName:\s*'([^']+)'/);
const descMatch = siteRaw.match(/description:\s*\n?\s*'([^']+)'/);

const baseUrl = (process.env.SITE_URL || urlMatch?.[1] || 'https://digitalmarketing.studio').replace(/\/$/, '');
const brandName = nameMatch?.[1] || 'Digital Marketing';
const brandDesc =
  descMatch?.[1] || 'Digital marketplace for email infrastructure, social setups, developer stacks, and e-commerce storefronts.';

const isPreview =
  process.env.VITE_PREVIEW === 'true' ||
  (Boolean(process.env.CF_PAGES_BRANCH) && process.env.CF_PAGES_BRANCH !== 'main');

function extractProducts() {
  const raw = fs.readFileSync(catalogFile, 'utf8');
  const blocks = raw.split(/\n  \{\n/).slice(1);
  const items = [];
  for (const b of blocks) {
    const slug = b.match(/slug:\s*'([^']+)'/)?.[1];
    const name = b.match(/name:\s*'([^']+)'/)?.[1];
    const code = b.match(/code:\s*'([^']+)'/)?.[1];
    const desc = b.match(/subtitle:\s*'([^']+)'/)?.[1];
    const priceStr = b.match(/basePrice:\s*([\d.]+)/)?.[1];
    if (slug && name) {
      items.push({
        slug,
        name,
        code: code || '',
        description: desc || brandDesc,
        price: priceStr ? Number(priceStr) : undefined,
      });
    }
  }
  return items;
}

function extractCategories() {
  const raw = fs.readFileSync(categoriesFile, 'utf8');
  const blocks = raw.split(/\n  \{\n/).slice(1);
  const items = [];
  for (const b of blocks) {
    const slug = b.match(/slug:\s*'([^']+)'/)?.[1];
    const name = b.match(/name:\s*'([^']+)'/)?.[1];
    const desc = b.match(/seoDescription:\s*'([^']+)'/)?.[1];
    if (slug && name) {
      items.push({ slug, name, description: desc || brandDesc });
    }
  }
  return items;
}

function extractFieldValues(filePath, field) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const regex = new RegExp(`${field}:\\s*'([^']+)'`, 'g');
  const results = [];
  let m;
  while ((m = regex.exec(raw)) !== null) {
    results.push(m[1]);
  }
  return Array.from(new Set(results));
}

function readBlogPosts() {
  if (!fs.existsSync(blogDir)) return [];
  return fs
    .readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(blogDir, file), 'utf8').replace(/\r\n/g, '\n');
      const fmMatch = /^---\n([\s\S]*?)\n---/.exec(raw);
      const fm = fmMatch ? fmMatch[1] : '';
      const get = (k) => {
        const mm = new RegExp(`^${k}:\\s*"?([^"\\n]+)"?$`, 'm').exec(fm);
        return mm ? mm[1].trim() : '';
      };
      if (get('draft') === 'true') return null;
      return {
        slug,
        title: get('title') || slug,
        description: get('description') || '',
        date: get('date') || new Date().toISOString().slice(0, 10),
      };
    })
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

const products = extractProducts();
const categories = extractCategories();
const serviceSlugs = extractFieldValues(servicesFile, 'slug');
const posts = readBlogPosts();

const staticRoutes = [
  { path: '/', title: `${brandName} — Digital Marketplace & Setup Services`, description: brandDesc },
  { path: '/catalog', title: `Catalog | ${brandName}`, description: 'Browse all digital setup packages across Fresh, 2FA Hardened, 1Yr+ Legacy, and Agency tiers.' },
  { path: '/categories', title: `Categories | ${brandName}`, description: 'Explore digital categories across email, voice, social, developer, e-commerce, fintech, and reputation.' },
  { path: '/services', title: `Services | ${brandName}`, description: 'Professional digital configuration, e-commerce builds, and technical setup services.' },
  { path: '/blog', title: `Blog & Guides | ${brandName}`, description: 'Practical checklists for business email, Shopify launches, social branding, and compliance.' },
  { path: '/about', title: `About | ${brandName}`, description: `Learn about ${brandName} and our client-owned setup standards.` },
  { path: '/contact', title: `Contact | ${brandName}`, description: 'Connect directly via WhatsApp, Telegram, or Gmail for fast order dispatch.' },
  { path: '/faq', title: `FAQ | ${brandName}`, description: 'Frequently asked questions about ordering, package options, and support.' },
  { path: '/feedback', title: `Customer Reviews | ${brandName}`, description: 'Verified customer reviews and feedback submission portal.' },
  { path: '/reviews', title: `Customer Reviews | ${brandName}`, description: 'Verified customer reviews and feedback submission portal.' },
  { path: '/terms', title: `Terms of Service | ${brandName}`, description: 'Terms of service.' },
  { path: '/privacy', title: `Privacy Policy | ${brandName}`, description: 'Privacy policy.' },
  { path: '/refund', title: `Refund Policy | ${brandName}`, description: 'Refund and 7-day configuration remediation policy.' },
];

const sitemapUrls = [
  ...staticRoutes.filter((r) => r.path !== '/reviews').map((r) => r.path),
  ...categories.map((c) => `/categories/${c.slug}`),
  ...products.map((p) => `/product/${p.slug}`),
  ...serviceSlugs.map((s) => `/services/${s}`),
  ...posts.map((p) => `/blog/${p.slug}`),
];

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// 1. sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (p) => `  <url>
    <loc>${escapeXml(baseUrl + p)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p === '/' || p === '/catalog' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p.startsWith('/product/') ? '0.85' : '0.7'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. robots.txt
const robotsTxt = isPreview
  ? `User-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\nDisallow: /cart\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// 3. rss.xml
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(brandName)} — Blog</title>
    <link>${escapeXml(baseUrl)}/blog</link>
    <description>${escapeXml(brandDesc)}</description>
${posts
  .map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${escapeXml(baseUrl)}/blog/${escapeXml(p.slug)}</link>
      <guid>${escapeXml(baseUrl)}/blog/${escapeXml(p.slug)}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${escapeXml(p.description)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');

// 4. Prerendered static HTML shells for core pages, categories, products & blog posts
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brandName,
  url: baseUrl,
  description: brandDesc,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: brandName,
  url: baseUrl,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${baseUrl}/catalog?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

function injectMeta(html, routePath, title, desc, schemas) {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeXml(title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeXml(desc)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeXml(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeXml(desc)}" />`
    );

  const fullUrl = escapeXml(baseUrl + routePath);
  const canonical = `<link rel="canonical" href="${fullUrl}" />\n    <meta property="og:url" content="${fullUrl}" />`;
  const robotsMeta = isPreview ? `<meta name="robots" content="noindex, nofollow" />` : '';
  const ldJson = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n    ');

  out = out.replace('</head>', `    ${canonical}\n    ${robotsMeta}\n    ${ldJson}\n  </head>`);
  return out;
}

fs.writeFileSync(
  path.join(distDir, 'index.html'),
  injectMeta(templateHtml, '/', staticRoutes[0].title, staticRoutes[0].description, [
    orgSchema,
    websiteSchema,
  ]),
  'utf8'
);

for (const route of staticRoutes) {
  if (route.path === '/') continue;
  const dir = path.join(distDir, route.path.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: route.title.split(' | ')[0], item: baseUrl + route.path },
    ],
  };
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    injectMeta(templateHtml, route.path, route.title, route.description, [orgSchema, breadcrumb]),
    'utf8'
  );
}

for (const cat of categories) {
  const routePath = `/categories/${cat.slug}`;
  const dir = path.join(distDir, 'categories', cat.slug);
  fs.mkdirSync(dir, { recursive: true });
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${baseUrl}/categories` },
      { '@type': 'ListItem', position: 3, name: cat.name, item: baseUrl + routePath },
    ],
  };
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    injectMeta(templateHtml, routePath, `${cat.name} | ${brandName}`, cat.description, [
      orgSchema,
      breadcrumb,
    ]),
    'utf8'
  );
}

for (const prod of products) {
  const routePath = `/product/${prod.slug}`;
  const dir = path.join(distDir, 'product', prod.slug);
  fs.mkdirSync(dir, { recursive: true });
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: prod.name,
    sku: prod.code || prod.slug,
    description: prod.description,
    brand: { '@type': 'Brand', name: brandName },
    ...(typeof prod.price === 'number'
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: prod.price.toFixed(2),
            availability: 'https://schema.org/InStock',
            url: baseUrl + routePath,
          },
        }
      : {}),
  };
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    injectMeta(templateHtml, routePath, `${prod.name} | ${brandName}`, prod.description, [
      orgSchema,
      productSchema,
    ]),
    'utf8'
  );
}

for (const post of posts) {
  const routePath = `/blog/${post.slug}`;
  const dir = path.join(distDir, 'blog', post.slug);
  fs.mkdirSync(dir, { recursive: true });
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: brandName },
    mainEntityOfPage: baseUrl + routePath,
  };
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    injectMeta(templateHtml, routePath, `${post.title} | ${brandName}`, post.description, [
      orgSchema,
      articleSchema,
    ]),
    'utf8'
  );
}

console.log(
  `SEO build complete: ${sitemapUrls.length} sitemap URLs (${products.length} products, ${categories.length} categories, ${posts.length} posts), preview=${isPreview}`
);
