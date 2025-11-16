/**
 * @file custombutton.tsx
 * @description A reusable button component with optional icon support.
 * Provides consistent styling and behavior across the application.
 * @version 1.0.0
 */

import { IconSymbol } from "@/components/ui/IconSymbol";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

/**
 * Props for the CustomButton component
 * @typedef {Object} CustomButtonProps
 * @property {string} title - The text to display on the button
 * @property {() => void} onPress - Function to call when the button is pressed
 * @property {string} [icon] - Optional icon name (supports IconSymbol names)
 * @property {ViewStyle} [style] - Additional styles to apply to the button
 */
type CustomButtonProps = {
  title: string;
  onPress: () => void;
  icon?: string;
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
      style={[styles.button, style, disabled && styles.disabledButton]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      {icon && (
        <IconSymbol
          name={icon as any}
          size={20}
          color="#fff"
          style={styles.buttonIcon}
        />
      )}
      <Text style={styles.buttonText} numberOfLines={1}>
        {title.toUpperCase()}
      </Text>
    </TouchableOpacity>
  );
};

/**
 * Styles for the CustomButton component
 * @type {Object}
 */
const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#0f9336",
    gap: 10, // ✅ easy spacing between icon and text
  },
  buttonIcon: {
    alignSelf: "center",
    textAlign: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textAlignVertical: "center",
    includeFontPadding: false,
    lineHeight: 20,
    textTransform: "uppercase",
    flexShrink: 1,
  },
  disabledButton: {
    opacity: 0.6,
  },
});

export default CustomButton;
