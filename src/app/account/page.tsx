'use client';

import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import { useToastStore } from '@/store/toastStore';
import { PRODUCTS } from '@/data/products';
import { formatCurrency } from '@/utils/formatCurrency';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import {
  User,
  ShoppingBag,
  MapPin,
  Heart,
  CreditCard,
  Sliders,
  ShieldCheck,
  LogOut,
  X,
  ChevronRight,
  Lock,
  Bell,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type AccountTab = 'profile' | 'orders' | 'wishlist' | 'addresses' | 'payments' | 'preferences' | 'security';

export default function AccountPage() {
  const { user, login, logout, addresses, addAddress, deleteAddress, setDefaultAddress, orders } = useAuthStore();
  const wishlistIds = useWishlistStore((state) => state.wishlist);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const addToCart = useCartStore((state) => state.addToCart);
  const addToast = useToastStore((state) => state.addToast);

  const [activeTab, setActiveTab] = useState<AccountTab>('profile');

  // Authentication state
  const [isRegister, setIsRegister] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');

  // Profile Form state
  const [profileName, setProfileName] = useState(user?.name || 'Alexander Vance');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'alexander.vance@atelier.com');
  const [profilePhone, setProfilePhone] = useState('+91 98765 43210');

  // Address Form state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrName, setAddrName] = useState('');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrZip, setAddrZip] = useState('');

  // Preferences Form state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [restockAlerts, setRestockAlerts] = useState(false);
  const [currencyPref, setCurrencyPref] = useState('INR');

  // Security Form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // Login handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authEmail.trim() && authPassword.trim()) {
      login(authEmail, 'Alexander Vance');
      addToast('Welcome back to your NOVAIRE Atelier account.', 'success');
    }
  };

  // Profile save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Account profile information updated successfully.', 'success');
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
        country: 'India',
        isDefault: addresses.length === 0,
      });
      addToast('New address saved to your account.', 'success');
      setShowAddressForm(false);
      setAddrName('');
      setAddrStreet('');
      setAddrCity('');
      setAddrState('');
      setAddrZip('');
    }
  };

  // Security Password Save
  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length >= 8) {
      addToast('Password security update completed.', 'success');
      setCurrentPassword('');
      setNewPassword('');
    } else {
      addToast('New password must be at least 8 characters.', 'error');
    }
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  // LOGOUT STATE
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 font-sans space-y-8 flex-grow flex flex-col justify-center">
        <form onSubmit={handleLoginSubmit} className="border border-border-muted p-8 bg-bg-card space-y-6">
          <div className="text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              NOVAIRE Client Portal
            </span>
            <h1 className="text-2xl font-light text-text-primary uppercase tracking-widest mt-1">
              Sign In
            </h1>
            <p className="text-xs text-text-secondary mt-1">
              Access your order history, saved addresses, and private access privileges.
            </p>
          </div>

          <Input
            label="Email Address"
            type="email"
            required
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
            placeholder="name@domain.com"
          />

          <Input
            label="Password"
            type="password"
            required
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            placeholder="••••••••"
          />

          <Button type="submit" variant="primary" className="w-full h-12">
            Sign In to Atelier Account
          </Button>
        </form>
      </div>
    );
  }

  const navItems: { id: AccountTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'profile', label: 'Profile Particulars', icon: User },
    { id: 'orders', label: 'Orders Log', icon: ShoppingBag },
    { id: 'wishlist', label: 'Saved Wishlist', icon: Heart },
    { id: 'addresses', label: 'Address Book', icon: MapPin },
    { id: 'payments', label: 'Payment Methods (Coming Soon)', icon: CreditCard },
    { id: 'preferences', label: 'Preferences & Currency', icon: Sliders },
    { id: 'security', label: 'Security & Password', icon: ShieldCheck },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-10 flex-grow text-text-primary">
      {/* Account Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-muted pb-6 gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Privilege Tier: Private Client Access
          </span>
          <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-widest text-text-primary mt-0.5">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-text-secondary font-mono">{user.email}</p>
        </div>

        <button
          onClick={() => {
            logout();
            addToast('Signed out of profile.', 'info');
          }}
          className="inline-flex items-center gap-2 border border-border-muted px-4 py-2 text-xs uppercase tracking-wider font-medium text-text-secondary hover:text-text-primary hover:border-text-primary transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5 stroke-[1.5]" /> Sign Out
        </button>
      </div>

      {/* Main 7-Tab Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sidebar Nav (4 Cols) */}
        <nav className="lg:col-span-4 border border-border-muted bg-bg-card p-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider font-medium transition-colors text-left cursor-pointer ${
                  isActive
                    ? 'bg-text-primary text-bg-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-neutral-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 stroke-[1.5]" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 stroke-[1.5] opacity-50" />
              </button>
            );
          })}
        </nav>

        {/* Tab Content Display Area (8 Cols) */}
        <section className="lg:col-span-8 bg-bg-card border border-border-muted p-6 sm:p-8 space-y-6">
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Personal Profile Particulars
              </h2>

              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
                <Input
                  label="Full Name"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                />
                <Input
                  label="Primary Email Address"
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  helperText="Primary email used for order manifests and invoices."
                />
                <Input
                  label="Mobile Contact Number"
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  helperText="Required for SMS delivery notifications."
                />

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="md">
                    Save Profile Changes
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: ORDERS LOG */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Purchased Orders Manifest ({orders.length})
              </h2>

              {orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map((o) => (
                    <div key={o.id} className="border border-border-muted/70 p-5 space-y-4 bg-bg-primary">
                      <div className="flex flex-wrap items-center justify-between text-xs font-mono border-b border-border-muted pb-3 gap-2">
                        <div>
                          <span className="text-text-secondary block text-[10px]">Order ID</span>
                          <span className="font-bold text-text-primary">{o.id}</span>
                        </div>
                        <div>
                          <span className="text-text-secondary block text-[10px]">Date</span>
                          <span className="text-text-primary">{new Date(o.date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-text-secondary block text-[10px]">Total</span>
                          <span className="font-bold text-text-primary">{formatCurrency(o.total)}</span>
                        </div>
                        <div>
                          <span className="text-text-secondary block text-[10px]">Status</span>
                          <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 uppercase text-[9px]">
                            {o.status}
                          </span>
                        </div>
                        <Link
                          href={`/order-tracking?id=${o.id}`}
                          className="text-text-primary hover:underline font-bold text-xs uppercase tracking-wider"
                        >
                          Track Status →
                        </Link>
                      </div>

                      {/* Items */}
                      <div className="space-y-2">
                        {o.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs">
                            <span className="font-medium text-text-primary">{item.product.name} (Size: {item.selectedSize})</span>
                            <span className="font-mono text-text-secondary">{formatCurrency(item.product.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 border border-dashed border-border-muted text-center text-text-secondary text-xs italic">
                  No orders have been recorded in this account session yet.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Saved Wishlist ({wishlistProducts.length})
              </h2>

              {wishlistProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {wishlistProducts.map((p) => (
                    <div key={p.id} className="border border-border-muted p-4 flex gap-4 bg-bg-primary">
                      <div className="w-16 h-20 relative border border-border-muted flex-shrink-0">
                        <Image src={p.images[0]} alt={p.name} fill sizes="64px" className="object-cover" unoptimized />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <h3 className="text-xs font-semibold text-text-primary truncate">{p.name}</h3>
                          <span className="text-xs font-mono text-text-secondary">{formatCurrency(p.price)}</span>
                        </div>
                        <div className="flex gap-3 pt-2">
                          <button
                            onClick={() => {
                              addToCart({
                                product: p,
                                quantity: 1,
                                selectedColor: p.colors[0]?.name || 'Standard',
                                selectedSize: p.sizes[0] || 'M',
                              });
                              addToast(`${p.name} added to shopping bag.`, 'success');
                            }}
                            className="text-[11px] uppercase tracking-wider font-semibold text-text-primary hover:underline cursor-pointer"
                          >
                            Add to Bag
                          </button>
                          <button
                            onClick={() => {
                              toggleWishlist(p.id);
                              addToast(`${p.name} removed from wishlist.`, 'info');
                            }}
                            className="text-[11px] uppercase tracking-wider text-red-600 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 border border-dashed border-border-muted text-center text-text-secondary text-xs italic">
                  Your saved wishlist is currently empty.
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ADDRESS BOOK */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-border-muted pb-3">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary">
                  Address Book ({addresses.length})
                </h2>
                {!showAddressForm && (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="text-xs uppercase tracking-wider font-semibold text-text-primary hover:underline cursor-pointer"
                  >
                    + Add New Address
                  </button>
                )}
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddAddressSubmit} className="p-4 border border-border-muted bg-neutral-50 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs uppercase font-semibold text-text-primary">Add Address</span>
                    <button type="button" onClick={() => setShowAddressForm(false)} className="cursor-pointer">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <Input label="Recipient Name" value={addrName} onChange={(e) => setAddrName(e.target.value)} required />
                  <Input label="Street Address" value={addrStreet} onChange={(e) => setAddrStreet(e.target.value)} required />
                  <div className="grid grid-cols-3 gap-3">
                    <Input label="City" value={addrCity} onChange={(e) => setAddrCity(e.target.value)} required />
                    <Input label="State" value={addrState} onChange={(e) => setAddrState(e.target.value)} required />
                    <Input label="PIN Code" value={addrZip} onChange={(e) => setAddrZip(e.target.value)} required />
                  </div>
                  <Button type="submit" variant="primary" size="sm" className="w-full">
                    Save Address
                  </Button>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((a) => (
                  <div key={a.id} className="border border-border-muted p-4 space-y-2 text-xs bg-bg-primary">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-text-primary">{a.name}</span>
                      {a.isDefault && (
                        <span className="px-2 py-0.5 bg-accent text-bg-primary text-[9px] font-mono uppercase">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-text-secondary">{a.street}</p>
                    <p className="text-text-secondary">{a.city}, {a.state} {a.zip}</p>
                    <div className="pt-2 border-t border-border-muted flex justify-between text-[11px]">
                      {!a.isDefault && (
                        <button onClick={() => setDefaultAddress(a.id)} className="hover:underline cursor-pointer">
                          Set Default
                        </button>
                      )}
                      <button onClick={() => deleteAddress(a.id)} className="text-red-600 hover:underline cursor-pointer ml-auto">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PAYMENT METHODS (Coming Soon) */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Saved Payment Methods
              </h2>

              <div className="p-8 border border-dashed border-border-muted text-center space-y-3 bg-neutral-50">
                <CreditCard className="h-8 w-8 text-text-secondary/40 mx-auto stroke-[1.25]" />
                <span className="text-xs uppercase tracking-widest font-semibold text-text-primary block">
                  Payment Vault — Coming Soon
                </span>
                <p className="text-xs text-text-secondary max-w-sm mx-auto leading-relaxed">
                  Saved card tokenization and 1-click UPI authorization vault will be active upon live payment gateway deployment.
                </p>
              </div>
            </div>
          )}

          {/* TAB 6: PREFERENCES */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Communication & Regional Preferences
              </h2>

              <div className="space-y-4 max-w-xl">
                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-wider font-medium text-text-primary">
                    Notifications & Alerts
                  </h3>
                  <Checkbox
                    label="Receive SMS delivery notifications & courier updates"
                    checked={smsNotifications}
                    onChange={(e) => setSmsNotifications(e.target.checked)}
                  />
                  <Checkbox
                    label="Receive invitation emails for seasonal releases"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                  />
                  <Checkbox
                    label="Notify me when out-of-stock items in my wishlist are restocked"
                    checked={restockAlerts}
                    onChange={(e) => setRestockAlerts(e.target.checked)}
                  />
                </div>

                <div className="pt-4 border-t border-border-muted">
                  <Select
                    label="Currency Preference"
                    value={currencyPref}
                    onChange={(e) => setCurrencyPref(e.target.value)}
                    options={[
                      { value: 'INR', label: 'INR (₹) - Indian Rupee' },
                      { value: 'USD', label: 'USD ($) - US Dollar' },
                      { value: 'EUR', label: 'EUR (€) - Euro' },
                    ]}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-text-primary border-b border-border-muted pb-3">
                Security & Authentication
              </h2>

              <form onSubmit={handlePasswordUpdate} className="space-y-4 max-w-xl">
                <Input
                  label="Current Password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                />

                <Input
                  label="New Password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  helperText="Use uppercase, numbers, and symbols for a stronger password."
                />

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="md">
                    Update Password Security
                  </Button>
                </div>
              </form>

              <div className="pt-6 border-t border-border-muted space-y-4 max-w-xl">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-text-primary">
                  Two-Factor Authentication (2FA)
                </h3>
                <Checkbox
                  label="Enable Two-Factor Authentication via SMS / Authenticator App (Placeholder)"
                  checked={twoFactorEnabled}
                  onChange={(e) => {
                    setTwoFactorEnabled(e.target.checked);
                    addToast(`2FA security status updated.`, 'info');
                  }}
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
