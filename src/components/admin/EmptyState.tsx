import React from 'react';
import { PackageX, SearchX, Inbox, BellOff, Activity } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export type EmptyStateType = 'no-orders' | 'no-search' | 'no-pending' | 'no-activity' | 'no-notifications';

interface EmptyStateProps {
  type: EmptyStateType;
  onReset?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ type, onReset }) => {
  const getContent = () => {
    switch (type) {
      case 'no-search':
        return {
          icon: SearchX,
          title: 'No Matching Orders Found',
          description: 'Try refining your search keywords or clearing active status filters.',
          actionText: 'Clear Filters',
        };
      case 'no-pending':
        return {
          icon: Inbox,
          title: 'No Pending Orders',
          description: 'All current customer orders have been processed and fulfilled.',
          actionText: 'View All Orders',
        };
      case 'no-activity':
        return {
          icon: Activity,
          title: 'No Recent Activity',
          description: 'Real-time operational events will populate here as store actions occur.',
          actionText: undefined,
        };
      case 'no-notifications':
        return {
          icon: BellOff,
          title: 'All Caught Up',
          description: 'You have no unread operational notifications at this time.',
          actionText: undefined,
        };
      case 'no-orders':
      default:
        return {
          icon: PackageX,
          title: 'No Orders Placed Yet',
          description: 'Customer orders will automatically appear in this operations queue upon checkout.',
          actionText: 'Refresh Dashboard',
        };
    }
  };

  const { icon: Icon, title, description, actionText } = getContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center border border-dashed border-border-muted/60 bg-bg-card/40 rounded-sm">
      <div className="h-12 w-12 rounded-full border border-border-muted bg-bg-primary flex items-center justify-center mb-4 text-text-secondary">
        <Icon className="h-5 w-5 stroke-[1.25]" />
      </div>
      <h3 className="text-sm font-medium text-text-primary uppercase tracking-wider font-mono mb-1">
        {title}
      </h3>
      <p className="text-xs text-text-secondary max-w-sm font-sans mb-6 leading-relaxed">
        {description}
      </p>
      {actionText && onReset && (
        <Button onClick={onReset} variant="secondary" size="sm" className="font-mono text-xs">
          {actionText}
        </Button>
      )}
    </div>
  );
};
