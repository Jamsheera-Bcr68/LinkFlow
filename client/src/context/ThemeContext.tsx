import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export interface ThemeTokens {
  bg: string;
  cardBg: string;
  subtleBg: string;
  primary: string;
  primaryHover: string;
  primaryText: string;
  accent: string;
  accentSoftBg: string;
  textMain: string;
  textSecondary: string;
  border: string;
  inputBg: string;
  tableHeaderBg: string;
  rowHoverBg: string;
}

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  tokens: ThemeTokens;
}

const STORAGE_KEY = 'linkflow-theme';

const LIGHT_TOKENS: ThemeTokens = {
  bg: '#F0FDFA',
  cardBg: '#FFFFFF',
  subtleBg: '#F8FFFE',
  primary: '#115E59',
  primaryHover: '#0F766E',
  primaryText: '#FFFFFF',
  accent: '#2DD4BF',
  accentSoftBg: 'rgba(45, 212, 191, 0.14)',
  textMain: '#134E4A',
  textSecondary: '#64748B',
  border: '#D1E7E3',
  inputBg: '#FFFFFF',
  tableHeaderBg: '#F4FBF9',
  rowHoverBg: '#F0FDFA',
};

const DARK_TOKENS: ThemeTokens = {
  bg: '#0F172A',
  cardBg: '#1E293B',
  subtleBg: '#162032',
  primary: '#2DD4BF',
  primaryHover: '#5EEAD4',
  primaryText: '#0F172A',
  accent: '#5EEAD4',
  accentSoftBg: 'rgba(45, 212, 191, 0.14)',
  textMain: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#334155',
  inputBg: '#0F172A',
  tableHeaderBg: '#162032',
  rowHoverBg: 'rgba(51, 65, 85, 0.45)',
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return 'light';
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark: theme === 'dark',
      toggleTheme,
      setTheme,
      tokens: theme === 'dark' ? DARK_TOKENS : LIGHT_TOKENS,
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}