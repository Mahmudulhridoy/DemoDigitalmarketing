import { useForm } from 'react-hook-form';
import { siteConfig } from '@/config/site';
import { useToast } from '@/hooks/useToast';
import { getGmailComposeUrl, getTelegramUrl, getWhatsAppUrl } from '@/lib/orderMessage';
import { usePageSeo } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { GmailIcon, TelegramIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

type ContactFormValues = {
  name: string;
  email: string;
  product: string;
  channel: 'whatsapp' | 'telegram' | 'gmail';
  message: string;
};

export default function ContactPage() {
  usePageSeo({
    title: 'Contact',
    description: `Contact ${siteConfig.fullName} directly via WhatsApp, Telegram, or Gmail for orders and custom setup inquiries.`,
    path: '/contact',
  });

  const pushToast = useToast((s) => s.pushToast);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: '',
      email: '',
      product: '',
      channel: 'whatsapp',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    const summary = [
      `Hello ${siteConfig.fullName}!`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.product ? `Product: ${data.product}` : '',
      `Message: ${data.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Ignore clipboard error
    }

    if (data.channel === 'telegram') {
      window.open(getTelegramUrl(summary), '_blank', 'noopener,noreferrer');
    } else if (data.channel === 'gmail') {
      window.open(
        getGmailComposeUrl(`Inquiry from ${data.name} — ${siteConfig.fullName}`, summary),
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      window.open(getWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
    }

    pushToast({
      title: 'Message ready',
      description: 'Opened your selected channel.',
      tone: 'success',
    });
    reset();
  };

  const channels = [
    {
      label: 'WhatsApp',
      subtitle: 'Instant chat & order desk',
      href: getWhatsAppUrl(`Hello ${siteConfig.fullName}!`),
      icon: WhatsAppIcon,
      accent: 'bg-[#166534] text-white',
    },
    {
      label: 'Telegram',
      subtitle: 'Direct dispatch & bulk quotes',
      href: getTelegramUrl(`Hello ${siteConfig.fullName}!`),
      icon: TelegramIcon,
      accent: 'bg-[#0369A1] text-white',
    },
    {
      label: 'Gmail',
      subtitle: 'Written quotes & support',
      href: getGmailComposeUrl(`Inquiry — ${siteConfig.fullName}`, `Hello ${siteConfig.fullName}!`),
      icon: GmailIcon,
      accent: 'bg-[#B91C1C] text-white',
    },
  ];

  return (
    <div className="py-12 md:py-16">
      <div className="site-container max-w-5xl">
        <Breadcrumbs items={[{ label: 'Contact' }]} />

        <div className="border-b border-[#E2D5C4] pb-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#8E5630] uppercase">
            Direct Desk
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#29251F] sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#574E43]">
            Connect directly with our team on WhatsApp, Telegram, or Gmail.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-5 transition hover:-translate-y-0.5 hover:border-[#A66B42]"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${ch.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-[#29251F]">{ch.label}</p>
                      <p className="text-xs text-[#574E43]">{ch.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#26231F] px-4 py-2 text-xs font-bold text-[#FAF5ED]">
                    Open
                  </span>
                </a>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4 rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-6 sm:p-8 lg:col-span-7"
          >
            <h2 className="font-display text-xl font-bold text-[#29251F]">Send a Message</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[#4A4238]">Your Name *</span>
                <input
                  type="text"
                  {...register('name', { required: 'Please enter your name.' })}
                  aria-invalid={Boolean(errors.name)}
                  className="min-h-11 w-full rounded-xl border border-[#D8C9B5] bg-white px-3.5 py-2.5 text-sm focus:border-[#A66B42] focus:outline-none"
                />
                {errors.name && (
                  <span className="text-xs font-medium text-[#991B1B]" role="alert">
                    {errors.name.message}
                  </span>
                )}
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[#4A4238]">Email Address *</span>
                <input
                  type="email"
                  {...register('email', { required: 'Please enter your email.' })}
                  aria-invalid={Boolean(errors.email)}
                  className="min-h-11 w-full rounded-xl border border-[#D8C9B5] bg-white px-3.5 py-2.5 text-sm focus:border-[#A66B42] focus:outline-none"
                />
                {errors.email && (
                  <span className="text-xs font-medium text-[#991B1B]" role="alert">
                    {errors.email.message}
                  </span>
                )}
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[#4A4238]">Product (optional)</span>
                <input
                  type="text"
                  placeholder="e.g. Gmail, Google Voice, Shopify"
                  {...register('product')}
                  className="min-h-11 w-full rounded-xl border border-[#D8C9B5] bg-white px-3.5 py-2.5 text-sm focus:border-[#A66B42] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[#4A4238]">Send Via</span>
                <select
                  {...register('channel')}
                  className="min-h-11 w-full rounded-xl border border-[#D8C9B5] bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-[#A66B42] focus:outline-none"
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="telegram">Telegram</option>
                  <option value="gmail">Gmail</option>
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-[#4A4238]">Message *</span>
              <textarea
                rows={4}
                placeholder="Share your quantity, package preference, or question..."
                {...register('message', { required: 'Please enter your message.' })}
                aria-invalid={Boolean(errors.message)}
                className="w-full rounded-xl border border-[#D8C9B5] bg-white px-3.5 py-2.5 text-sm focus:border-[#A66B42] focus:outline-none"
              />
              {errors.message && (
                <span className="text-xs font-medium text-[#991B1B]" role="alert">
                  {errors.message.message}
                </span>
              )}
            </label>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#26231F] px-6 py-3.5 text-sm font-bold text-[#FAF5ED] transition hover:bg-[#8E5630]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
