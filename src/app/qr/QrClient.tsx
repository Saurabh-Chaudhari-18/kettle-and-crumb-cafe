'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Printer } from 'lucide-react';
import { siteConfig } from '@/config/site';

/** Printable table cards: each QR opens /menu?table=N on this site. */
export default function QrClient() {
  const [tables, setTables] = useState(8);
  const [origin, setOrigin] = useState('');
  const [codes, setCodes] = useState<{ n: number; svg: string; url: string }[]>([]);

  useEffect(() => setOrigin(window.location.origin), []);

  useEffect(() => {
    if (!origin) return;
    let cancelled = false;
    const count = Math.max(1, Math.min(tables || 1, 40));
    Promise.all(
      Array.from({ length: count }, async (_, i) => {
        const n = i + 1;
        const url = `${origin}/menu?table=${n}`;
        const svg = await QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#2B1D16', light: '#FFFFFF' } });
        return { n, svg, url };
      }),
    ).then((c) => !cancelled && setCodes(c));
    return () => {
      cancelled = true;
    };
  }, [tables, origin]);

  return (
    <>
      <div className="no-print flex flex-wrap items-end gap-4">
        <label className="block text-sm font-medium">
          Number of tables
          <input
            type="number"
            min={1}
            max={40}
            value={tables}
            onChange={(e) => setTables(Number(e.target.value))}
            className="field mt-1 w-32"
          />
        </label>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-cafe-espresso px-6 py-3 font-semibold text-cafe-crema"
        >
          <Printer className="h-4 w-4" aria-hidden /> Print cards
        </button>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 print:grid-cols-3">
        {codes.map((c) => (
          <li key={c.n} className="break-inside-avoid rounded-3xl border border-cafe-espresso/10 bg-white p-5 text-center">
            <p className="font-display text-lg font-semibold">{siteConfig.businessName}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-cafe-caramel">Scan to order</p>
            <div className="mx-auto mt-3 w-full max-w-[180px]" dangerouslySetInnerHTML={{ __html: c.svg }} aria-label={`QR code for table ${c.n}`} role="img" />
            <p className="mt-3 font-display text-3xl font-semibold">Table {c.n}</p>
            <a href={c.url} className="no-print mt-1 block truncate text-xs text-cafe-espresso/50 underline">
              {c.url.replace(/^https?:\/\//, '')}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
