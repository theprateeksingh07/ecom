'use client';

import React, { useState } from 'react';
import { Gift, Sparkles, Check, Send, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { formatCurrency } from '@/utils/formatCurrency';
import { useToastStore } from '@/store/toastStore';

type CardTheme = 'obsidian' | 'alabaster' | 'gold';

export default function GiftCardsPage() {
  const addToast = useToastStore((state) => state.addToast);

  const [selectedTheme, setSelectedTheme] = useState<CardTheme>('obsidian');
  const [amount, setAmount] = useState<number>(5000);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');

  // Balance Lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [balanceResult, setBalanceResult] = useState<string | null>(null);

  const themeStyles: Record<CardTheme, { bg: string; text: string; border: string; label: string }> = {
    obsidian: {
      bg: 'bg-[#0A0A0A]',
      text: 'text-[#FAF9F6]',
      border: 'border-neutral-800',
      label: 'Obsidian Noir Edition',
    },
    alabaster: {
      bg: 'bg-[#FAF9F6]',
      text: 'text-[#0A0A0A]',
      border: 'border-[#ECEAE6]',
      label: 'Alabaster Linen Edition',
    },
    gold: {
      bg: 'bg-gradient-to-br from-amber-950 via-neutral-900 to-amber-900',
      text: 'text-amber-100',
      border: 'border-amber-700/50',
      label: 'Atelier Gold Privilege Edition',
    },
  };

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (recipientName && recipientEmail && senderName) {
      addToast(`Digital Gift Voucher for ${formatCurrency(amount)} added to bag.`, 'success');
      setRecipientName('');
      setRecipientEmail('');
      setMessage('');
    } else {
      addToast('Please complete required recipient details.', 'error');
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (lookupCode.trim()) {
      setBalanceResult(`Voucher code "${lookupCode.trim().toUpperCase()}" holds active balance: ₹5,000.00.`);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-10 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Hero */}
        <div className="text-center border-b border-border-muted pb-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Digital Voucher Experience
          </span>
          <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-widest text-text-primary mt-1 mb-3">
            Atelier Gift Pass
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary max-w-lg mx-auto leading-relaxed">
            Give the privilege of choice with our digital gift vouchers, delivered instantly or on a scheduled date.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Card Customizer & Form (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Theme Selector */}
            <div>
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary mb-3">
                1. Select Digital Card Design
              </h2>
              <div className="grid grid-cols-3 gap-3">
                {(['obsidian', 'alabaster', 'gold'] as CardTheme[]).map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setSelectedTheme(theme)}
                    className={`p-3 border text-xs font-mono text-center uppercase tracking-wider transition-all cursor-pointer ${
                      selectedTheme === theme
                        ? 'border-text-primary ring-1 ring-text-primary/20 bg-bg-card font-bold'
                        : 'border-border-muted hover:border-text-secondary bg-neutral-50'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            {/* Denomination Selector */}
            <div>
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary mb-3">
                2. Choose Voucher Value
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {[2500, 5000, 10000, 25000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className={`py-3 px-2 border text-xs font-mono font-bold text-center transition-all cursor-pointer ${
                      amount === val
                        ? 'border-text-primary bg-text-primary text-bg-primary'
                        : 'border-border-muted hover:border-text-secondary bg-bg-card text-text-primary'
                    }`}
                  >
                    {formatCurrency(val)}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient Form */}
            <form onSubmit={handlePurchase} className="space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-2">
                3. Recipient Particulars
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Recipient Full Name"
                  placeholder="e.g. Eleanor Vance"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  required
                />
                <Input
                  label="Recipient Email Address"
                  type="email"
                  placeholder="eleanor@domain.com"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Your Name (Sender)"
                  placeholder="e.g. Alexander"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  required
                />
                <Input
                  label="Dispatch Date (Optional)"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  helperText="Leave empty for instant email delivery."
                />
              </div>

              <div className="flex flex-col font-sans">
                <label className="text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-medium">
                  Personalized Message (Optional)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a personal note to accompany the gift card..."
                  className="w-full bg-bg-card border border-border-muted px-4 py-3 text-sm text-text-primary rounded-none focus:outline-none focus:border-text-primary"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full h-12">
                Add Gift Card to Bag ({formatCurrency(amount)})
              </Button>
            </form>
          </div>

          {/* Live Digital Card Preview & Balance Lookup (5 Cols) */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <div>
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary mb-3">
                Live Voucher Preview
              </h2>

              {/* Digital Card Render */}
              <div
                className={`aspect-[1.58/1] w-full p-6 ${themeStyles[selectedTheme].bg} ${themeStyles[selectedTheme].text} border ${themeStyles[selectedTheme].border} shadow-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest opacity-70 block">
                      NOVAIRE ATELIER
                    </span>
                    <span className="text-xs font-light tracking-widest uppercase">Digital Gift Pass</span>
                  </div>
                  <Sparkles className="h-5 w-5 opacity-80 stroke-[1.5]" />
                </div>

                <div className="my-auto">
                  <span className="text-2xl sm:text-3xl font-mono font-bold tracking-wider block">
                    {formatCurrency(amount)}
                  </span>
                  {recipientName && (
                    <span className="text-xs font-sans opacity-90 block mt-1">
                      For: {recipientName}
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-end text-[10px] font-mono opacity-70 border-t border-current/20 pt-2">
                  <span>{themeStyles[selectedTheme].label}</span>
                  <span>NOV-GIFT-VOUCHER</span>
                </div>
              </div>
            </div>

            {/* Balance Lookup Form */}
            <div className="border border-border-muted p-6 bg-bg-card space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-text-primary">
                Check Voucher Balance
              </h3>
              <form onSubmit={handleLookup} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 16-digit voucher code"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  className="flex-grow border border-border-muted px-3 py-2 text-xs font-mono text-text-primary uppercase focus:outline-none focus:border-text-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-text-primary text-bg-primary text-xs uppercase font-medium cursor-pointer"
                >
                  Check
                </button>
              </form>
              {balanceResult && (
                <p className="text-xs font-mono text-emerald-700 bg-emerald-50 p-2.5 border border-emerald-200" aria-live="polite">
                  {balanceResult}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
