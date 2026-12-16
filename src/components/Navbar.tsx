'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { siteConfig, currency } from '@/config/site';
import { useCart } from '@/lib/cart';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '/menu', label: 'Menu' },
  { href: '/book', label: 'Book a table' },
  { href: '/#visit', label: 'Visit us' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count, total, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-cafe-espresso/10 bg-cafe-crema/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-cafe-espresso sm:text-2xl">
          {siteConfig.businessName}
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'text-sm font-medium text-cafe-espresso/80 transition hover:text-cafe-espresso',
                pathname === l.href && 'text-cafe-espresso underline decoration-cafe-caramel decoration-2 underline-offset-8',
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-cafe-espresso px-4 py-2 text-sm font-semibold text-cafe-crema transition hover:bg-cafe-roast"
            aria-label={count ? `Your order: ${count} items, ${currency(total)}` : 'Your order is empty'}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden />
            <span className="tabular-nums">{count ? `${count} · ${currency(total)}` : 'Order'}</span>
          </button>
          <button
            type="button"
            className="rounded-full p-2 text-cafe-espresso md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-cafe-espresso/10 bg-cafe-crema px-4 pb-4 md:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-3 font-medium text-cafe-espresso hover:bg-cafe-latte/60">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
