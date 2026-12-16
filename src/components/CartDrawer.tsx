'use client';

import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import Link from 'next/link';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { menuById } from '@/data/menuData';
import { currency, siteConfig } from '@/config/site';
import { orderMessage, whatsappLink, type OrderMode } from '@/lib/whatsapp';
import AddToOrder from '@/components/AddToOrder';
import DietMark from '@/components/DietMark';
import { cn } from '@/lib/utils';

export default function CartDrawer() {
  const { lines, count, total, table, setTable, open, setOpen, clear } = useCart();
  const [mode, setMode] = useState<OrderMode>('table');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  // Scanned a table QR → dine-in by default; otherwise keep the visitor's choice.
  useEffect(() => {
    if (table) setMode('table');
  }, [table]);

  const ready = count > 0 && (mode === 'table' ? table.trim() !== '' : name.trim() !== '');
  const message = orderMessage({ lines, mode, table, name: name.trim(), note: note.trim() });

  return (
    <>
      {/* Floating "view order" bar on phones once something is in the order */}
      {count > 0 && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="no-print fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-2xl bg-cafe-espresso px-5 py-4 text-cafe-crema shadow-2xl md:hidden"
        >
          <span className="flex items-center gap-2 font-semibold">
            <ShoppingBag className="h-5 w-5" aria-hidden /> View order · {count}
          </span>
          <span className="font-semibold tabular-nums">{currency(total)}</span>
        </button>
      )}

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-cafe-espresso/50 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cafe-crema shadow-2xl data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
            aria-describedby={undefined}
          >
            <div className="flex items-center justify-between border-b border-cafe-espresso/10 px-5 py-4">
              <Dialog.Title className="font-display text-2xl font-semibold text-cafe-espresso">Your order</Dialog.Title>
              <Dialog.Close className="rounded-full p-2 text-cafe-espresso hover:bg-cafe-latte" aria-label="Close">
                <X className="h-5 w-5" />
              </Dialog.Close>
            </div>

            {count === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-cafe-espresso/70">Nothing here yet.</p>
                <Link
                  href="/menu"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-cafe-espresso px-5 py-3 text-sm font-semibold text-cafe-crema"
                >
                  Browse the menu
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-cafe-espresso/10 overflow-y-auto px-5">
                  {lines.map((l) => {
                    const item = menuById.get(l.id);
                    if (!item) return null;
                    return (
                      <li key={l.id} className="flex items-center justify-between gap-3 py-4">
                        <div className="min-w-0">
                          <p className="flex items-center gap-2 font-medium text-cafe-espresso">
                            <DietMark diet={item.diet} /> <span className="truncate">{item.name}</span>
                          </p>
                          <p className="mt-1 text-sm text-cafe-espresso/60 tabular-nums">{currency(item.price * l.qty)}</p>
                        </div>
                        <AddToOrder id={item.id} name={item.name} />
                      </li>
                    );
                  })}
                </ul>

                <div className="space-y-4 border-t border-cafe-espresso/10 px-5 py-5">
                  <div className="grid grid-cols-2 gap-2 rounded-full bg-cafe-latte/60 p-1" role="radiogroup" aria-label="Order type">
                    {(['table', 'takeaway'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={mode === m}
                        onClick={() => setMode(m)}
                        className={cn(
                          'rounded-full py-2 text-sm font-semibold transition',
                          mode === m ? 'bg-cafe-espresso text-cafe-crema' : 'text-cafe-espresso',
                        )}
                      >
                        {m === 'table' ? 'At my table' : 'Takeaway'}
                      </button>
                    ))}
                  </div>

                  {mode === 'table' ? (
                    <label className="block text-sm font-medium text-cafe-espresso">
                      Table number
                      <input
                        value={table}
                        onChange={(e) => setTable(e.target.value)}
                        inputMode="numeric"
                        placeholder="e.g. 7 (it's on your table's QR card)"
                        className="field mt-1"
                      />
                    </label>
                  ) : (
                    <label className="block text-sm font-medium text-cafe-espresso">
                      Name for the order
                      <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Your name" className="field mt-1" />
                    </label>
                  )}

                  <label className="block text-sm font-medium text-cafe-espresso">
                    Note for the kitchen <span className="font-normal text-cafe-espresso/50">(optional)</span>
                    <input
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      maxLength={120}
                      placeholder="Less sugar, oat milk, no onions…"
                      className="field mt-1"
                    />
                  </label>

                  <div className="flex items-center justify-between pt-1 text-cafe-espresso">
                    <span className="font-medium">Total</span>
                    <span className="font-display text-2xl font-semibold tabular-nums">{currency(total)}</span>
                  </div>

                  <a
                    href={ready ? whatsappLink(message) : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!ready}
                    onClick={(e) => {
                      if (!ready) e.preventDefault();
                    }}
                    className={cn(
                      'flex w-full items-center justify-center gap-2 rounded-full py-4 font-semibold transition',
                      ready ? 'bg-[#25D366] text-white hover:brightness-95' : 'cursor-not-allowed bg-cafe-espresso/15 text-cafe-espresso/50',
                    )}
                  >
                    Send order on WhatsApp
                  </a>
                  <p className="text-center text-xs text-cafe-espresso/60">
                    {ready
                      ? `Opens WhatsApp with your order ready to send to ${siteConfig.businessName}. Pay at the counter.`
                      : mode === 'table'
                        ? 'Add your table number to send the order.'
                        : 'Add a name for the order to send it.'}
                  </p>
                  <button type="button" onClick={clear} className="w-full text-center text-xs text-cafe-espresso/50 underline">
                    Clear order
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
