'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useToastStore } from '@/store/toastStore';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const addToast = useToastStore((state) => state.addToast);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      addToast('Thank you for subscribing to NOVAIRE updates.', 'success');
      setEmail('');
    }
  };

  return (
    <footer className="w-full bg-bg-primary border-t border-border-muted pt-24 pb-16 px-6 sm:px-12 mt-auto font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Logo & Newsletter */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link
              href="/"
              className="text-sm uppercase tracking-[0.25em] font-semibold text-text-primary"
            >
              NOVAIRE
            </Link>
            <p className="text-xs text-text-secondary leading-relaxed max-w-sm">
              Timeless silhouettes designed in architectural concrete studies. Subscribe to receive private release notifications and seasonal lookbooks.
            </p>
            <form onSubmit={handleSubscribe} className="relative w-full max-w-sm mt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-bg-card border border-border-muted px-4 py-3 text-xs uppercase tracking-widest font-mono text-text-primary rounded-none focus:outline-none focus:border-text-primary transition-colors"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 bottom-0 px-4 flex items-center justify-center text-text-primary hover:text-text-secondary transition-colors cursor-pointer"
                aria-label="Subscribe to email list"
              >
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </form>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Column 2: Shop */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Shop
            </h3>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-medium">
              <li>
                <Link href="/shop" className="text-text-primary hover:text-text-secondary transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Sweaters" className="text-text-primary hover:text-text-secondary transition-colors">
                  Knitwear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=T-Shirts" className="text-text-primary hover:text-text-secondary transition-colors">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Pants" className="text-text-primary hover:text-text-secondary transition-colors">
                  Trousers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Company
            </h3>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-medium">
              <li>
                <Link href="/about" className="text-text-primary hover:text-text-secondary transition-colors">
                  Manifesto
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-text-primary hover:text-text-secondary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-primary hover:text-text-secondary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/15550199281"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-primary hover:text-text-secondary transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <Link href="/admin" className="text-text-primary hover:text-text-secondary transition-colors flex items-center gap-1">
                  <span>Admin Portal</span>
                  <span className="text-[9px] font-mono border border-border-muted px-1 py-0.2 text-text-secondary">OPS</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Legal
            </h3>
            <ul className="space-y-3 text-xs uppercase tracking-wider font-medium">
              <li>
                <Link href="/shipping-policy" className="text-text-primary hover:text-text-secondary transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="text-text-primary hover:text-text-secondary transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-text-primary hover:text-text-secondary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-text-primary hover:text-text-secondary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Frosted Buttons */}
        <div className="flex items-center justify-between border-t border-border-muted pt-8 pb-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Connect & Follow
          </span>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-icon text-text-primary text-xs font-mono font-medium hover:text-text-primary"
              aria-label="Instagram"
            >
              IG
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-icon text-text-primary text-xs font-mono font-medium hover:text-text-primary"
              aria-label="Twitter / X"
            >
              X
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-icon text-text-primary text-xs font-mono font-medium hover:text-text-primary"
              aria-label="Pinterest"
            >
              PT
            </a>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-border-muted pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-widest text-text-secondary/60">
          <div>
            © 2026 NOVAIRE Studios. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span>Designed in Architecture</span>
            <span>Est. 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
