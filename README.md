# Solis Studio — Interactive Digital Marketplace & Service Website

A static React 19 + Vite + TypeScript + Tailwind CSS v4 digital marketplace featuring a full-viewport **3D Interactive Pendulum Hero** inspired by `https://smartduke.studio/demo/pendulum`, warm earthy luxury design tokens, Universal Two-Letter Product Display Naming, confirmed package pricing, a persistent localStorage cart with WhatsApp/Telegram/Email order summaries, a Markdown-powered blog, automated SEO generation, and Cloudflare Pages deployment config.

---

## 1. Installation

```bash
npm install
```

## 2. Local Development

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## 3. Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` runs:
1. TypeScript project build check (`tsc -b`)
2. Vite static production build into `dist/`
3. `node scripts/generate-seo.mjs` (writes `dist/sitemap.xml`, `dist/robots.txt`, `dist/rss.xml`, and route HTML shells with JSON-LD structured data)

## 4. Cloudflare Pages Deployment

Connect your GitHub repository in **Cloudflare Pages**:
- **Framework preset:** Vite (or None)
- **Build command:** `npm run build`
- **Output directory:** `dist`

SPA fallback routing and security headers are pre-configured in:
- `public/_redirects` (`/* /index.html 200`)
- `public/_headers` (CSP, HSTS, Referrer-Policy, Permissions-Policy, asset caching)

Preview branches automatically receive `noindex, nofollow` and `Disallow: /` in `robots.txt` when `CF_PAGES_BRANCH` is set to a branch other than `main` (or when `VITE_PREVIEW=true`).

## 5. Updating Brand Colors

Edit CSS variables inside `src/styles/theme.css` and TypeScript tokens inside `src/config/theme.ts`:
- `--background-primary`, `--background-secondary`, `--background-dark`
- `--surface-light`, `--surface-dark`
- `--text-primary`, `--text-secondary`, `--text-light`
- `--accent-primary`, `--accent-secondary`, `--accent-olive`, `--accent-clay`

## 6. Changing Pendulum Visuals

The Pendulum system lives in `src/components/hero/`:
- `PendulumHero.tsx` — orchestrates CSS vars, feature state, auto-shrink headline loop, SVG cord, wall shadow, grab hitbox, Customise drawer, and lazy-loaded Three.js scene.
- `PendulumScene.tsx` — exact Three.js glossy rounded-square tile (`ExtrudeGeometry`), torus eyelet ring, `PMREMGenerator` softbox studio lighting, dynamic `CanvasTexture` two-letter code / default mark, drag-and-throw spring-damper physics, and cord-axis `clip-path` wiping.
- `FeatureSelector.tsx` — floating translucent pill switcher.
- `PendulumCustomiseDrawer.tsx` — live swing speed, tile size, colour wipe, font, palette, and 2-letter code controls.
- `HeroFallback.tsx` — SVG/CSS fallback when WebGL is disabled or while Three.js loads.

## 7. Adding Hero Features

Append a new object to `heroFeatures` inside `src/config/heroFeatures.ts` with a unique `id`, two-letter uppercase `code`, `label`, `eyebrow`, `answer`, rotating `questions`, earthy palette (`background`, `background2`, `inkColor`, `paperColor`, `tileColor`), `wipe` flag, `fontId`, and CTAs.

## 8. Adding Products

Add entries to `products` in `src/config/catalog.ts`. Every offering **must**:
- Have a unique two-letter uppercase `code` (`^[A-Z]{2}$`)
- Have a unique `id` and `slug`
- Use `contactOnly: true` unless pricing is confirmed
- Accurately describe legitimate, client-owned setup/consultation services

## 9. Updating Prices

Confirmed pricing is stored directly on each product's `variations` array inside `src/config/catalog.ts`:
- **SH** — Shopify Store Design & Setup (`$199` Starter / `$349` Full Branded)
- **BM** — Business Manager & Ad Setup Consulting (`$49` Session / `$129` Full Funnel)
- **RM** — Organic Reputation & Review Funnel Setup (`$75` Starter / `$149` Multi-Channel)

## 10. Adding Blog Posts

Create a new Markdown file using the helper script:

```bash
npm run new-post -- "Your Article Title"
```

This creates `content/blog/your-article-title.md` with frontmatter. Vite automatically loads non-draft posts, computes reading time, word count, table of contents, heading anchors, and includes them in `sitemap.xml` and `rss.xml`.

## 11. Updating Contact Information

Edit `src/config/site.ts`:
```ts
contact: {
  whatsapp: '15551234567', // digits only with country code
  telegram: 'yourhandle',  // without @
  email: 'hello@yourdomain.com',
}
```
Until configured, order summaries and contact forms safely copy the formatted message to clipboard and remind visitors rather than using fabricated contact details.

## 12. Configuring SEO

Update `url`, `fullName`, and `description` in `src/config/site.ts` (or pass `SITE_URL` in Cloudflare Pages build environment variables). Rebuild with `npm run build` to regenerate `sitemap.xml`, `robots.txt`, `rss.xml`, and prerendered route HTML shells.

## 13. Replacing Placeholder Assets & Reviews

- Replace `public/favicon.svg` and add brand images inside `public/images/`.
- Publish genuine verified reviews only by adding entries to `content/reviews.json`. When empty, review counts and aggregate ratings stay hidden automatically.
