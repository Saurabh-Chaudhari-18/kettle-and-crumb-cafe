'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { menuById } from '@/data/menuData';
import { orderTotal } from '@/lib/whatsapp';

type Line = { id: string; qty: number };

interface CartState {
  lines: Line[];
  count: number;
  total: number;
  /** Table number from the QR code (?table=7), kept for the visit. */
  table: string;
  setTable: (t: string) => void;
  add: (id: string) => void;
  remove: (id: string) => void;
  qtyOf: (id: string) => number;
  clear: () => void;
  open: boolean;
  setOpen: (o: boolean) => void;
}

const CartContext = createContext<CartState | null>(null);

const CART_KEY = 'kc-cart';
const TABLE_KEY = 'kc-table';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [table, setTableState] = useState('');
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Restore the cart and table after the first render (localStorage is browser-only).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]') as Line[];
      setLines(saved.filter((l) => menuById.has(l.id) && l.qty > 0));
    } catch {
      /* ignore a corrupt saved cart */
    }
    const fromUrl = new URLSearchParams(window.location.search).get('table');
    const t = (fromUrl || sessionStorage.getItem(TABLE_KEY) || '').replace(/[^\w-]/g, '').slice(0, 6);
    if (t) {
      setTableState(t);
      sessionStorage.setItem(TABLE_KEY, t);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const setTable = useCallback((t: string) => {
    const clean = t.replace(/[^\w-]/g, '').slice(0, 6);
    setTableState(clean);
    if (clean) sessionStorage.setItem(TABLE_KEY, clean);
    else sessionStorage.removeItem(TABLE_KEY);
  }, []);

  const add = useCallback((id: string) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(l.qty + 1, 20) } : l));
      return [...prev, { id, qty: 1 }];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) =>
      prev.flatMap((l) => (l.id !== id ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : [])),
    );
  }, []);

  const value = useMemo<CartState>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: orderTotal(lines),
      table,
      setTable,
      add,
      remove,
      qtyOf: (id) => lines.find((l) => l.id === id)?.qty ?? 0,
      clear: () => setLines([]),
      open,
      setOpen,
    }),
    [lines, table, setTable, add, remove, open],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
