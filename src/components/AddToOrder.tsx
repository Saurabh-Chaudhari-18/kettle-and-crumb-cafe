'use client';

import { Minus, Plus } from 'lucide-react';
import { useCart } from '@/lib/cart';

/** "Add" button that turns into a − qty + stepper once the item is in the order. */
export default function AddToOrder({ id, name }: { id: string; name: string }) {
  const { qtyOf, add, remove } = useCart();
  const qty = qtyOf(id);

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(id)}
        aria-label={`Add ${name} to order`}
        className="inline-flex items-center gap-1 rounded-full bg-cafe-espresso px-4 py-2 text-sm font-semibold text-cafe-crema transition hover:bg-cafe-roast"
      >
        <Plus className="h-4 w-4" aria-hidden /> Add
      </button>
    );
  }

  return (
    <div className="inline-flex items-center rounded-full border border-cafe-espresso/20 bg-white" role="group" aria-label={`${name} quantity`}>
      <button type="button" onClick={() => remove(id)} aria-label={`Remove one ${name}`} className="p-2 text-cafe-espresso hover:text-cafe-caramel">
        <Minus className="h-4 w-4" aria-hidden />
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" onClick={() => add(id)} aria-label={`Add one more ${name}`} className="p-2 text-cafe-espresso hover:text-cafe-caramel">
        <Plus className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
