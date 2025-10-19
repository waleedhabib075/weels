/**
 * @file custombutton.tsx
 * @description A reusable button component with optional icon support.
 * Provides consistent styling and behavior across the application.
 * @version 1.0.0
 */

import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

/**
 * Props for the CustomButton component
 * @typedef {Object} CustomButtonProps
 * @property {string} title - The text to display on the button
 * @property {() => void} onPress - Function to call when the button is pressed
 * @property {keyof typeof Ionicons.glyphMap} [icon] - Optional Ionicons icon name
 * @property {ViewStyle} [style] - Additional styles to apply to the button
 */
type CustomButtonProps = {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  disabled?: boolean;
};

/**
 * CustomButton Component
 * 
 * A reusable button component that can display text and an optional icon.
 * Uses Ionicons for icons and supports custom styling.
 * 
 * @component
 * @param {CustomButtonProps} props - The component props
 * @returns {JSX.Element} The rendered button component
 * 
 * @example
 * // Basic usage
 * <CustomButton 
 *   title="Click me"
 *   onPress={() => console.log('Button pressed')}
 *   icon="add"
 *   style={{ backgroundColor: 'blue' }}
 * />
 */
const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  icon,
  style,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button, 
        style, 
        disabled && styles.disabledButton
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color="#fff"
          style={styles.buttonIcon}
        />
      )}
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

/**
 * Styles for the CustomButton component
 * @type {Object}
 */
const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#2C4EEE',
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonIcon: {
    marginRight: 8,
    alignSelf: "center", // makes sure the icon aligns with text middle
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    textAlignVertical: "center", // fixes Android text vertical alignment
    includeFontPadding: false, // removes extra padding
    lineHeight: 20, // helps balance text height with icon
  },
});

export default CustomButton;
