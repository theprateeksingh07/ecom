import React from 'react';
import { ActivityLogItem } from '@/services/orders/types';
import { ShoppingBag, Truck, CreditCard, User, CheckCircle2, Activity } from 'lucide-react';

interface ActivityFeedProps {
  activities: ActivityLogItem[];
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag':
        return <ShoppingBag className="h-3.5 w-3.5 text-text-primary" />;
      case 'Truck':
        return <Truck className="h-3.5 w-3.5 text-text-primary" />;
      case 'CreditCard':
        return <CreditCard className="h-3.5 w-3.5 text-text-primary" />;
      case 'User':
        return <User className="h-3.5 w-3.5 text-text-primary" />;
      case 'CheckCircle2':
      default:
        return <CheckCircle2 className="h-3.5 w-3.5 text-text-primary" />;
    }
  };

  return (
    <div className="bg-bg-card border border-border-muted rounded-sm p-4 flex flex-col justify-between select-none">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-muted pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-text-secondary stroke-[1.5]" />
            <h2 className="text-xs font-mono uppercase tracking-widest font-medium text-text-primary">
              Live Operations Feed
            </h2>
          </div>
          <span className="text-[9px] font-mono border border-border-muted px-1.5 py-0.5 rounded-xs text-text-secondary">
            Real-time
          </span>
        </div>

        {/* Activity List */}
        <div className="space-y-4">
          {activities.map((item) => (
            <div
              key={item.id}
              className="group p-2.5 rounded-xs border border-transparent hover:border-border-muted hover:bg-bg-primary/50 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full bg-bg-primary border border-border-muted flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:border-text-primary transition-colors">
                  {getIcon(item.iconName)}
                </div>
                <div className="min-w-0 flex-grow">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs font-mono font-medium text-text-primary truncate">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[11px] font-sans text-text-secondary mt-0.5 line-clamp-2">
                    {item.description}
                  </p>
                  <span className="text-[9px] font-mono text-text-secondary/60 mt-1 block">
                    {item.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer Note */}
      <div className="pt-4 border-t border-border-muted/40 text-center">
        <span className="text-[10px] font-mono text-text-secondary/60">
          Showing last 5 system events
        </span>
      </div>
    </div>
  );
};
