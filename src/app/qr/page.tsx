import type { Metadata } from 'next';
import QrClient from './QrClient';

export const metadata: Metadata = {
  title: 'Table QR codes',
  robots: { index: false, follow: false },
};

export default function QrPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="no-print">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cafe-caramel">For staff</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Table QR codes</h1>
        <p className="mt-4 max-w-2xl text-lg text-cafe-espresso/70">
          Print these, place one on each table, and guests can order straight from their phone. Each code opens the menu
          with the table number filled in, and orders arrive on your WhatsApp.
        </p>
      </div>
      <div className="mt-10">
        <QrClient />
      </div>
    </div>
  );
}
