'use client';

import React from 'react';
import { CartProvider } from '@/lib/cart';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Navbar />
      {children}
      <CartDrawer />
    </CartProvider>
  );
}
