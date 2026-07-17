import React from 'react';

export const metadata = {
  title: 'Terms of Service | NOVAIRE',
  description: 'Operating guidelines, terms, and guidelines for shopping with NOVAIRE.',
};

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 font-sans space-y-8 flex-grow">
      <header className="border-b border-border-muted pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Concierge</span>
        <h1 className="text-3xl font-light text-text-primary tracking-tight mt-1">Terms of Service</h1>
        <p className="text-[10px] font-mono text-text-secondary mt-1">Last Updated: June 2026</p>
      </header>

      <div className="text-sm text-text-secondary leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">1. Transactions</h2>
          <p>
            By placing an order on our digital flagship store, you agree to buy the selected items at the listed prices, including applicable shipping fees and taxes. We reserve the right to cancel orders in cases of pricing errors or supply limits.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">2. Intellectual Property</h2>
          <p>
            All content on this website, including designs, photography, styling, brand names, and logo marks, is the exclusive intellectual property of NOVAIRE / Studios. Reproduction or commercial use of our assets is strictly prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">3. Warranties</h2>
          <p>
            Our garments are provided "as is" without warranties of merchantability or fitness for a particular purpose. We strive to present fabric weights, colors, and sizing charts as accurately as possible.
          </p>
        </section>
      </div>
    </div>
  );
}
