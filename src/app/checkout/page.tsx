'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/utils/formatCurrency';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/Button';
import { addressAutocompleteService, AddressSuggestion } from '@/services/addressService';
import { ShieldCheck, RotateCcw, Truck, Lock, ArrowLeft, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

type Step = 'information' | 'delivery' | 'payment' | 'confirmation';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartSubtotal, getGiftWrappingTotal, getDiscountAmount, getFinalTotal, appliedPromo, getFreeShippingProgress } = useCartStore();

  const [currentStep, setCurrentStep] = useState<Step>('information');
  const [checkoutMode, setCheckoutMode] = useState<'guest' | 'login'>('guest');

  // Form states
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [state, setState] = useState('Maharashtra');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState('');
  const [saveInfo, setSaveInfo] = useState(true);

  // Delivery method
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [upiId, setUpiId] = useState('');

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Address Autocomplete state
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [isSearchingAddress, setIsSearchingAddress] = useState(false);

  const subtotal = getCartSubtotal();
  const giftWrap = getGiftWrappingTotal();
  const discount = getDiscountAmount();
  const { isUnlocked } = getFreeShippingProgress();
  const shippingFee = deliveryMethod === 'express' ? 250 : isUnlocked ? 0 : 150;
  const finalTotal = subtotal + giftWrap - discount + shippingFee;

  // Address autocomplete search handler
  useEffect(() => {
    if (!addressLine1 || addressLine1.length < 3) {
      setSuggestions([]);
      return;
    }

    let isMounted = true;
    setIsSearchingAddress(true);
    addressAutocompleteService
      .searchAddress(addressLine1)
      .then((results) => {
        if (isMounted) {
          setSuggestions(results);
          setIsSearchingAddress(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsSearchingAddress(false);
      });

    return () => {
      isMounted = false;
    };
  }, [addressLine1]);

  const selectSuggestion = (s: AddressSuggestion) => {
    setAddressLine1(s.addressLine1);
    if (s.addressLine2) setAddressLine2(s.addressLine2);
    setCity(s.city);
    setState(s.state);
    setPostalCode(s.postalCode);
    setSuggestions([]);
  };

  const validateInformationStep = () => {
    const newErrors: Record<string, string> = {};
    if (!email || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email address';
    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!addressLine1.trim()) newErrors.addressLine1 = 'Street address is required';
    if (!city.trim()) newErrors.city = 'City is required';
    if (!postalCode.trim() || postalCode.length < 5) newErrors.postalCode = 'Valid postal code required';
    if (!phone.trim() || phone.length < 10) newErrors.phone = '10-digit mobile number required for order tracking';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 'information') {
      if (validateInformationStep()) {
        setCurrentStep('delivery');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (currentStep === 'delivery') {
      setCurrentStep('payment');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (currentStep === 'payment') {
      // Complete order
      const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
      router.push(`/order-success?orderId=${orderId}`);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 font-sans">
        <h1 className="text-lg uppercase tracking-widest font-semibold text-text-primary mb-3">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-xs text-text-secondary max-w-sm leading-relaxed mb-6">
          Add items to your shopping bag to proceed through our secure luxury checkout.
        </p>
        <Button variant="primary" size="md">
          <Link href="/shop">Explore Shop</Link>
        </Button>
      </div>
    );
  }

  const stepsList: { id: Step; label: string }[] = [
    { id: 'information', label: '1. Information' },
    { id: 'delivery', label: '2. Delivery' },
    { id: 'payment', label: '3. Payment' },
    { id: 'confirmation', label: '4. Confirmation' },
  ];

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumbs / Timeless Step Indicator */}
        <div className="mb-10 pb-6 border-b border-border-muted flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link href="/shop" className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary flex items-center gap-1.5 mb-2 font-medium">
              <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" /> Return to Bag
            </Link>
            <h1 className="text-2xl uppercase tracking-widest font-light text-text-primary">
              Checkout Experience
            </h1>
          </div>

          {/* Timeless Progress Labels */}
          <nav aria-label="Checkout Progress" className="flex items-center gap-3 text-xs uppercase tracking-wider font-medium">
            {stepsList.map((stepItem, idx) => {
              const isCurrent = currentStep === stepItem.id;
              const isCompleted =
                (currentStep === 'delivery' && idx === 0) ||
                (currentStep === 'payment' && idx <= 1) ||
                (currentStep === 'confirmation' && idx <= 2);

              return (
                <React.Fragment key={stepItem.id}>
                  {idx > 0 && <ChevronRight className="h-3 w-3 text-text-secondary/40" />}
                  <span
                    className={`${
                      isCurrent
                        ? 'text-text-primary font-semibold underline underline-offset-4'
                        : isCompleted
                        ? 'text-emerald-700'
                        : 'text-text-secondary/50'
                    }`}
                  >
                    {stepItem.label}
                  </span>
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Desktop 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Form Area (7 Cols) */}
          <div className="lg:col-span-7 space-y-10">
            {/* Express Checkout Options (Clearly Labeled Demo) */}
            <div className="p-6 bg-bg-card border border-border-muted">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest text-text-secondary font-medium">
                  Express Checkout
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-neutral-200 text-text-secondary rounded-none">
                  Simulated Options
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleNextStep()}
                  className="py-3 px-4 bg-neutral-900 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-neutral-800 transition-colors cursor-pointer"
                  title="Simulated Apple Pay Demo"
                >
                  <span> Pay</span>
                  <span className="text-[9px] opacity-70 font-mono">(Demo)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNextStep()}
                  className="py-3 px-4 bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-blue-700 transition-colors cursor-pointer"
                  title="Simulated Google Pay Demo"
                >
                  <span>G Pay</span>
                  <span className="text-[9px] opacity-70 font-mono">(Demo)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNextStep()}
                  className="py-3 px-4 bg-purple-700 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-purple-800 transition-colors cursor-pointer"
                  title="Simulated Shop Pay Demo"
                >
                  <span>Shop Pay</span>
                  <span className="text-[9px] opacity-70 font-mono">(Demo)</span>
                </button>
              </div>
            </div>

            {/* Mode Switcher: Guest vs Sign In */}
            <div className="flex border-b border-border-muted text-xs uppercase tracking-wider font-medium">
              <button
                type="button"
                onClick={() => setCheckoutMode('guest')}
                className={`py-3 px-6 border-b-2 transition-colors cursor-pointer ${
                  checkoutMode === 'guest'
                    ? 'border-text-primary text-text-primary font-semibold'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                Checkout as Guest
              </button>
              <button
                type="button"
                onClick={() => setCheckoutMode('login')}
                className={`py-3 px-6 border-b-2 transition-colors cursor-pointer ${
                  checkoutMode === 'login'
                    ? 'border-text-primary text-text-primary font-semibold'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                Sign In to Account
              </button>
            </div>

            {/* STEP 1: INFORMATION */}
            {currentStep === 'information' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-4">
                    Contact Details
                  </h2>
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                    helperText="Order confirmation & tracking updates will be delivered here."
                  />
                  <Input
                    label="Mobile Number"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    error={errors.phone}
                    helperText="Required for SMS delivery notifications from courier."
                  />
                </div>

                <div>
                  <h2 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-4">
                    Shipping Address
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      placeholder="e.g. Alexander"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      error={errors.firstName}
                    />
                    <Input
                      label="Last Name"
                      placeholder="e.g. Vance"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      error={errors.lastName}
                    />
                  </div>

                  {/* Address Line 1 with Autocomplete dropdown */}
                  <div className="relative">
                    <Input
                      label="Street Address"
                      placeholder="Start typing your street address..."
                      value={addressLine1}
                      onChange={(e) => setAddressLine1(e.target.value)}
                      error={errors.addressLine1}
                      isLoading={isSearchingAddress}
                      helperText="Smart address autocomplete active"
                    />

                    {/* Address Autocomplete Suggestions Dropdown */}
                    {suggestions.length > 0 && (
                      <div className="absolute top-[72px] left-0 right-0 z-50 bg-bg-card border border-border-muted shadow-xl max-h-60 overflow-y-auto font-sans">
                        <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-text-secondary bg-neutral-100 font-mono">
                          Suggested Addresses
                        </div>
                        {suggestions.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => selectSuggestion(s)}
                            className="w-full text-left px-4 py-2.5 text-xs text-text-primary hover:bg-neutral-100 transition-colors border-b border-border-muted/50 last:border-0 cursor-pointer"
                          >
                            <span className="font-medium block">{s.addressLine1}</span>
                            <span className="text-[11px] text-text-secondary block font-mono">{s.city}, {s.state} {s.postalCode}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <Input
                    label="Apartment, suite, unit (optional)"
                    placeholder="e.g. Apt 4B"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                  />

                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      label="City"
                      placeholder="e.g. Mumbai"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      error={errors.city}
                    />
                    <Input
                      label="State"
                      placeholder="e.g. Maharashtra"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    />
                    <Input
                      label="PIN / Postal Code"
                      placeholder="e.g. 400050"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      error={errors.postalCode}
                    />
                  </div>

                  <Checkbox
                    label="Save this address for fast checkout in future sessions"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                  />
                </div>

                <div className="pt-4">
                  <Button variant="primary" size="lg" className="w-full h-12" onClick={handleNextStep}>
                    Continue to Delivery
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2: DELIVERY */}
            {currentStep === 'delivery' && (
              <div className="space-y-6">
                <div className="p-4 bg-neutral-50 border border-border-muted text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Contact:</span>
                    <span className="text-text-primary font-mono">{email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Deliver to:</span>
                    <span className="text-text-primary font-mono">{addressLine1}, {city}, {postalCode}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentStep('information')}
                    className="text-[11px] uppercase tracking-wider text-text-secondary hover:text-text-primary underline mt-2 cursor-pointer"
                  >
                    Edit Information
                  </button>
                </div>

                <div>
                  <h2 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-4">
                    Select Delivery Method
                  </h2>

                  <div className="space-y-3">
                    <label
                      onClick={() => setDeliveryMethod('standard')}
                      className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                        deliveryMethod === 'standard'
                          ? 'border-text-primary bg-bg-card ring-1 ring-text-primary/10'
                          : 'border-border-muted bg-bg-primary hover:border-text-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="delivery"
                          checked={deliveryMethod === 'standard'}
                          onChange={() => setDeliveryMethod('standard')}
                          className="accent-text-primary"
                        />
                        <div>
                          <p className="text-xs font-semibold text-text-primary uppercase tracking-wider">
                            Standard Complimentary Shipping
                          </p>
                          <p className="text-[11px] text-text-secondary">
                            Delivered in 3–5 business days via carbon-neutral carrier
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-medium text-emerald-700">
                        {isUnlocked ? 'COMPLIMENTARY' : formatCurrency(150)}
                      </span>
                    </label>

                    <label
                      onClick={() => setDeliveryMethod('express')}
                      className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                        deliveryMethod === 'express'
                          ? 'border-text-primary bg-bg-card ring-1 ring-text-primary/10'
                          : 'border-border-muted bg-bg-primary hover:border-text-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="delivery"
                          checked={deliveryMethod === 'express'}
                          onChange={() => setDeliveryMethod('express')}
                          className="accent-text-primary"
                        />
                        <div>
                          <p className="text-xs font-semibold text-text-primary uppercase tracking-wider flex items-center gap-1.5">
                            Priority Express Air Delivery <Sparkles className="h-3 w-3 text-accent stroke-[1.5]" />
                          </p>
                          <p className="text-[11px] text-text-secondary">
                            Guaranteed next-day dispatch & 1-2 day delivery
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-medium text-text-primary">
                        {formatCurrency(250)}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <Button variant="outline" size="lg" className="w-1/3" onClick={() => setCurrentStep('information')}>
                    Back
                  </Button>
                  <Button variant="primary" size="lg" className="w-2/3 h-12" onClick={handleNextStep}>
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3: PAYMENT */}
            {currentStep === 'payment' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-sm uppercase tracking-widest font-semibold text-text-primary mb-4">
                    Payment Options
                  </h2>

                  <div className="space-y-3 mb-6">
                    <label
                      onClick={() => setPaymentMethod('card')}
                      className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                        paymentMethod === 'card' ? 'border-text-primary bg-bg-card' : 'border-border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                        />
                        <span className="text-xs uppercase tracking-wider font-medium">
                          Credit / Debit Card (Visa, Mastercard, Amex)
                        </span>
                      </div>
                      <Lock className="h-4 w-4 text-text-secondary stroke-[1.5]" />
                    </label>

                    {paymentMethod === 'card' && (
                      <div className="p-4 bg-neutral-50 border border-t-0 border-border-muted space-y-4 font-sans">
                        <Input
                          label="Card Number"
                          placeholder="4532 •••• •••• 8924"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            label="Expiration (MM/YY)"
                            placeholder="08/28"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                          />
                          <Input
                            label="Security Code (CVC)"
                            placeholder="321"
                            type="password"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    <label
                      onClick={() => setPaymentMethod('upi')}
                      className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                        paymentMethod === 'upi' ? 'border-text-primary bg-bg-card' : 'border-border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'upi'}
                          onChange={() => setPaymentMethod('upi')}
                        />
                        <span className="text-xs uppercase tracking-wider font-medium">
                          UPI Instant Payment (GPay, PhonePe, Paytm)
                        </span>
                      </div>
                    </label>

                    {paymentMethod === 'upi' && (
                      <div className="p-4 bg-neutral-50 border border-t-0 border-border-muted space-y-3 font-sans">
                        <Input
                          label="UPI Virtual Payment Address"
                          placeholder="name@okaxis"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          helperText="A payment request notification will be sent to your UPI app."
                        />
                      </div>
                    )}

                    <label
                      onClick={() => setPaymentMethod('cod')}
                      className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${
                        paymentMethod === 'cod' ? 'border-text-primary bg-bg-card' : 'border-border-muted'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                        />
                        <span className="text-xs uppercase tracking-wider font-medium">
                          Cash on Delivery (Verified Contact)
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Trust Badges Bar */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-neutral-50 border border-border-muted text-center text-xs">
                  <div className="flex flex-col items-center">
                    <ShieldCheck className="h-5 w-5 text-text-primary mb-1 stroke-[1.25]" />
                    <span className="font-medium">256-Bit SSL Encrypted</span>
                  </div>
                  <div className="flex flex-col items-center border-x border-border-muted">
                    <RotateCcw className="h-5 w-5 text-text-primary mb-1 stroke-[1.25]" />
                    <span className="font-medium">30-Day Returns</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Truck className="h-5 w-5 text-text-primary mb-1 stroke-[1.25]" />
                    <span className="font-medium">Carbon Neutral</span>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <Button variant="outline" size="lg" className="w-1/3" onClick={() => setCurrentStep('delivery')}>
                    Back
                  </Button>
                  <Button variant="primary" size="lg" className="w-2/3 h-12" onClick={handleNextStep}>
                    Complete Purchase ({formatCurrency(finalTotal)})
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Desktop Order Summary (5 Cols) with Zero CLS */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-bg-card border border-border-muted p-6 space-y-6">
            <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-4 flex justify-between items-center">
              <span>Order Summary</span>
              <span className="font-mono text-text-secondary">({cart.length} items)</span>
            </h2>

            {/* Item list */}
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  className="flex gap-3 text-xs items-center"
                >
                  <div className="w-14 h-14 relative bg-neutral-100 border border-border-muted overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-medium text-text-primary leading-tight">{item.product.name}</h3>
                    <p className="text-[11px] text-text-secondary mt-0.5">
                      Qty: {item.quantity} | Size: {item.selectedSize}
                    </p>
                  </div>
                  <span className="font-mono text-text-primary font-medium">
                    {formatCurrency(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="border-t border-border-muted pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal</span>
                <span className="font-mono text-text-primary">{formatCurrency(subtotal)}</span>
              </div>

              {giftWrap > 0 && (
                <div className="flex justify-between text-text-secondary">
                  <span>Gift Packaging</span>
                  <span className="font-mono text-text-primary">{formatCurrency(giftWrap)}</span>
                </div>
              )}

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Privilege Discount ({appliedPromo?.code})</span>
                  <span className="font-mono">-{formatCurrency(discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-text-secondary">
                <span>Shipping</span>
                <span className="font-mono text-text-primary">
                  {shippingFee === 0 ? <span className="text-emerald-700 font-medium">COMPLIMENTARY</span> : formatCurrency(shippingFee)}
                </span>
              </div>

              <div className="border-t border-border-muted/60 pt-3 flex justify-between text-sm font-semibold text-text-primary">
                <span>Total Due</span>
                <span className="font-mono text-base">{formatCurrency(finalTotal)}</span>
              </div>
            </div>

            {/* Guarantee Note */}
            <div className="p-3 bg-neutral-50 border border-border-muted/50 text-[11px] text-text-secondary flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 flex-shrink-0 mt-0.5 stroke-[1.5]" />
              <span>Includes complimentary 30-day effortless return privilege and warranty coverage.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
