import React from 'react';

export const metadata = {
  title: 'Return Policy | NOVAIRE',
  description: 'Rules for filing returns and exchange manifests with NOVAIRE Studios.',
};

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 font-sans space-y-8 flex-grow">
      <header className="border-b border-border-muted pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Concierge</span>
        <h1 className="text-3xl font-light text-text-primary tracking-tight mt-1">Returns & Exchanges</h1>
        <p className="text-[10px] font-mono text-text-secondary mt-1">Last Updated: June 2026</p>
      </header>

      <div className="text-sm text-text-secondary leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">1. Return Window</h2>
          <p>
            We accept returns of unworn, unwashed, and undamaged items with original product labels intact within 30 days of the delivery date. We offer free returns on all domestic purchases.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">2. Exchanges</h2>
          <p>
            If you need a different size or color, you can file an exchange request in our Returns Center. Exchanges are processed free of charge, subject to stock availability. The replacement item will be shipped as soon as your return parcel is scanned by the carrier.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">3. Refund Processing</h2>
          <p>
            Once your return package is received and inspected at our Oregon warehouse, your refund will be processed back to the original payment method within 5 to 7 business days. You will receive an automated email confirmation when the transaction is completed.
          </p>
        </section>
      </div>
    </div>
  );
}
