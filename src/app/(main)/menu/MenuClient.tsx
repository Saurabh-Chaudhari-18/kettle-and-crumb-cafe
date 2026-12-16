'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES, menuItems } from '@/data/menuData';
import { currency } from '@/config/site';
import { useCart } from '@/lib/cart';
import AddToOrder from '@/components/AddToOrder';
import DietMark from '@/components/DietMark';
import Photo from '@/components/Photo';
import { cn } from '@/lib/utils';

const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, '-');

export default function MenuClient() {
  const { table } = useCart();
  const [query, setQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter(
      (m) =>
        (!vegOnly || m.diet === 'veg') &&
        (!q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)),
    );
  }, [query, vegOnly]);

  const groups = CATEGORIES.map((c) => ({ c, items: filtered.filter((m) => m.category === c) })).filter((g) => g.items.length);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
      {table && (
        <p className="mb-6 rounded-2xl bg-cafe-sage/15 px-5 py-3 text-cafe-espresso">
          You’re ordering for <strong>table {table}</strong>. Add items, then send your order on WhatsApp.
        </p>
      )}

      {/* Filters */}
      <div className="sticky top-[57px] z-30 -mx-4 border-b border-cafe-espresso/10 bg-cafe-crema/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Menu categories">
            {CATEGORIES.map((c) => (
              <a
                key={c}
                href={`#${slug(c)}`}
                className="shrink-0 rounded-full border border-cafe-espresso/15 bg-white px-4 py-2 text-sm font-medium hover:border-cafe-caramel"
              >
                {c}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={cn(
                'inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition',
                vegOnly ? 'bg-[#2e7d32] text-white' : 'border border-cafe-espresso/15 bg-white',
              )}
            >
              <DietMark diet="veg" /> Veg only
            </button>
            <label className="relative block w-full md:w-60">
              <span className="sr-only">Search the menu</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cafe-espresso/40" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search coffee, pasta…"
                className="w-full rounded-full border border-cafe-espresso/15 bg-white py-2 pl-9 pr-4 text-sm focus:border-cafe-caramel focus:outline-none"
              />
            </label>
          </div>
        </div>
      </div>

      {groups.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-cafe-espresso/70">Nothing matches “{query}”.</p>
          <button type="button" onClick={() => { setQuery(''); setVegOnly(false); }} className="mt-4 font-semibold underline">
            Clear filters
          </button>
        </div>
      )}

      {groups.map(({ c, items }) => (
        <section key={c} id={slug(c)} className="scroll-mt-40 pt-12" aria-labelledby={`${slug(c)}-h`}>
          <h2 id={`${slug(c)}-h`} className="font-display text-3xl font-semibold">{c}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-cafe-espresso/5">
                {item.photo && <Photo name={item.photo} className="h-24 w-24 shrink-0 rounded-2xl" sizes="96px" />}
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-semibold">
                      <DietMark diet={item.diet} /> {item.name}
                    </h3>
                    <span className="shrink-0 font-semibold tabular-nums">{currency(item.price)}</span>
                  </div>
                  {item.tag && <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-cafe-caramel">{item.tag}</p>}
                  <p className="mt-1 text-sm leading-relaxed text-cafe-espresso/70">{item.description}</p>
                  <div className="mt-auto flex justify-end pt-3">
                    <AddToOrder id={item.id} name={item.name} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-14 text-center text-sm text-cafe-espresso/60">
        Prices include GST. Please tell us about any allergies when you order.
      </p>
    </div>
  );
}
