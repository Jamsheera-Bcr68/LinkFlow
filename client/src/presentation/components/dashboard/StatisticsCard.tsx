import React from 'react';
import { useTheme } from '../../../context/ThemeContext';
import type { LucideIcon } from 'lucide-react';
export interface StatisticsCardProps {
  label: string;
  value: string | number;
  helperText: string;
  icon:LucideIcon
}

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  label,
  value,
  helperText,
  icon:Icon,
}) => {
  const { tokens, isDark } = useTheme();

  return (
    <article
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="rounded-2xl border p-5 shadow-xs flex flex-col justify-between transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <p
            style={{ color: tokens.textSecondary }}
            className="text-xs sm:text-sm font-medium truncate"
          >
            {label}
          </p>
          <p
            style={{ color: tokens.textMain }}
            className="text-2xl sm:text-3xl font-bold tracking-tight"
          >
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>

        <div
          aria-hidden="true"
          style={{
            backgroundColor: tokens.accentSoftBg,
            color: isDark ? '#2DD4BF' : '#115E59',
          }}
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        >
           <Icon className="w-5 h-5" />
        </div>
      </div>

      <p
        style={{ color: tokens.textSecondary }}
        className="text-xs mt-4 pt-3 border-t"
      >
        <span style={{ borderColor: tokens.border }}>{helperText}</span>
      </p>
    </article>
  );
};