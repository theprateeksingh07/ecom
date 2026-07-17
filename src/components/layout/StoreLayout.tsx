'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface StoreLayoutProps {
  children: React.ReactNode;
}

export const StoreLayout: React.FC<StoreLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const isCheckout = pathname === '/checkout';

  if (isCheckout) {
    return <main className="flex-grow">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16 flex flex-col">{children}</main>
      <Footer />
    </>
  );
};
export default StoreLayout;
