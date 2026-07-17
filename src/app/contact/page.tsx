'use client';

import React, { useState } from 'react';
import { useToastStore } from '@/store/toastStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const addToast = useToastStore((state) => state.addToast);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        addToast('Your message has been sent. We will respond within 24 hours.', 'success');
        setName('');
        setEmail('');
        setMessage('');
      }, 1000);
    } else {
      addToast('Please complete all form fields.', 'error');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-12 py-16 font-sans space-y-12 flex-grow">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
          Support Center
        </span>
        <h1 className="text-3xl sm:text-4xl font-light text-text-primary tracking-tight mt-2">
          Contact NOVAIRE
        </h1>
        <p className="text-xs text-text-secondary leading-relaxed mt-2 max-w-md mx-auto">
          Need help with orders, sizing, or return manifests? Our studios are here to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Column: Form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 border border-border-muted p-8 bg-bg-card space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-4">
            Send Message
          </h2>
          <Input
            label="Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
          />
          <Input
            label="Email Address"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@example.com"
          />
          <div className="flex flex-col font-sans mb-4">
            <label className="text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-medium">
              Message / Inquiry
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Detail your inquiry regarding size, shipments, or returns..."
              className="w-full bg-bg-primary border border-border-muted px-4 py-3 text-sm text-text-primary rounded-none focus:outline-none focus:border-text-primary placeholder:text-text-secondary/40"
            />
          </div>
          <Button type="submit" variant="primary" className="w-full py-4 text-xs font-mono" isLoading={isSubmitting}>
            Send Message
          </Button>
        </form>

        {/* Right Column: Particulars */}
        <div className="md:col-span-5 space-y-8 pl-0 md:pl-8">
          <h2 className="text-xs font-mono uppercase tracking-widest text-text-secondary border-b border-border-muted pb-2">
            Studio Details
          </h2>

          <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
            {/* Email Support */}
            <div className="flex gap-3 items-start">
              <Mail className="h-4.5 w-4.5 text-text-primary stroke-[1.5] mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-0.5">
                  Email Support
                </h4>
                <p className="font-mono text-xs">concierge@novaire-studios.com</p>
                <p className="text-[10px] text-text-secondary/80">Average response time: Under 12 hours</p>
              </div>
            </div>

            {/* Direct WhatsApp */}
            <div className="flex gap-3 items-start">
              <MessageCircle className="h-4.5 w-4.5 text-text-primary stroke-[1.5] mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-0.5">
                  WhatsApp Concierge
                </h4>
                <a
                  href="https://wa.me/15550199281"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-text-primary hover:underline"
                >
                  +1 (555) 019-9281
                </a>
                <p className="text-[10px] text-text-secondary/80">Available Mon-Fri, 9AM-5PM PST</p>
              </div>
            </div>

            {/* Headquarters */}
            <div className="flex gap-3 items-start">
              <MapPin className="h-4.5 w-4.5 text-text-primary stroke-[1.5] mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-0.5">
                  Design Studio
                </h4>
                <p>120 Concrete Arch Plaza</p>
                <p>Suite 400, Portland, OR 97201</p>
                <p className="text-[10px] text-text-secondary/80 italic mt-1">Note: We operate as a digital flagship. Physical visits are by private invitation only.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
