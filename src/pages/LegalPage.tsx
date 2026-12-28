import { siteConfig } from '@/config/site';
import { usePageSeo } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

type LegalKind = 'terms' | 'privacy' | 'refund';

const legalDocs: Record<LegalKind, { title: string; updated: string; sections: { h: string; p: string }[] }> = {
  terms: {
    title: 'Terms of Service',
    updated: 'Template — review before publication',
    sections: [
      {
        h: '1. Scope of Services',
        p: `${siteConfig.fullName} provides legitimate digital configuration, setup, and consultation services strictly for client-owned assets. We do not sell third-party verified accounts, stolen credentials, or fabricated reviews.`,
      },
      {
        h: '2. No Platform Guarantees',
        p: 'External platforms such as payment processors, email providers, and advertising networks independently control account reviews and approvals. Our role is limited to preparation guidance and clean configuration.',
      },
      {
        h: '3. Ordering & Pricing',
        p: 'Confirmed pricing applies only to explicitly priced packages (SH, BM, RM). All other listings require a written quote agreed before work begins.',
      },
      {
        h: '4. Client Responsibilities',
        p: 'Clients retain full ownership of their accounts and domains and agree to provide accurate business records directly to official platforms when required.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Template — review before publication',
    sections: [
      {
        h: '1. Static Website Architecture',
        p: 'This website runs as a static React application with no backend database or online payment gateway. Shopping cart items are stored locally in your browser via localStorage.',
      },
      {
        h: '2. Information You Share',
        p: 'When you prepare a quote or order summary, data remains in your browser until you copy or open it inside WhatsApp, Telegram, or Email.',
      },
      {
        h: '3. Sensitive Data Policy',
        p: 'Do not send passwords, SSNs, banking details, card numbers, or identity document scans through website forms.',
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    updated: 'Template — review before publication',
    sections: [
      {
        h: '1. Written Agreement First',
        p: 'Because this website does not charge online card payments automatically, billing terms, milestones, and cancellation windows are confirmed in writing before work starts.',
      },
      {
        h: '2. Consultation Sessions',
        p: 'Rescheduling requests submitted prior to a confirmed session are accommodated at no extra charge. Completed live consulting time is generally non-refundable.',
      },
      {
        h: '3. Configuration Builds',
        p: 'If a confirmed deliverable does not match the written checklist agreed before kickoff, we will remediate the gap promptly at no additional cost.',
      },
    ],
  },
};

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const doc = legalDocs[kind];
  usePageSeo({
    title: doc.title,
    description: `${doc.title} for ${siteConfig.fullName}. Editable template to review prior to publication.`,
    path: `/${kind}`,
  });

  return (
    <div className="py-12 md:py-16">
      <div className="site-container max-w-4xl">
        <Breadcrumbs items={[{ label: doc.title }]} />
        <div className="rounded-3xl border border-[#E2D5C4] bg-[#FFF9F0] p-8 sm:p-12">
          <span className="rounded-full bg-[#EEE4D5] px-3 py-1 text-[11px] font-bold text-[#71675A]">
            {doc.updated}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#29251F] sm:text-4xl">
            {doc.title}
          </h1>
          <div className="mt-8 space-y-6">
            {doc.sections.map((sec) => (
              <section key={sec.h}>
                <h2 className="font-display text-lg font-bold text-[#29251F]">{sec.h}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5F564B]">{sec.p}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
