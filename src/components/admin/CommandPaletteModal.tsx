import React, { useEffect, useState } from 'react';
import { Search, Command, ShoppingBag, Users, Package, BarChart2, Settings, ArrowRight } from 'lucide-react';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction?: (action: string) => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectAction,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = [
    { id: 'orders', label: 'Go to Recent Orders Queue', icon: ShoppingBag, category: 'Navigation' },
    { id: 'customers', label: 'View Customer Accounts', icon: Users, category: 'Navigation' },
    { id: 'products', label: 'Catalog & Inventory Management', icon: Package, category: 'Navigation' },
    { id: 'analytics', label: 'Revenue & Sales Analytics', icon: BarChart2, category: 'Navigation' },
    { id: 'settings', label: 'Store & Fulfillment Settings', icon: Settings, category: 'System' },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="w-full max-w-xl bg-bg-card border border-border-muted rounded-sm shadow-2xl overflow-hidden text-text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center px-4 border-b border-border-muted">
          <Search className="h-4 w-4 text-text-secondary mr-3 stroke-[1.5]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent py-4 text-sm font-mono placeholder:text-text-secondary/50 text-text-primary focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono text-text-secondary bg-bg-primary border border-border-muted rounded">
            ESC
          </kbd>
        </div>

        {/* Commands List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs text-text-secondary font-mono">
              No matching administrative actions found.
            </div>
          ) : (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => {
                    if (onSelectAction) onSelectAction(cmd.id);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-sm text-left text-xs font-mono text-text-primary hover:bg-bg-primary transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-text-secondary group-hover:text-text-primary transition-colors" />
                    <span>{cmd.label}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Execute</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-border-muted/50 bg-bg-primary flex justify-between items-center text-[10px] font-mono text-text-secondary">
          <div className="flex items-center gap-2">
            <Command className="h-3 w-3" />
            <span>NOVAIRE Operations Command Palette</span>
          </div>
          <span>Use &uarr; &darr; to navigate</span>
        </div>
      </div>
    </div>
  );
};
