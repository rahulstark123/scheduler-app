import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appearance } from 'react-native';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  colors: typeof LightColors;
}

const LightColors = {
  background: '#FFFFFF',
  surface: '#F7F9FC',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#666666',
  textMuted: '#94A3B8',
  border: '#F0F0F0',
  primary: '#000000',
  danger: '#FF3B30',
  accent: '#0066CC',
};

const DarkColors = {
  background: '#000000',
  surface: '#121212',
  card: '#1C1C1E',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#636366',
  border: '#2C2C2E',
  primary: '#FFFFFF',
  danger: '#FF453A',
  accent: '#0A84FF',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');

  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const isDark = theme === 'dark';
  const colors = isDark ? DarkColors : LightColors;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme, setTheme: setThemeState, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
