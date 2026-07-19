'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

const CartDrawer = dynamic(
  () => import('@/components/layout/CartDrawer').then((mod) => mod.CartDrawer),
  { ssr: false }
);

const QuickViewDrawer = dynamic(
  () => import('@/components/product/QuickViewDrawer').then((mod) => mod.QuickViewDrawer),
  { ssr: false }
);

export const ClientProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useOnlineStatus();

  return (
    <>
      <ToastContainer />
      <CartDrawer />
      <QuickViewDrawer />
      {children}
    </>
  );
};
