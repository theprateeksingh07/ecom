import React from 'react';

export const metadata = {
  title: 'Privacy Policy | NOVAIRE',
  description: 'How NOVAIRE Studios protects and handles customer profile details and transactions.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 font-sans space-y-8 flex-grow">
      <header className="border-b border-border-muted pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Concierge</span>
        <h1 className="text-3xl font-light text-text-primary tracking-tight mt-1">Privacy Policy</h1>
        <p className="text-[10px] font-mono text-text-secondary mt-1">Last Updated: June 2026</p>
      </header>

      <div className="text-sm text-text-secondary leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">1. Data Collection</h2>
          <p>
            We collect personal information necessary to process orders and improve your shopping experience, including name, billing address, shipping coordinates, email address, phone number, and payment preferences.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">2. Security Protection</h2>
          <p>
            Your transactions are secure. We utilize standard SSL/TLS encryption protocols to protect your data during checkout. Credit card credentials are processed directly through secure payment gateways and are never cached on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">3. Cookies</h2>
          <p>
            We use functional cookies to manage your shopping cart state, store user preferences, and compile aggregated analytics. You can adjust your browser settings to disable cookies, but certain shopping functionalities (like adding items to the bag) may be affected.
          </p>
        </section>
      </div>
    </div>
  );
}
