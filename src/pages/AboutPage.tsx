import { ArrowRight, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function AboutPage() {
  usePageSeo({
    title: 'About',
    description: `Learn about ${siteConfig.fullName}, our client-owned setup standards, transparent pricing, and design philosophy.`,
    path: '/about',
  });

  return (
    <div className="py-12 md:py-16">
      <div className="site-container max-w-5xl">
        <Breadcrumbs items={[{ label: 'About' }]} />

        <section className="rounded-[2rem] border border-[#E2D5C4] bg-[#FFF9F0] p-8 sm:p-12">
          <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
            About {siteConfig.fullName}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
            Calm craftsmanship for modern digital foundations.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5F564B]">
            We built {siteConfig.fullName} as an antidote to noisy, aggressive digital marketplaces.
            Instead of selling questionable accounts or making hollow guarantees, we help founders,
            teams, and independent creators configure legitimate, client-owned digital tools cleanly.
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Ownership First',
              body: 'Every mailbox, storefront, domain, repository, and profile stays registered directly to your organization.',
            },
            {
              icon: Compass,
              title: 'Plain Language',
              body: 'Every package lists transparent per-tier scopes, requirements, and pricing with zero hidden fees.',
            },
            {
              icon: Sparkles,
              title: 'Honest Boundaries',
              body: 'We clearly separate what we configure from third-party platform decisions such as verification or policy reviews.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEE4D5] text-[#A66B42]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#29251F]">{card.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#71675A]">{card.body}</p>
              </div>
            );
          })}
        </section>

        <section className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#26231F] p-8 text-[#FAF5ED]">
          <div>
            <h2 className="font-display text-2xl font-bold">Explore our catalog or say hello.</h2>
            <p className="mt-1 text-sm text-[#C7BFB3]">
              Update business details anytime in <code className="text-[#C89462]">src/config/site.ts</code>.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#C89462] px-5 py-2.5 text-xs font-bold text-[#26231F]"
            >
              <span>Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-[#5B4F43] px-5 py-2.5 text-xs font-bold text-[#FAF5ED]"
            >
              Contact
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
