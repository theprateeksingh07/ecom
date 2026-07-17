import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KpiCardProps {
  label: string;
  value: string;
  comparisonText: string;
  trend: 'up' | 'down' | 'neutral';
  miniTrendSparkline?: number[];
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  comparisonText,
  trend,
  miniTrendSparkline = [40, 55, 48, 62, 58, 75, 80],
}) => {
  const renderTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-text-secondary" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-text-secondary" />;
      case 'neutral':
      default:
        return <Minus className="h-3 w-3 text-text-secondary" />;
    }
  };

  return (
    <div className="bg-bg-card border border-border-muted p-4 rounded-sm hover:border-border-primary/50 transition-colors flex flex-col justify-between h-32 select-none">
      {/* Top row label & trend icon */}
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary font-medium">
          {label}
        </span>
        <div className="flex items-center gap-1 text-[10px] font-mono text-text-secondary">
          {renderTrendIcon()}
        </div>
      </div>

      {/* Primary Value */}
      <div className="text-xl font-light font-mono text-text-primary tracking-tight my-1">
        {value}
      </div>

      {/* Bottom comparison text & miniature sparkline */}
      <div className="flex justify-between items-end pt-1">
        <span className="text-[10px] font-mono text-text-secondary/80 truncate pr-2">
          {comparisonText}
        </span>
        
        {/* Miniature sparkline SVG graph */}
        <div className="w-14 h-4 flex-shrink-0 flex items-end">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 70 20">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              className="text-text-secondary/50"
              points={miniTrendSparkline
                .map((val, i) => `${i * 10},${20 - (val / 100) * 18}`)
                .join(' ')}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
