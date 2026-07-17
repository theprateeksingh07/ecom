import React, { useRef, useEffect } from 'react';
import { Search, Bell, Command, UserCheck, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface AdminHeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenCommandPalette: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onOpenCommandPalette,
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Focus search on '/' press if not in an input/textarea
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // Open command palette on Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenCommandPalette();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [onOpenCommandPalette]);

  return (
    <header className="h-16 bg-bg-card border-b border-border-muted px-6 flex items-center justify-between sticky top-0 z-30 select-none">
      {/* Real-time Search Input */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-secondary stroke-[1.5]" />
        <input
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search Order ID, Customer Name, or Email..."
          className="w-full bg-bg-primary border border-border-muted pl-9 pr-8 py-2 text-xs font-mono text-text-primary placeholder:text-text-secondary/60 focus:outline-none focus:border-text-primary rounded-sm transition-colors"
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-text-secondary border border-border-muted px-1.5 py-0.5 bg-bg-card rounded">
          /
        </kbd>
      </div>

      {/* Right Actions: Command Palette, Storefront Link, Notifications & Admin Profile */}
      <div className="flex items-center gap-3">
        {/* Cmd+K trigger button */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-border-muted bg-bg-primary text-xs font-mono text-text-secondary hover:text-text-primary transition-colors rounded-sm cursor-pointer"
        >
          <Command className="h-3 w-3" />
          <span>Actions</span>
          <kbd className="text-[9px] border border-border-muted px-1 rounded">⌘K</kbd>
        </button>

        {/* Storefront Link */}
        <Link
          href="/"
          target="_blank"
          className="hidden sm:flex items-center gap-1 text-xs font-mono text-text-secondary hover:text-text-primary transition-colors px-2.5 py-1.5 cursor-pointer"
        >
          <span>Live Store</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>

        {/* Notifications Icon */}
        <button
          type="button"
          className="p-2 text-text-secondary hover:text-text-primary border border-border-muted bg-bg-primary transition-colors relative rounded-sm cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="h-3.5 w-3.5 stroke-[1.5]" />
          <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-accent rounded-full" />
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-border-muted">
          <div className="h-7 w-7 rounded-full bg-bg-primary border border-border-muted flex items-center justify-center text-text-primary text-xs font-mono font-medium">
            <UserCheck className="h-3.5 w-3.5" />
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-mono text-text-primary font-medium">Admin Ops</div>
            <div className="text-[9px] font-mono text-text-secondary uppercase">Master Manager</div>
          </div>
        </div>
      </div>
    </header>
  );
};
