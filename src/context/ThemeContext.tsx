import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark';

interface AppColors {
  background: string;
  card: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  danger: string;
  success: string;
  warning: string;
}

interface ThemeContextValue {
  mode: ThemeMode;
  colors: AppColors;
  isLoadingTheme: boolean;
  setMode: (mode: ThemeMode) => Promise<void>;
  toggleMode: () => Promise<void>;
}

const THEME_KEY = '@taskflow/theme_mode';

const lightColors: AppColors = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  text: '#0F172A',
  mutedText: '#64748B',
  border: '#E2E8F0',
  primary: '#2563EB',
  danger: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
};

const darkColors: AppColors = {
  background: '#0B1220',
  card: '#1E293B',
  text: '#E2E8F0',
  mutedText: '#94A3B8',
  border: '#334155',
  primary: '#60A5FA',
  danger: '#F87171',
  success: '#4ADE80',
  warning: '#FBBF24',
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [mode, setModeState] = useState<ThemeMode>('light');
  const [isLoadingTheme, setIsLoadingTheme] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;

    async function bootstrapTheme(): Promise<void> {
      try {
        const savedMode = await AsyncStorage.getItem(THEME_KEY);
        if (mounted && (savedMode === 'light' || savedMode === 'dark')) {
          setModeState(savedMode);
        }
      } finally {
        if (mounted) {
          setIsLoadingTheme(false);
        }
      }
    }

    bootstrapTheme();

    return () => {
      mounted = false;
    };
  }, []);

  const setMode = useCallback(async (nextMode: ThemeMode) => {
    setModeState(nextMode);
    await AsyncStorage.setItem(THEME_KEY, nextMode);
  }, []);

  const toggleMode = useCallback(async () => {
    const next = mode === 'light' ? 'dark' : 'light';
    await setMode(next);
  }, [mode, setMode]);

  const colors = mode === 'light' ? lightColors : darkColors;

  const value = useMemo(
    () => ({
      mode,
      colors,
      isLoadingTheme,
      setMode,
      toggleMode,
    }),
    [colors, isLoadingTheme, mode, setMode, toggleMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider.');
  }
  return context;
}
