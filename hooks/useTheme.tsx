// File: hooks/useTheme.tsx

import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import theme, {ThemeType} from '@/constants/theme';

// Create Theme Context
const ThemeContext = createContext<{
  theme: typeof theme;
  toggleTheme?: () => void;
}>({
  theme,
});

// Theme Provider Component
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(theme);

  // Optional: Toggle between light and dark theme
  const toggleTheme = () => {
    // This is a placeholder for future theme switching functionality
    console.log('Theme toggle functionality to be implemented');
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: currentTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// Hook to use the theme
export const useTheme = () => useContext(ThemeContext);

// Helper to create themed styles
export function createThemedStyles<T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>>(
  styleCreator: (theme: ThemeType) => T
) {
  return () => {
    const { theme } = useTheme();
    return StyleSheet.create(styleCreator(theme));
  };
}