import type { Metadata } from 'next';
import MenuClient from './MenuClient';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Menu',
  description: `Coffee, all-day breakfast, sandwiches, pizza and desserts at ${siteConfig.businessName}. Order from your table on WhatsApp.`,
  alternates: { canonical: '/menu' },
};

export default function MenuPage() {
  return (
    <>
      <header className="mx-auto max-w-6xl px-4 pb-6 pt-14 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">Menu</p>
        <h1 className="mt-2 font-display text-5xl font-semibold sm:text-6xl">Eat, drink, stay a while.</h1>
        <p className="mt-4 max-w-xl text-lg text-cafe-espresso/70">
          Add what you like and send the order on WhatsApp. We’ll bring it to your table.
        </p>
      </header>
      <MenuClient />
    </>
  );
}
