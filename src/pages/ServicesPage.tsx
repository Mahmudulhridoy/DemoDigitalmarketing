import { services } from '@/config/services';
import { usePageSeo } from '@/lib/seo';
import { BentoGrid } from '@/components/catalog/BentoGrid';
import { ServiceCard } from '@/components/catalog/ServiceCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function ServicesPage() {
  usePageSeo({
    title: 'Professional Services',
    description:
      'Bento directory of guided e-commerce builds, digital marketing consulting, SEO foundations, reputation funnels, and static web setup.',
    path: '/services',
  });

  return (
    <div className="py-12 md:py-16">
      <div className="site-container">
        <Breadcrumbs items={[{ label: 'Services' }]} />
        <div className="border-b border-[#E2D5C4] pb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#A66B42] uppercase">
            Studio Capabilities
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
            Professional Services
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#71675A]">
            Structured setup engagements with clear deliverables, realistic timelines, and complete
            ownership handovers.
          </p>
        </div>

        <div className="mt-10">
          <BentoGrid>
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </BentoGrid>
        </div>
      </div>
    </div>
  );
}
