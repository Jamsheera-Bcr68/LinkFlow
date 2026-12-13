import React from 'react';
import { Link2, SearchX, BarChart3 } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';
import { Button } from '../Common';

export type EmptyStateVariant = 'no-links' | 'no-search-results' | 'no-analytics';

interface EmptyStateProps {
  variant: EmptyStateVariant;
  searchQuery?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  variant,
  searchQuery,
  onAction,
}) => {
  const { tokens, isDark } = useTheme();

  const config = {
    'no-links': {
      icon: <Link2 className="w-6 h-6" />,
      heading: 'No links created yet',
      description: 'Start by shortening your first long URL.',
      actionLabel: 'Create your first link',
    },
    'no-search-results': {
      icon: <SearchX className="w-6 h-6" />,
      heading: 'No matching links found',
      description: searchQuery
        ? `No shortened links matched "${searchQuery}". Try a different keyword or clear your filter.`
        : 'No links matched your current search criteria.',
      actionLabel: 'Clear search filter',
    },
    'no-analytics': {
      icon: <BarChart3 className="w-6 h-6" />,
      heading: 'No analytics data available',
      description:
        'Click telemetry, referrer breakdowns, and geographic insights will appear once your NestJS analytics service is connected.',
      actionLabel: undefined,
    },
  }[variant];

  return (
    <div
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="rounded-2xl border border-dashed px-6 py-12 text-center flex flex-col items-center justify-center"
    >
      <div
        aria-hidden="true"
        style={{
          backgroundColor: tokens.accentSoftBg,
          color: isDark ? '#2DD4BF' : '#115E59',
        }}
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
      >
        {config.icon}
      </div>

      <h4
        style={{ color: tokens.textMain }}
        className="text-base sm:text-lg font-bold"
      >
        {config.heading}
      </h4>

      <p
        style={{ color: tokens.textSecondary }}
        className="text-sm max-w-md mt-1.5 leading-relaxed"
      >
        {config.description}
      </p>

      {config.actionLabel && onAction && (
        <div className="mt-5">
          <Button type="button" variant="primary" onClick={onAction}>
            {config.actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};