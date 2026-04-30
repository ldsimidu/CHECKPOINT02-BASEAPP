import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark';

interface AppColors {
  background: string;
  card: string;
  elevated: string;
  soft: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  primaryText: string;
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
  background: '#EFEFEA',
  card: '#FFFFFF',
  elevated: '#F7F7F5',
  soft: '#ECECE8',
  text: '#111111',
  mutedText: '#505050',
  border: '#D7D7D2',
  primary: '#F1CF65',
  primaryText: '#181818',
  danger: '#E95C57',
  success: '#CFE07F',
  warning: '#F1CF65',
};

const darkColors: AppColors = {
  background: '#2F302D',
  card: '#1F1F23',
  elevated: '#2B2C30',
  soft: '#3A3A40',
  text: '#F7F7F7',
  mutedText: '#B2B2B4',
  border: '#3B3C43',
  primary: '#F1CF65',
  primaryText: '#181818',
  danger: '#F06A65',
  success: '#C7DA7A',
  warning: '#F1CF65',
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
