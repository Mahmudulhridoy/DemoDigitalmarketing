import { ArrowRight, Check, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getServiceBySlug, services } from '@/config/services';
import { useInquiry } from '@/hooks/useInquiry';
import { DynamicIcon } from '@/lib/icons';
import { usePageSeo } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmptyState } from '@/components/ui/EmptyState';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);
  const openInquiry = useInquiry((s) => s.openInquiry);

  usePageSeo({
    title: service ? `${service.code} — ${service.title}` : 'Service Not Found',
    description: service?.summary ?? 'Service details not found.',
    path: `/services/${slug}`,
  });

  if (!service) {
    return (
      <div className="site-container py-20">
        <EmptyState
          title="Service not found"
          description="Explore our full directory of studio services."
          actionLabel="View Services"
          actionHref="/services"
        />
      </div>
    );
  }

  const others = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs
          items={[
            { label: 'Services', href: '/services' },
            { label: service.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#26231F] font-display text-2xl font-extrabold text-[#FAF5ED]">
                  {service.code}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE4D5] text-[#A66B42]">
                  <DynamicIcon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#EEE4D5] px-3 py-1 text-xs font-bold text-[#5F564B]">
                  {service.category}
                </span>
              </div>
              <h1 className="mt-5 font-display text-3xl font-extrabold text-[#29251F] sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#4F473E]">{service.description}</p>
            </div>

            <div className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#29251F]">Deliverables</h2>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#3F3930]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#777B55]" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <aside className="sticky top-24 rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6">
              <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
                Pricing · {service.code}
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold text-[#29251F]">
                {service.priceLabel}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#71675A]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Typical timeline: {service.timeline}
              </p>

              <div className="mt-6 space-y-2.5">
                {service.relatedProductSlug && (
                  <Link
                    to={`/product/${service.relatedProductSlug}`}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#26231F] px-5 py-3 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#A66B42]"
                  >
                    <span>View Package Options</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => openInquiry({ code: service.code, name: service.title })}
                  className="flex w-full items-center justify-center rounded-full border border-[#E2D5C4] bg-[#F5EFE6] px-5 py-3 text-xs font-bold text-[#29251F] hover:border-[#A66B42]"
                >
                  Request a Custom Quote
                </button>
              </div>
            </aside>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="mb-5 font-display text-2xl font-bold text-[#29251F]">More Services</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.slug}`}
                className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-6 transition hover:border-[#A66B42]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#26231F] font-display text-xs font-extrabold text-[#FAF5ED]">
                  {s.code}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#29251F]">{s.title}</h3>
                <p className="mt-1 text-xs text-[#71675A]">{s.priceLabel}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
