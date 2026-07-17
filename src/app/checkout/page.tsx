'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldCheck, Lock, CreditCard, ChevronRight, ArrowLeft, Ticket, Check } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useToastStore } from '@/store/toastStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import Image from 'next/image';
import { formatCurrency } from '@/utils/formatCurrency';

// Form validation schema using Zod
const checkoutSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  street: z.string().min(1, 'Street address is required'),
  apartment: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(2, 'State code must be at least 2 characters'),
  zip: z.string().min(5, 'ZIP code must be 5 digits').max(5, 'ZIP code must be 5 digits'),
  phone: z.string().min(10, 'Please enter a valid 10-digit phone number'),
  paymentMethod: z.enum(['card', 'upi', 'cod']),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
  upiId: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useCartStore((state) => state.getCartSubtotal)();
  const giftWrapTotal = useCartStore((state) => state.getGiftWrappingTotal)();
  const addOrder = useAuthStore((state) => state.addOrder);
  const addToast = useToastStore((state) => state.addToast);

  // States
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Shipping (Contact), 2: Delivery (Address), 3: Payment, 4: Review
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in dollars
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [couponApplied, setCouponApplied] = useState(false);

  // Form setup
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: 'all',
    defaultValues: {
      paymentMethod: 'card',
      email: '',
      firstName: '',
      lastName: '',
      street: '',
      apartment: '',
      city: '',
      state: '',
      zip: '',
      phone: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
      upiId: '',
    },
  });

  const selectedPayment = watch('paymentMethod');

  // If cart is empty, redirect back to shop
  useEffect(() => {
    if (cart.length === 0) {
      addToast('Your bag is empty. Redirecting to shop...', 'info');
      router.push('/shop');
    }
  }, [cart, router, addToast]);

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'NOVAIRE10') {
      setAppliedDiscount(subtotal * 0.10); // 10% discount
      setCouponApplied(true);
      addToast('Coupon "NOVAIRE10" applied successfully: 10% Off.', 'success');
    } else {
      addToast('Invalid coupon code.', 'error');
    }
  };

  const removeCoupon = () => {
    setAppliedDiscount(0);
    setCouponApplied(false);
    setCouponCode('');
    addToast('Coupon code removed.', 'info');
  };

  // Shipping Calculations
  const shippingFee = shippingMethod === 'standard' ? 0.00 : 500.00;
  const total = subtotal + giftWrapTotal + shippingFee - appliedDiscount;

  const handleNextStep = async () => {
    if (step === 1) {
      // Step 1: Shipping (Contact Info)
      const isStepValid = await trigger(['email', 'firstName', 'lastName', 'phone']);
      if (isStepValid) {
        setStep(2);
      } else {
        addToast('Please complete your contact info correctly.', 'error');
      }
    } else if (step === 2) {
      // Step 2: Delivery (Address & Method)
      const isStepValid = await trigger(['street', 'city', 'state', 'zip']);
      if (isStepValid) {
        setStep(3);
      } else {
        addToast('Please complete all delivery fields correctly.', 'error');
      }
    } else if (step === 3) {
      // Step 3: Payment details validation
      let isStepValid = true;
      if (selectedPayment === 'card') {
        isStepValid = await trigger(['cardNumber', 'cardExpiry', 'cardCvv']);
      } else if (selectedPayment === 'upi') {
        isStepValid = await trigger(['upiId']);
      }
      
      if (isStepValid) {
        setStep(4);
      } else {
        addToast('Please fill out your payment details correctly.', 'error');
      }
    }
  };

  const handleFormSubmit = (values: CheckoutFormValues) => {
    // Generate mock order details
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingNumber = `TRK-US${Math.floor(10000000 + Math.random() * 90000000)}`;
    const date = new Date().toISOString();

    const orderAddress = {
      id: `addr-${Date.now()}`,
      name: `${values.firstName} ${values.lastName}`,
      street: values.street + (values.apartment ? `, Apt ${values.apartment}` : ''),
      city: values.city,
      state: values.state,
      zip: values.zip,
      country: 'United States',
      isDefault: false,
    };

    const paymentLabel = 
      values.paymentMethod === 'card'
        ? `Credit Card (ending in ${values.cardNumber?.slice(-4) || '4242'})`
        : values.paymentMethod === 'upi'
        ? `UPI VPA (${values.upiId || 'user@upi'})`
        : 'Cash on Delivery (COD)';

    addOrder({
      id: orderId,
      items: cart,
      subtotal,
      shipping: shippingFee,
      discount: appliedDiscount,
      total,
      status: 'placed',
      date,
      address: orderAddress,
      paymentMethod: paymentLabel,
      trackingNumber,
      trackingHistory: [
        { status: 'placed', date, description: 'Order submitted and checkout verified.' }
      ]
    });

    addToast('Order placed successfully!', 'success');
    clearCart();
    router.push(`/order-success?id=${orderId}`);
  };

  if (cart.length === 0) return null;

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col font-sans">
      {/* Checkout Minimal Header */}
      <header className="border-b border-border-muted bg-bg-card py-6 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Shop</span>
          </Link>
          <span className="text-sm uppercase tracking-[0.25em] font-semibold">
            NOVAIRE
          </span>
          <span className="text-xs font-mono uppercase text-text-secondary flex items-center gap-1">
            <Lock className="h-3 w-3" /> Secure Checkout
          </span>
        </div>
      </header>

      {/* Main Grid Checkout content */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start flex-grow">
        {/* Left Column: Checkout Multi-step Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="lg:col-span-7 space-y-8">
          {/* Progress Indicators */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 border-b border-border-muted pb-4 font-mono text-[10px] uppercase tracking-widest text-text-secondary select-none">
            <button
              type="button"
              onClick={() => step > 1 && setStep(1)}
              className={`pb-1 transition-colors ${
                step === 1 ? 'text-text-primary font-bold border-b border-text-primary' : 'hover:text-text-primary'
              }`}
            >
              01 / Shipping
            </button>
            <ChevronRight className="h-3 w-3 text-text-secondary/35" />
            <button
              type="button"
              onClick={() => step > 2 && setStep(2)}
              className={`pb-1 transition-colors ${
                step === 2 ? 'text-text-primary font-bold border-b border-text-primary' : 'hover:text-text-primary'
              }`}
            >
              02 / Delivery
            </button>
            <ChevronRight className="h-3 w-3 text-text-secondary/35" />
            <button
              type="button"
              onClick={() => step > 3 && setStep(3)}
              className={`pb-1 transition-colors ${
                step === 3 ? 'text-text-primary font-bold border-b border-text-primary' : 'hover:text-text-primary'
              }`}
            >
              03 / Payment
            </button>
            <ChevronRight className="h-3 w-3 text-text-secondary/35" />
            <span className={`pb-1 ${step === 4 ? 'text-text-primary font-bold border-b border-text-primary' : ''}`}>
              04 / Review
            </span>
          </div>

          {/* STEP 1: Shipping Details (Contact Info) */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <h2 className="text-lg font-light text-text-primary uppercase tracking-wider mb-2">
                  Customer & Shipping Info
                </h2>
                <p className="text-xs text-text-secondary leading-relaxed mb-4">
                  Provide your email and full name. If you have saved profiles, you can log in on the account page.
                </p>
              </div>
              
              <Input
                label="Email Address"
                placeholder="your.email@domain.com"
                type="email"
                error={errors.email?.message}
                {...register('email')}
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  placeholder="Jane"
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
              </div>

              <Input
                label="Phone Number"
                placeholder="5035550192"
                type="tel"
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Button
                type="button"
                onClick={handleNextStep}
                variant="primary"
                className="w-full mt-4"
              >
                Continue to Delivery
              </Button>
            </div>
          )}

          {/* STEP 2: Delivery Details (Address & Shipping Method) */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-lg font-light text-text-primary uppercase tracking-wider mb-4">
                Delivery Address
              </h2>

              <Input
                label="Street Address"
                placeholder="123 Architectural Lane"
                error={errors.street?.message}
                {...register('street')}
              />

              <Input
                label="Apartment, Suite, etc. (Optional)"
                placeholder="Apt 4B"
                error={errors.apartment?.message}
                {...register('apartment')}
              />

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1.5">
                  <Input
                    label="City"
                    placeholder="Portland"
                    error={errors.city?.message}
                    {...register('city')}
                  />
                </div>
                <div>
                  <Input
                    label="State"
                    placeholder="OR"
                    maxLength={2}
                    error={errors.state?.message}
                    {...register('state')}
                  />
                </div>
                <div>
                  <Input
                    label="ZIP Code"
                    placeholder="97201"
                    maxLength={5}
                    error={errors.zip?.message}
                    {...register('zip')}
                  />
                </div>
              </div>

              {/* Shipping Delivery Speed */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs uppercase tracking-widest text-text-secondary font-mono">
                  Shipping Speed Method
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center justify-between border border-border-muted p-4 bg-bg-card cursor-pointer select-none">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={shippingMethod === 'standard'}
                        onChange={() => setShippingMethod('standard')}
                        className="text-accent focus:ring-accent h-4 w-4"
                      />
                      <div className="text-sm font-medium text-text-primary">
                        Standard Courier Shipping
                        <span className="text-xs text-text-secondary block font-normal mt-0.5">3-5 Delivery Business Days</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-text-primary">FREE</span>
                  </label>

                  <label className="flex items-center justify-between border border-border-muted p-4 bg-bg-card cursor-pointer select-none">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        checked={shippingMethod === 'express'}
                        onChange={() => setShippingMethod('express')}
                        className="text-accent focus:ring-accent h-4 w-4"
                      />
                      <div className="text-sm font-medium text-text-primary">
                        Express Overnight Courier
                        <span className="text-xs text-text-secondary block font-normal mt-0.5">Next Business Day Delivery</span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-text-primary">₹500</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setStep(1)}
                  variant="secondary"
                  className="w-1/3"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handleNextStep}
                  variant="primary"
                  className="flex-grow"
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Details */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-lg font-light text-text-primary uppercase tracking-wider mb-4">
                Select Payment Method
              </h2>

              <div className="space-y-3">
                {/* Credit Card radio */}
                <label className="flex items-start gap-3 border border-border-muted p-4 bg-bg-card cursor-pointer select-none">
                  <input
                    type="radio"
                    value="card"
                    checked={selectedPayment === 'card'}
                    {...register('paymentMethod')}
                    className="text-accent focus:ring-accent h-4 w-4 mt-0.5"
                  />
                  <div className="flex-grow">
                    <span className="text-sm font-medium text-text-primary flex items-center gap-1.5">
                      <CreditCard className="h-4 w-4 stroke-[1.5]" />
                      Credit / Debit Card
                    </span>
                    
                    {selectedPayment === 'card' && (
                      <div className="mt-4 space-y-3 animate-fade-in">
                        <Input
                          label="Card Number"
                          placeholder="4111 2222 3333 4444"
                          maxLength={19}
                          {...register('cardNumber')}
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            label="Expiration Date"
                            placeholder="MM/YY"
                            maxLength={5}
                            {...register('cardExpiry')}
                          />
                          <Input
                            label="CVV"
                            placeholder="123"
                            maxLength={3}
                            {...register('cardCvv')}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>

                {/* UPI VPA radio */}
                <label className="flex items-start gap-3 border border-border-muted p-4 bg-bg-card cursor-pointer select-none">
                  <input
                    type="radio"
                    value="upi"
                    checked={selectedPayment === 'upi'}
                    {...register('paymentMethod')}
                    className="text-accent focus:ring-accent h-4 w-4 mt-0.5"
                  />
                  <div className="flex-grow">
                    <span className="text-sm font-medium text-text-primary">
                      Unified Payments Interface (UPI)
                    </span>
                    
                    {selectedPayment === 'upi' && (
                      <div className="mt-4 animate-fade-in">
                        <Input
                          label="UPI ID / VPA Address"
                          placeholder="name@upi"
                          {...register('upiId')}
                        />
                      </div>
                    )}
                  </div>
                </label>

                {/* Cash on Delivery radio */}
                <label className="flex items-start gap-3 border border-border-muted p-4 bg-bg-card cursor-pointer select-none">
                  <input
                    type="radio"
                    value="cod"
                    checked={selectedPayment === 'cod'}
                    {...register('paymentMethod')}
                    className="text-accent focus:ring-accent h-4 w-4 mt-0.5"
                  />
                  <div className="flex-grow">
                    <span className="text-sm font-medium text-text-primary">
                      Cash on Delivery (COD)
                    </span>
                    <span className="text-xs text-text-secondary block font-normal mt-0.5">
                      Pay cash at door when courier arrives. COD is available for free.
                    </span>
                  </div>
                </label>
              </div>

              {/* Safety Badging */}
              <div className="bg-[#FAF9F6] border border-border-muted p-4 text-xs text-text-secondary flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-accent stroke-[1.5] mt-0.5 flex-shrink-0" />
                <p className="leading-relaxed">
                  Your payment is protected under 256-bit encryption standards. We process payments securely and never cache your credit card parameters.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setStep(2)}
                  variant="secondary"
                  className="w-1/3"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handleNextStep}
                  variant="primary"
                  className="flex-grow font-semibold"
                >
                  Continue to Review
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: Review Details */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-lg font-light text-text-primary uppercase tracking-wider mb-2">
                  Review Your Order
                </h2>
                <p className="text-xs text-text-secondary leading-relaxed mb-4">
                  Please review your details before completing your order.
                </p>
              </div>

              <div className="border border-border-muted p-6 space-y-5 bg-bg-card text-sm">
                {/* Contact Summary */}
                <div className="flex justify-between items-start border-b border-border-muted pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary block mb-1">
                      Contact Information
                    </span>
                    <p className="font-medium text-text-primary">{watch('firstName')} {watch('lastName')}</p>
                    <p className="text-xs text-text-secondary">{watch('email')}</p>
                    <p className="text-xs text-text-secondary">{watch('phone')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-text-secondary hover:text-text-primary underline font-mono uppercase tracking-wider"
                  >
                    Edit
                  </button>
                </div>

                {/* Delivery Summary */}
                <div className="flex justify-between items-start border-b border-border-muted pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary block mb-1">
                      Delivery Details
                    </span>
                    <p className="font-medium text-text-primary">
                      {watch('street')}
                      {watch('apartment') ? `, Apt ${watch('apartment')}` : ''}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {watch('city')}, {watch('state')} {watch('zip')}
                    </p>
                    <p className="text-xs text-text-secondary uppercase font-mono tracking-widest mt-1">
                      Method: {shippingMethod === 'standard' ? 'Standard Courier (Free)' : 'Express Overnight (₹500)'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs text-text-secondary hover:text-text-primary underline font-mono uppercase tracking-wider"
                  >
                    Edit
                  </button>
                </div>

                {/* Payment Summary */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary block mb-1">
                      Payment Method
                    </span>
                    <p className="font-medium text-text-primary uppercase text-xs tracking-wider">
                      {selectedPayment === 'card' 
                        ? `Credit Card (ending in ${watch('cardNumber')?.slice(-4) || '4242'})`
                        : selectedPayment === 'upi'
                        ? `UPI ID (${watch('upiId') || 'user@upi'})`
                        : 'Cash on Delivery (COD)'
                      }
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs text-text-secondary hover:text-text-primary underline font-mono uppercase tracking-wider"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={() => setStep(3)}
                  variant="secondary"
                  className="w-1/3"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-grow font-semibold"
                >
                  Complete Secure Order
                </Button>
              </div>
            </div>
          )}
        </form>

        {/* Right Column: Sticky Order Summary */}
        <aside className="lg:col-span-5 border border-border-muted bg-bg-card p-6 sm:p-8 space-y-6 sticky top-24">
          <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary">
            Order Summary
          </h3>

          {/* Cart Item Lists */}
          <div className="max-h-[250px] overflow-y-auto space-y-4 pr-2">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="flex gap-4 items-center"
              >
                {/* Thumb */}
                <div className="aspect-[1/1] w-12 h-12 relative border border-border-muted bg-bg-primary overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                {/* Details */}
                <div className="flex-grow min-w-0">
                  <h4 className="text-xs font-semibold text-text-primary truncate">
                    {item.product.name}
                  </h4>
                  <p className="text-[10px] text-text-secondary truncate">
                    Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.quantity}
                  </p>
                </div>
                {/* Price */}
                <span className="text-xs font-mono text-text-primary flex-shrink-0 font-medium">
                  {formatCurrency(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <hr className="border-border-muted/50" />

          {/* Coupon Fields */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary block">
              Promo Coupon / Gift Card
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                disabled={couponApplied}
                placeholder="Enter NOVAIRE10"
                className="flex-grow bg-bg-primary border border-border-muted px-4 py-2.5 text-xs font-mono uppercase tracking-widest text-text-primary focus:outline-none focus:border-text-primary disabled:opacity-50"
              />
              {couponApplied ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={removeCoupon}
                  className="text-xs py-2.5 px-4 font-mono"
                >
                  Clear
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={applyCoupon}
                  className="text-xs py-2.5 px-4 font-mono"
                >
                  Apply
                </Button>
              )}
            </div>
            {couponApplied && (
              <p className="text-[10px] font-mono text-emerald-600 flex items-center gap-1 mt-1">
                <Check className="h-3.5 w-3.5" /> Coupon "NOVAIRE10" Applied (10% Discount)
              </p>
            )}
          </div>

          <hr className="border-border-muted/50" />

          {/* Calculations Breakout */}
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal</span>
              <span className="font-mono text-text-primary">{formatCurrency(subtotal)}</span>
            </div>

            {giftWrapTotal > 0 && (
              <div className="flex justify-between text-text-secondary">
                <span>Gift Wrapping Fee</span>
                <span className="font-mono text-text-primary">{formatCurrency(giftWrapTotal)}</span>
              </div>
            )}

            <div className="flex justify-between text-text-secondary">
              <span>Shipping Fee</span>
              <span className="font-mono text-text-primary">
                {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
              </span>
            </div>

            {appliedDiscount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount Promo</span>
                <span className="font-mono">-{formatCurrency(appliedDiscount)}</span>
              </div>
            )}

            <div className="border-t border-border-muted/60 pt-3 mt-3 flex justify-between text-sm font-semibold text-text-primary">
              <span>Grand Total</span>
              <span className="font-mono">{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
