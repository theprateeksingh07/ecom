import React from 'react';
import { Accordion } from '@/components/ui/Accordion';

export const metadata = {
  title: 'Frequently Asked Questions | NOVAIRE',
  description: 'Find answers regarding shipments, fabric specifications, return manifests, and sizing guides for NOVAIRE apparel.',
};

export default function FAQPage() {
  // FAQ Schema JSON-LD for SEO
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'What are your shipping rates and timelines?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'We offer complimentary standard shipping on all domestic orders. Orders are typically processed in 1-2 business days, and delivery takes 3-5 business days. Express next-day courier delivery is available at checkout for $15.00.'
        }
      },
      {
        '@type': 'Question',
        'name': 'How do I return an item?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Returns can be filed within 30 days of delivery. Log into your account profile, click on the Returns Center, select your order and reason, and submit the manifest. We will send a pre-paid shipping label via email. Returns are free.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What is GSM and why does it matter?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'GSM stands for Grams per Square Meter. It measures fabric weight and thickness. Our sweats are crafted from 450GSM organic fleece, and our tees from 280GSM combed cotton jersey. This heavyweight standard ensures structural drapes and long-term durability.'
        }
      }
    ]
  };

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-12 py-16 font-sans space-y-12">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <div className="text-center">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          FAQ Studies
        </span>
        <h1 className="text-3xl font-light text-text-primary tracking-tight mt-2">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-text-secondary leading-relaxed mt-2 max-w-md mx-auto">
          Explore quick inquiries regarding orders, logistics, fabrics, and account settings.
        </p>
      </div>

      {/* Accordion Categories */}
      <div className="space-y-8 pt-8">
        {/* Category 1: Deliveries */}
        <div>
          <h2 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary border-b border-border-muted pb-2 mb-2">
            01 / Shipping & Delivery
          </h2>
          <Accordion title="What are your shipping rates and timelines?">
            We offer complimentary standard shipping on all domestic orders. Orders are typically processed in 1-2 business days, and delivery takes 3-5 business days. Express next-day courier delivery is available at checkout for $15.00.
          </Accordion>
          <Accordion title="Do you ship internationally?">
            Currently, our digital flagship store ships to the United States and Canada. We plan to expand to international logistics in late 2026.
          </Accordion>
        </div>

        {/* Category 2: Returns */}
        <div>
          <h2 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary border-b border-border-muted pb-2 mb-2">
            02 / Return Manifests
          </h2>
          <Accordion title="How do I return an item?">
            Returns can be filed within 30 days of delivery. Log into your account profile, click on the Returns Center, select your order and reason, and submit the manifest. We will send a pre-paid shipping label via email. Returns are processed free of charge.
          </Accordion>
          <Accordion title="Can I exchange for a different size?">
            Yes. When filing a return manifest, select the Exchange option and specify the desired replacement size in the inquiry details box.
          </Accordion>
        </div>

        {/* Category 3: Materials & Care */}
        <div>
          <h2 className="text-[10px] font-mono uppercase tracking-widest text-text-secondary border-b border-border-muted pb-2 mb-2">
            03 / Fabrics & Care Guides
          </h2>
          <Accordion title="What is GSM and why does it matter?">
            GSM stands for Grams per Square Meter. It measures fabric weight and density. Our sweats are crafted from 450GSM organic fleece, and our tees from 280GSM combed cotton jersey. This heavyweight standard ensures structural drapes and long-term durability.
          </Accordion>
          <Accordion title="How should I wash my garments?">
            We recommend washing heavyweight organic cotton in cold water, inside out with similar colors. To retain the architectural drape and fit, lay the fleece flat to dry. For linen button-ups, line dry in the shade.
          </Accordion>
        </div>
      </div>
    </div>
  );
}
