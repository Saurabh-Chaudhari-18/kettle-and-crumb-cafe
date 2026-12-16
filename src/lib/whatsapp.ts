import { siteConfig, currency } from '@/config/site';
import { menuById } from '@/data/menuData';

export function whatsappLink(text: string): string {
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export type OrderMode = 'table' | 'takeaway';

export interface OrderDetails {
  lines: { id: string; qty: number }[];
  mode: OrderMode;
  table: string;
  name: string;
  note: string;
}

export function orderTotal(lines: { id: string; qty: number }[]): number {
  return lines.reduce((sum, l) => sum + (menuById.get(l.id)?.price ?? 0) * l.qty, 0);
}

export function orderMessage(o: OrderDetails): string {
  const rows = o.lines
    .map((l) => {
      const item = menuById.get(l.id);
      return item ? `${l.qty} × ${item.name} — ${currency(item.price * l.qty)}` : null;
    })
    .filter(Boolean);

  const where =
    o.mode === 'table'
      ? `Dine-in · Table ${o.table || '?'}`
      : `Takeaway · ${o.name || 'name not given'}`;

  return [
    `Hi ${siteConfig.businessName}! New order 🧾`,
    where,
    '',
    ...rows,
    '',
    `Total: ${currency(orderTotal(o.lines))}`,
    o.note ? `Note: ${o.note}` : '',
  ]
    .filter((line, i, all) => !(line === '' && all[i - 1] === ''))
    .join('\n')
    .trim();
}

export interface BookingDetails {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  note: string;
}

export function bookingMessage(b: BookingDetails): string {
  const nice = new Date(`${b.date}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  return [
    `Hi ${siteConfig.businessName}! I'd like to book a table 🪑`,
    '',
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    `Date: ${nice}`,
    `Time: ${b.time}`,
    `Guests: ${b.guests}`,
    b.occasion ? `Occasion: ${b.occasion}` : '',
    b.note ? `Note: ${b.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
