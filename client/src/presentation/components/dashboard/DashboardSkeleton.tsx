import React from 'react';
import { useTheme } from '../../../context/ThemeContext';

export const StatsSkeleton: React.FC = () => {
  const { tokens, isDark } = useTheme();
  const pulseBg = isDark ? 'bg-slate-700/70' : 'bg-teal-900/10';

  return (
    <div
      aria-busy="true"
      aria-label="Loading dashboard statistics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          style={{
            backgroundColor: tokens.cardBg,
            borderColor: tokens.border,
          }}
          className="rounded-2xl border p-5 animate-pulse"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-2.5 flex-1">
              <div className={`h-3.5 w-24 rounded-md ${pulseBg}`} />
              <div className={`h-8 w-20 rounded-md ${pulseBg}`} />
            </div>
            <div className={`w-10 h-10 rounded-xl ${pulseBg}`} />
          </div>
          <div className={`h-3 w-32 rounded-md mt-7 ${pulseBg}`} />
        </div>
      ))}
    </div>
  );
};

export const RecentLinksSkeleton: React.FC = () => {
  const { tokens, isDark } = useTheme();
  const pulseBg = isDark ? 'bg-slate-700/70' : 'bg-teal-900/10';

  return (
    <div
      aria-busy="true"
      aria-label="Loading recent links"
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="rounded-2xl border overflow-hidden animate-pulse"
    >
      <div
        style={{ borderColor: tokens.border }}
        className="p-5 border-b flex items-center justify-between gap-4"
      >
        <div className={`h-5 w-36 rounded-md ${pulseBg}`} />
        <div className={`h-9 w-40 rounded-xl ${pulseBg}`} />
      </div>

      <div className="divide-y" style={{ borderColor: tokens.border }}>
        {[1, 2, 3, 4, 5].map((row) => (
          <div
            key={row}
            style={{ borderColor: tokens.border }}
            className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-2 flex-1">
              <div className={`h-4 w-44 rounded-md ${pulseBg}`} />
              <div className={`h-3 w-64 max-w-full rounded-md ${pulseBg}`} />
            </div>
            <div className="flex items-center gap-3">
              <div className={`h-6 w-16 rounded-full ${pulseBg}`} />
              <div className={`h-8 w-20 rounded-xl ${pulseBg}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};