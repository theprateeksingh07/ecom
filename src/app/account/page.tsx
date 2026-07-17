'use client';

import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { useToastStore } from '@/store/toastStore';
import { Product } from '@/types';
import { PRODUCTS } from '@/data/products';
import { formatCurrency } from '@/utils/formatCurrency';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ShoppingBag, MapPin, Heart, RefreshCw, Award, LogOut, Check, ChevronRight, X, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AccountPage() {
  const { user, login, logout, addresses, addAddress, deleteAddress, setDefaultAddress, orders } = useAuthStore();
  const wishlistIds = useWishlistStore((state) => state.wishlist);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const addToast = useToastStore((state) => state.addToast);

  // Nav tab states
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist' | 'returns' | 'loyalty'>('orders');

  // Auth Forms States
  const [isRegister, setIsRegister] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Address Form States
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrName, setAddrName] = useState('');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrZip, setAddrZip] = useState('');

  // Returns Portal States
  const [selectedOrderReturn, setSelectedOrderReturn] = useState<string>('');
  const [returnReason, setReturnReason] = useState('');
  const [returnSuccess, setReturnSuccess] = useState(false);

  // Authenticate triggers
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      login(email, 'Sarah Connor');
      addToast('Welcome back, Sarah Connor.', 'success');
      setEmail('');
      setPassword('');
    } else {
      addToast('Please complete all authentication fields.', 'error');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.trim() && name.trim()) {
      login(email, name);
      addToast(`Account created. Welcome, ${name}.`, 'success');
      setIsRegister(false);
      setName('');
      setEmail('');
      setPassword('');
    } else {
      addToast('Please fill out all registration fields.', 'error');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      addToast('A password reset token has been dispatched.', 'success');
      setIsForgot(false);
      setEmail('');
    } else {
      addToast('Please enter your email address.', 'error');
    }
  };

  // Add Address trigger
  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addrName && addrStreet && addrCity && addrState && addrZip) {
      addAddress({
        name: addrName,
        street: addrStreet,
        city: addrCity,
        state: addrState,
        zip: addrZip,
        country: 'United States',
        isDefault: addresses.length === 0,
      });
      addToast('New address saved to account.', 'success');
      // Reset
      setShowAddressForm(false);
      setAddrName('');
      setAddrStreet('');
      setAddrCity('');
      setAddrState('');
      setAddrZip('');
    } else {
      addToast('Please fill all address fields.', 'error');
    }
  };

  // Return Submission trigger
  const handleReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOrderReturn && returnReason) {
      setReturnSuccess(true);
      addToast('Return request submitted for review.', 'success');
      setSelectedOrderReturn('');
      setReturnReason('');
    } else {
      addToast('Please select an order and provide a reason.', 'error');
    }
  };

  // Resolve wishlist products
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  // LOGOUT STATE
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 font-sans space-y-8 flex-grow flex flex-col justify-center">
        {/* Forgot Password view */}
        {isForgot ? (
          <form onSubmit={handleForgotSubmit} className="border border-border-muted p-8 bg-bg-card space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-light text-text-primary uppercase tracking-wider">Reset Password</h2>
              <p className="text-xs text-text-secondary mt-1">We will send a secure link to reset your password.</p>
            </div>
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <Button type="submit" variant="primary" className="w-full">
              Send Reset Link
            </Button>
            <button
              type="button"
              onClick={() => setIsForgot(false)}
              className="w-full text-center text-xs uppercase tracking-widest font-mono text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
            >
              Back to Login
            </button>
          </form>
        ) : isRegister ? (
          /* Register view */
          <form onSubmit={handleRegisterSubmit} className="border border-border-muted p-8 bg-bg-card space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-light text-text-primary uppercase tracking-wider">Create Account</h2>
              <p className="text-xs text-text-secondary mt-1">Join NOVAIRE Studios. Save orders and get rewards.</p>
            </div>
            <Input
              label="Full Name"
              type="text"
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
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <Button type="submit" variant="primary" className="w-full">
              Create Account
            </Button>
            <button
              type="button"
              onClick={() => setIsRegister(false)}
              className="w-full text-center text-xs uppercase tracking-widest font-mono text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
            >
              Already have an account? Sign In
            </button>
          </form>
        ) : (
          /* Login view */
          <form onSubmit={handleLoginSubmit} className="border border-border-muted p-8 bg-bg-card space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-light text-text-primary uppercase tracking-wider">Sign In</h2>
              <p className="text-xs text-text-secondary mt-1">Access your saved addresses, rewards, and orders.</p>
            </div>
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
            />
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <div className="text-right">
              <button
                type="button"
                onClick={() => setIsForgot(true)}
                className="text-[10px] font-mono uppercase text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
            <Button type="submit" variant="primary" className="w-full">
              Sign In
            </Button>
            <button
              type="button"
              onClick={() => setIsRegister(true)}
              className="w-full text-center text-xs uppercase tracking-widest font-mono text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
            >
              New here? Create an Account
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 font-sans space-y-12 flex-grow">
      {/* Logged in Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-border-muted pb-8 gap-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Loyalty Tier: {user.tier} Member ({user.points} pts)
          </span>
          <h1 className="text-3xl font-light text-text-primary tracking-tight mt-1">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-text-secondary mt-0.5 font-mono">{user.email}</p>
        </div>
        <button
          onClick={() => {
            logout();
            addToast('Signed out of profile.', 'info');
          }}
          className="inline-flex items-center gap-1.5 border border-border-muted px-4 py-2 text-xs uppercase font-semibold text-text-secondary hover:text-text-primary hover:border-text-primary transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* Main Account Portal grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Navigation Sidebar */}
        <nav className="lg:col-span-3 flex flex-col gap-1 border-r border-border-muted/50 pr-6">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-left transition-colors cursor-pointer ${
              activeTab === 'orders' ? 'bg-neutral-100 text-text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
            Order History ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('addresses')}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-left transition-colors cursor-pointer ${
              activeTab === 'addresses' ? 'bg-neutral-100 text-text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <MapPin className="h-4 w-4 stroke-[1.5]" />
            Address Book ({addresses.length})
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-left transition-colors cursor-pointer ${
              activeTab === 'wishlist' ? 'bg-neutral-100 text-text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Heart className="h-4 w-4 stroke-[1.5]" />
            Saved Wishlist ({wishlistIds.length})
          </button>
          <button
            onClick={() => setActiveTab('returns')}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-left transition-colors cursor-pointer ${
              activeTab === 'returns' ? 'bg-neutral-100 text-text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <RefreshCw className="h-4 w-4 stroke-[1.5]" />
            Returns Center
          </button>
          <button
            onClick={() => setActiveTab('loyalty')}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs uppercase tracking-wider font-semibold text-left transition-colors cursor-pointer ${
              activeTab === 'loyalty' ? 'bg-neutral-100 text-text-primary' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Award className="h-4 w-4 stroke-[1.5]" />
            Studio Rewards
          </button>
        </nav>

        {/* Tab Content Panel */}
        <section className="lg:col-span-9">
          {/* TAB 1: ORDER HISTORY */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary border-b border-border-muted/50 pb-2 mb-4">
                Purchased Orders Log
              </h2>
              {orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-border-muted bg-bg-card p-6 space-y-4">
                      {/* Order metadata row */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-muted/50 pb-4 text-xs font-mono">
                        <div>
                          <span className="text-text-secondary block">Order Date</span>
                          <span className="text-text-primary font-semibold">{new Date(order.date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-text-secondary block">Reference ID</span>
                          <span className="text-text-primary font-semibold">{order.id}</span>
                        </div>
                        <div>
                          <span className="text-text-secondary block">Total Paid</span>
                          <span className="text-text-primary font-semibold">{formatCurrency(order.total)}</span>
                        </div>
                        <div>
                          <span className="text-text-secondary block">Courier Status</span>
                          <span className="bg-neutral-100 text-text-primary font-semibold px-2 py-0.5 uppercase text-[9px] tracking-wider">
                            {order.status.replace('-', ' ')}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/order-tracking?id=${order.id}`} className="text-text-primary hover:text-text-secondary hover:underline flex items-center font-bold">
                            Track Order <ChevronRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>

                      {/* Purchased Items list */}
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-4 items-center">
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
                            <div className="flex-grow min-w-0">
                              <h4 className="text-xs font-semibold text-text-primary truncate">{item.product.name}</h4>
                              <p className="text-[10px] text-text-secondary">
                                Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.quantity}
                              </p>
                            </div>
                            <span className="text-xs font-mono text-text-primary font-medium">
                              {formatCurrency(item.product.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 border border-dashed border-border-muted text-center text-text-secondary/50 font-sans text-sm italic">
                  No orders found in your checkout log history.
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ADDRESS BOOK */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-border-muted/50 pb-2 mb-4">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary">
                  Shipping Addresses
                </h2>
                {!showAddressForm && (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="text-xs uppercase tracking-wider font-semibold text-text-primary hover:text-text-secondary cursor-pointer"
                  >
                    + Add New Address
                  </button>
                )}
              </div>

              {/* Add Address Form overlay/panel */}
              {showAddressForm && (
                <form onSubmit={handleAddAddressSubmit} className="border border-border-muted p-6 bg-bg-card space-y-4 max-w-xl">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary">New Address Details</h3>
                    <button type="button" onClick={() => setShowAddressForm(false)} className="cursor-pointer">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <Input
                    label="Recipient Full Name"
                    required
                    value={addrName}
                    onChange={(e) => setAddrName(e.target.value)}
                    placeholder="Jane Doe"
                  />
                  <Input
                    label="Street Address"
                    required
                    value={addrStreet}
                    onChange={(e) => setAddrStreet(e.target.value)}
                    placeholder="742 Evergreen Terrace"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1.5">
                      <Input
                        label="City"
                        required
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        placeholder="Springfield"
                      />
                    </div>
                    <div>
                      <Input
                        label="State"
                        required
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        placeholder="OR"
                      />
                    </div>
                    <div>
                      <Input
                        label="ZIP Code"
                        required
                        value={addrZip}
                        onChange={(e) => setAddrZip(e.target.value)}
                        placeholder="97477"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button type="button" variant="secondary" onClick={() => setShowAddressForm(false)} size="sm">
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm" className="flex-grow">
                      Save Address
                    </Button>
                  </div>
                </form>
              )}

              {/* Address cards list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {addresses.map((addr) => (
                  <div key={addr.id} className="border border-border-muted p-6 bg-bg-card flex flex-col justify-between min-h-[160px]">
                    <div className="text-sm text-text-secondary leading-relaxed">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-text-primary">{addr.name}</span>
                        {addr.isDefault && (
                          <span className="bg-accent text-bg-primary text-[8px] font-mono uppercase tracking-widest px-1.5 py-0.5">
                            Default
                          </span>
                        )}
                      </div>
                      <p>{addr.street}</p>
                      <p>{addr.city}, {addr.state} {addr.zip}</p>
                      <p>{addr.country}</p>
                    </div>

                    <div className="flex gap-4 border-t border-border-muted/50 pt-4 mt-4 text-[10px] font-mono uppercase tracking-widest text-text-secondary">
                      {!addr.isDefault && (
                        <button
                          onClick={() => {
                            setDefaultAddress(addr.id);
                            addToast('Default address updated.', 'success');
                          }}
                          className="hover:text-text-primary hover:underline cursor-pointer"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        onClick={() => {
                          deleteAddress(addr.id);
                          addToast('Address deleted from account.', 'info');
                        }}
                        className="text-red-500 hover:text-red-700 hover:underline cursor-pointer ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary border-b border-border-muted/50 pb-2 mb-4">
                Saved Wishlist Items
              </h2>

              {wishlistProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  {wishlistProducts.map((product) => (
                    <div key={product.id} className="relative group">
                      {/* Delete icon */}
                      <button
                        onClick={() => {
                          toggleWishlist(product.id);
                          addToast(`${product.name} removed from wishlist.`, 'info');
                        }}
                        className="absolute top-2 right-2 z-20 p-1.5 bg-bg-card border border-border-muted rounded-full text-text-secondary hover:text-red-600 transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      
                      {/* Product catalog card display */}
                      <div className="aspect-[3/4] relative bg-bg-primary border border-border-muted overflow-hidden mb-2">
                        <Link href={`/product/${product.slug}`}>
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="200px"
                            className="object-cover group-hover:scale-103 transition-transform duration-500"
                            unoptimized
                          />
                        </Link>
                      </div>
                      <h4 className="text-xs font-semibold text-text-primary truncate">
                        <Link href={`/product/${product.slug}`} className="hover:underline">{product.name}</Link>
                      </h4>
                      <span className="text-xs font-mono font-medium text-text-secondary">{formatCurrency(product.price)}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 border border-dashed border-border-muted text-center text-text-secondary/50 font-sans text-sm italic">
                  Your saved wishlist is empty.
                </div>
              )}
            </div>
          )}

          {/* TAB 4: RETURNS CENTER */}
          {activeTab === 'returns' && (
            <div className="space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary border-b border-border-muted/50 pb-2 mb-4">
                Returns & Exchange Portal
              </h2>

              {returnSuccess ? (
                <div className="border border-emerald-200 bg-emerald-50 p-6 text-center text-emerald-800 space-y-4 max-w-xl mx-auto">
                  <Check className="h-10 w-10 text-emerald-500 mx-auto stroke-[2.5]" />
                  <h3 className="text-sm font-bold uppercase tracking-widest">Return Request Logged</h3>
                  <p className="text-xs leading-relaxed">
                    We received your returns manifest request. A pre-paid shipping labels sticker was sent to your email. Please drop off the package at any parcel point within 14 days.
                  </p>
                  <Button onClick={() => setReturnSuccess(false)} variant="secondary" size="sm" className="text-xs">
                    File another Return
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleReturnSubmit} className="border border-border-muted p-6 bg-bg-card space-y-6 max-w-xl">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-text-secondary mb-1">Return request form</h3>
                    <p className="text-xxs text-text-secondary">Eligible orders are shown below. Purchases from within 30 days can be returned.</p>
                  </div>

                  {/* Order select */}
                  <div className="flex flex-col font-sans">
                    <label className="text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-medium">Select Order</label>
                    <select
                      required
                      value={selectedOrderReturn}
                      onChange={(e) => setSelectedOrderReturn(e.target.value)}
                      className="w-full bg-bg-primary border border-border-muted px-4 py-3 text-sm text-text-primary rounded-none focus:outline-none focus:border-text-primary"
                    >
                      <option value="">-- Choose Order --</option>
                      {orders.map((order) => (
                        <option key={order.id} value={order.id}>
                          Order {order.id} (${order.total.toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Reason Text */}
                  <div className="flex flex-col font-sans">
                    <label className="text-xs uppercase tracking-wider text-text-secondary mb-1.5 font-medium">Reason for Return</label>
                    <textarea
                      required
                      rows={3}
                      value={returnReason}
                      onChange={(e) => setReturnReason(e.target.value)}
                      placeholder="e.g. Size was too oversized, looking for an exchange, fabric defect..."
                      className="w-full bg-bg-primary border border-border-muted px-4 py-3 text-sm text-text-primary rounded-none focus:outline-none focus:border-text-primary placeholder:text-text-secondary/40"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full py-4 text-xs font-mono">
                    Submit Return Manifest
                  </Button>
                </form>
              )}
            </div>
          )}

          {/* TAB 5: REWARDS & LOYALTY */}
          {activeTab === 'loyalty' && (
            <div className="space-y-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-text-primary border-b border-border-muted/50 pb-2 mb-4">
                Studio Rewards Program
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                {/* Score card */}
                <div className="border border-border-muted p-8 bg-bg-card flex flex-col justify-between min-h-[200px]">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-text-secondary">Loyalty status</span>
                    <h3 className="text-3xl font-light text-text-primary mt-1 mb-2">{user.tier} Member</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      You are earning points on every purchase. Point targets unlock seasonal lookbooks and private release keys.
                    </p>
                  </div>
                  <div className="flex justify-between border-t border-border-muted/50 pt-4 text-xs font-mono mt-4">
                    <span>Points balance</span>
                    <span className="font-bold text-text-primary">{user.points} pts</span>
                  </div>
                </div>

                {/* Available reward */}
                <div className="border border-border-muted p-8 bg-bg-card flex flex-col justify-between min-h-[200px]">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-text-secondary">Active Voucher</span>
                    <h3 className="text-3xl font-light text-text-primary mt-1 mb-2">$10 Reward</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Unlocked code voucher. Apply at checkout for $10 off.
                    </p>
                  </div>
                  <div className="flex justify-between border-t border-border-muted/50 pt-4 text-xs font-mono mt-4">
                    <span>Promo code</span>
                    <span className="font-bold text-text-primary">VOUCH-10PTS</span>
                  </div>
                </div>
              </div>

              <div className="border border-border-muted p-6 bg-[#FAF9F6] text-xs text-text-secondary leading-relaxed space-y-2">
                <h4 className="font-bold uppercase tracking-widest text-text-primary">Program Benefits Guidelines:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Bronze Tier (0-500 pts):</strong> 1 point per $1 spent, free standard shipping.</li>
                  <li><strong>Silver Tier (501-1000 pts):</strong> 1.25 points per $1 spent, early access to new collections.</li>
                  <li><strong>Gold Tier (1001+ pts):</strong> 1.5 points per $1 spent, early access, custom styling consultations.</li>
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
