'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useSearchStore } from '@/store/searchStore';
import { MegaMenu } from './MegaMenu';
import { SearchOverlay } from './SearchOverlay';
import { AnimatePresence, motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  
  const pathname = usePathname();
  const getCartTotalItems = useCartStore((state) => state.getCartTotalItems);
  const cartItemsCount = getCartTotalItems();
  const wishlist = useWishlistStore((state) => state.wishlist);
  const setSearchOpen = useSearchStore((state) => state.setIsOpen);
  const setCartOpen = useCartStore((state) => state.setIsOpen);

  // Monitor scroll for subtle shadow/backing change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-bg-primary/85 backdrop-blur-md border-border-muted/80 shadow-[0_2px_10px_rgba(0,0,0,0.01)]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 h-16 flex items-center justify-between font-sans">
          {/* Left: Mobile Menu Toggle / Desktop Brand Logo */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1 text-text-primary cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
            </button>

            <Link
              href="/"
              className="hidden lg:block text-sm uppercase tracking-[0.25em] font-medium text-text-primary hover:opacity-75 transition-opacity"
            >
              NOVAIRE
            </Link>
          </div>

          {/* Center: Mobile Brand Logo / Desktop Links */}
          <div className="flex-grow flex justify-center lg:justify-start lg:ml-16">
            {/* Mobile Brand Logo */}
            <Link
              href="/"
              className="lg:hidden text-sm uppercase tracking-[0.25em] font-medium text-text-primary"
            >
              NOVAIRE
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
              <div
                className="relative py-5"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
              >
                <Link
                  href="/shop"
                  className="text-text-primary hover:text-text-secondary transition-colors"
                >
                  Shop
                </Link>
              </div>
              <Link
                href="/shop?badge=new"
                className="text-text-primary hover:text-text-secondary transition-colors py-5"
              >
                New Arrivals
              </Link>
              <Link
                href="/about"
                className="text-text-primary hover:text-text-secondary transition-colors py-5"
              >
                About
              </Link>
              <Link
                href="/faq"
                className="text-text-primary hover:text-text-secondary transition-colors py-5"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="text-text-primary hover:text-text-secondary transition-colors py-5"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Right: Icon Buttons */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 text-text-primary hover:text-text-secondary transition-colors cursor-pointer"
              aria-label="Open search"
            >
              <Search className="h-4 w-4 stroke-[1.5]" />
            </button>

            {/* User Account */}
            <Link
              href="/account"
              className="hidden sm:block p-1.5 text-text-primary hover:text-text-secondary transition-colors"
              aria-label="Account details"
            >
              <User className="h-4 w-4 stroke-[1.5]" />
            </Link>

            {/* Wishlist Link */}
            <Link
              href="/account?tab=wishlist"
              className="hidden sm:block p-1.5 text-text-primary hover:text-text-secondary transition-colors relative"
              aria-label="View wishlist"
            >
              <Heart className="h-4 w-4 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 h-2 w-2 bg-text-primary rounded-full animate-pulse" />
              )}
            </Link>

            {/* Shopping Cart Drawer Trigger */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="p-1.5 text-text-primary hover:text-text-secondary transition-colors relative cursor-pointer"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
              <AnimatePresence mode="popLayout">
                {cartItemsCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    className="absolute -top-1.5 -right-1.5 bg-accent text-bg-primary text-[9px] font-mono font-medium rounded-full h-4 w-4 flex items-center justify-center"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Hover MegaMenu Panel (Desktop Only) */}
        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
        />
      </header>

      {/* Full Predictive Search Drawer */}
      <SearchOverlay />

      {/* Mobile Menu Panel (Slide out sidebar) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[490] lg:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-neutral-900/10 backdrop-blur-sm"
          />

          {/* Drawer Sidebar */}
          <div className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-bg-primary border-r border-border-muted p-8 pt-20 flex flex-col justify-between font-sans">
            <nav className="flex flex-col gap-6 text-sm uppercase tracking-widest font-semibold">
              <Link href="/shop" className="text-text-primary hover:text-text-secondary transition-colors">
                Shop Apparel
              </Link>
              <Link href="/shop?badge=new" className="text-text-primary hover:text-text-secondary transition-colors">
                New Arrivals
              </Link>
              <Link href="/about" className="text-text-primary hover:text-text-secondary transition-colors">
                About
              </Link>
              <Link href="/faq" className="text-text-primary hover:text-text-secondary transition-colors">
                FAQ
              </Link>
              <Link href="/contact" className="text-text-primary hover:text-text-secondary transition-colors">
                Contact
              </Link>
              <hr className="border-border-muted my-2" />
              <Link href="/account" className="text-text-primary hover:text-text-secondary transition-colors flex items-center gap-2">
                <User className="h-4 w-4 stroke-[1.5]" /> Profile Account
              </Link>
              <Link href="/account?tab=wishlist" className="text-text-primary hover:text-text-secondary transition-colors flex items-center gap-2">
                <Heart className="h-4 w-4 stroke-[1.5]" /> Wishlist ({wishlist.length})
              </Link>
            </nav>

            <div className="text-xxs font-mono uppercase text-text-secondary/50">
              © 2026 NOVAIRE Studios. Timeless Menswear.
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default Navbar;
