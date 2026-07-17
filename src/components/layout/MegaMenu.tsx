'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-bg-primary border-b border-border-muted z-[800] py-12 px-12 shadow-[0_12px_40px_rgba(0,0,0,0.03)] font-sans"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        {/* Col 1: Categories */}
        <div className="col-span-3 flex flex-col">
          <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-4">
            Collections
          </h3>
          <ul className="space-y-3 text-sm font-medium">
            <li>
              <Link href="/shop" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link href="/shop?filter=Sweaters" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                Organic Fleece Essentials
              </Link>
            </li>
            <li>
              <Link href="/shop?filter=Pants" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                Tailored Wool Trousers
              </Link>
            </li>
            <li>
              <Link href="/shop" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                Studio Campaign 2026
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 2: Shop by Item */}
        <div className="col-span-3 flex flex-col">
          <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-4">
            Shop by Category
          </h3>
          <ul className="space-y-3 text-sm font-medium">
            <li>
              <Link href="/shop" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                View All Apparel
              </Link>
            </li>
            <li>
              <Link href="/shop?category=T-Shirts" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                T-Shirts & Tops
              </Link>
            </li>
            <li>
              <Link href="/shop?category=Sweaters" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                Knitwear & Sweaters
              </Link>
            </li>
            <li>
              <Link href="/shop?category=Shirts" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                Linen & Linen Shirts
              </Link>
            </li>
            <li>
              <Link href="/shop?category=Pants" onClick={onClose} className="text-text-primary hover:text-text-secondary transition-colors">
                Pants & Trousers
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Editorial Feature 1 */}
        <div className="col-span-3 flex flex-col group cursor-pointer">
          <div className="aspect-[16/10] relative bg-[#ECEAE6] overflow-hidden mb-3 border border-border-muted">
            <Image
              src="/images/editorial_campaign.png"
              alt="Editorial Campaign"
              fill
              sizes="25vw"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-102"
              unoptimized
            />
          </div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary mb-1">
            Studio Campaign 2026
          </h4>
          <p className="text-xs text-text-secondary leading-relaxed">
            Explored through organic heavyweight cotton and brutalist architecture.
          </p>
        </div>

        {/* Col 4: Editorial Feature 2 */}
        <div className="col-span-3 flex flex-col group cursor-pointer">
          <div className="aspect-[16/10] relative bg-[#ECEAE6] overflow-hidden mb-3 border border-border-muted">
            <Image
              src="/images/fabric_cotton.png"
              alt="Fabric Craftsmanship"
              fill
              sizes="25vw"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-102"
              unoptimized
            />
          </div>
          <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary mb-1">
            The Material Story
          </h4>
          <p className="text-xs text-text-secondary leading-relaxed">
            Read about our 450GSM Organic Cotton Fleece and linen source farms.
          </p>
        </div>
      </div>
    </div>
  );
};
export default MegaMenu;
