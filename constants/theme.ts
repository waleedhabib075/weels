 // File: app/constants/theme.ts

import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Using literal types for fontWeight that match React Navigation's expected values
type FontWeight = '400' | '500' | '600' | '700' | '800' | '900' | 'normal' | 'bold';

// Theme configuration object
const theme = {
  // Colors
  colors: {
    // Primary colors
    primary: '#2C4EEE',
    primaryLight: '#2D3640',
    primaryDark: '#0D1620',
    grey:'#D3D3D3',
    
    // Secondary colors
    secondary: '#0000', // A blue color that complements dark primary
    secondaryLight: '#47A3FF',
    secondaryDark: '#0063CC',
    
    // UI colors
    background: '#F8F8F8',
    secondaryBackground: '#FFFFFF',
    card: '#FFFFFF',
    text: {
      primary: '#333333',
      secondary: '#666666',
      light: '#999999',
      inverse: '#FFFFFF',
    },
    border: '#E0E0E0',
    error: '#FF3B30',
    success: '#34C759',
    warning: '#FF9500',
    info: '#007AFF',
    
    // Specific component colors
    button: {
      primary: '#FFEA00',
      secondary: '#F0F0F0',
      disabled: '#CCCCCC',
    },
    input: {
      background: '#F8F8F8',
      border: '#DDDDDD',
      focus: '#1E90FF',
    },
  },
  
  // Typography
  typography: {
    // Font families
    fontFamily: {
      primary: 'Utendo-Regular, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      secondary: 'System', // Fallback font
    },
    
    // Font sizes
    fontSize: {
      xxs: 10,
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 28,
    },
    
    // Font weights - using proper literals that match React Navigation's types
    fontWeight: {
      regular: '400' as FontWeight,
      medium: '500' as FontWeight,
      semiBold: '600' as FontWeight,
      bold: '700' as FontWeight,
    },
    
    // Line heights
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      loose: 1.8,
    },
    
    // Predefined text styles
    textStyle: {
      header: {
        fontSize: 24,
        fontWeight: '600' as FontWeight,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      subheader: {
        fontSize: 18,
        fontWeight: '600' as FontWeight,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      title: {
        fontSize: 16,
        fontWeight: '600' as FontWeight,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      body: {
        fontSize: 16,
        fontWeight: '400' as FontWeight,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      caption: {
        fontSize: 14,
        fontWeight: '400' as FontWeight,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
      small: {
        fontSize: 12,
        fontWeight: '400' as FontWeight,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      },
    },
  },
  
  // Spacing
  spacing: {
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    xxxl: 48,
    
    // Screen padding
    screenPadding: 15,
  },
  
  // Border radius
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 10,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  
  // Shadows
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 5,
    },
  },
  
  // Screen sizes
  screen: {
    width,
    height,
  },
  
  // Component-specific styles
  components: {
    button: {
      height: 48,
      paddingHorizontal: 20,
      borderRadius: 10,
    },
    input: {
      height: 48,
      borderRadius: 10,
      paddingHorizontal: 16,
    },
    modal: {
      width: width * 0.85,
      borderRadius: 10,
      padding: 20,
    },
    card: {
      borderRadius: 10,
      padding: 15,
      marginBottom: 8,
    },
  },
  
  // Animation durations
  animation: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
};

export default theme;