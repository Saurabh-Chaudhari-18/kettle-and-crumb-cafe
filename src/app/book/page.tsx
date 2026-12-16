import type { Metadata } from 'next';
import BookForm from './BookForm';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Book a table',
  description: `Reserve a table at ${siteConfig.businessName}. Pick a date and time and confirm on WhatsApp.`,
  alternates: { canonical: '/book' },
};

export default function BookPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">Book a table</p>
      <h1 className="mt-2 font-display text-5xl font-semibold sm:text-6xl">Save me a seat.</h1>
      <p className="mt-4 text-lg text-cafe-espresso/70">
        Tell us when you’re coming. Booking for more than 10?{' '}
        <a href={`tel:${siteConfig.phoneE164}`} className="font-semibold underline">Call us</a>.
      </p>
      <div className="mt-10">
        <BookForm />
      </div>
    </div>
  );
}
