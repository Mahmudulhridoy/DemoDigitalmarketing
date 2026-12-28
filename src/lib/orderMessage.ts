import { siteConfig } from '@/config/site';
import { formatCurrency } from './currency';

export type OrderLineItem = {
  productId: string;
  code: string;
  name: string;
  variationId: string;
  variationName: string;
  price: number;
  quantity: number;
};

export function buildOrderSummaryMessage(
  items: OrderLineItem[],
  customerName = '',
  notes = ''
): string {
  const lines: string[] = [
    `Hello ${siteConfig.fullName}! I would like to place an order.`,
    '',
    'Order Details:',
    '',
  ];

  let total = 0;
  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    lines.push(`${index + 1}. ${item.name} [${item.code}]`);
    lines.push(`   Tier: ${item.variationName}`);
    lines.push(`   Quantity: ${item.quantity} × ${formatCurrency(item.price)} = ${formatCurrency(lineTotal)}`);
    lines.push('');
  });

  lines.push(`Total Amount: ${formatCurrency(total)}`);
  if (customerName.trim()) {
    lines.push(`Customer: ${customerName.trim()}`);
  }
  if (notes.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }
  lines.push('');
  lines.push('Please confirm availability and dispatch timeline.');

  return lines.join('\n');
}

export function buildInquiryMessage(
  serviceName: string,
  code: string,
  customerName = '',
  notes = ''
): string {
  return [
    `Hello ${siteConfig.fullName}! I have an inquiry.`,
    '',
    `Item: ${serviceName} [${code}]`,
    customerName.trim() ? `Customer: ${customerName.trim()}` : '',
    notes.trim() ? `Details: ${notes.trim()}` : '',
    '',
    'Please share availability and dispatch details.',
  ]
    .filter(Boolean)
    .join('\n');
}

export function getWhatsAppUrl(message?: string): string {
  const phone = siteConfig.contact.whatsapp.replace(/[^\d]/g, '');
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getTelegramUrl(message?: string): string {
  const handle = siteConfig.contact.telegram.trim().replace(/^@/, '');
  const base = `https://t.me/${handle}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getGmailComposeUrl(subject: string, message: string): string {
  const email = siteConfig.contact.email.trim();
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email,
    su: subject,
    body: message,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function getMailtoUrl(subject: string, message: string): string {
  const email = siteConfig.contact.email.trim();
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
