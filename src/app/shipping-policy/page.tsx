import React from 'react';

export const metadata = {
  title: 'Shipping Policy | NOVAIRE',
  description: 'Logistics rules, processing schedules, shipping rates, and delivery times for NOVAIRE.',
};

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16 font-sans space-y-8 flex-grow">
      <header className="border-b border-border-muted pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Concierge</span>
        <h1 className="text-3xl font-light text-text-primary tracking-tight mt-1">Shipping & Logistics</h1>
        <p className="text-[10px] font-mono text-text-secondary mt-1">Last Updated: June 2026</p>
      </header>

      <div className="text-sm text-text-secondary leading-relaxed space-y-6">
        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">1. Processing Schedules</h2>
          <p>
            Orders are processed and prepared for shipping at our Portland warehouse Monday through Friday, excluding public holidays. Standard order processing takes 1 to 2 business days. You will receive an email confirmation with tracking details as soon as your parcel is dispatched.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">2. Shipping Modes and Rates</h2>
          <p>
            We provide free standard courier shipping on all domestic orders within the United States. Deliveries are handled by partner carriers and typically arrive in 3 to 5 business days.
          </p>
          <p>
            For expedited delivery, express overnight courier service is available at checkout for a flat fee of $15.00. Express orders placed before 11:00 AM PST are dispatched the same day.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">3. Package Tracking</h2>
          <p>
            A tracking number is issued for every shipment. You can monitor your courier status on our live tracker page, or through the direct link provided in your shipment confirmation email.
          </p>
        </section>
      </div>
    </div>
  );
}
