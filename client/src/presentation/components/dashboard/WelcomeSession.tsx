import React from 'react';
import { Sparkles } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';

interface WelcomeSectionProps {
  userName: string;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ userName }) => {
  const { tokens, isDark } = useTheme();

  return (
    <section
      aria-label="Welcome banner"
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
    >
      <div>
        <h2
          style={{ color: tokens.textMain }}
          className="text-2xl sm:text-3xl font-bold tracking-tight"
        >
          Welcome back, {userName}!
        </h2>
        <p
          style={{ color: tokens.textSecondary }}
          className="text-sm sm:text-base mt-1"
        >
          Manage and organize your shortened links in one place.
        </p>
      </div>

      <div
        style={{
          backgroundColor: tokens.accentSoftBg,
          borderColor: isDark
            ? 'rgba(45, 212, 191, 0.3)'
            : 'rgba(17, 94, 89, 0.18)',
          color: isDark ? '#5EEAD4' : '#115E59',
        }}
        className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold shrink-0"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Workspace Active</span>
      </div>
    </section>
  );
};