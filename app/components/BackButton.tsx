/**
 * @file BackButton.tsx
 * @description A reusable back button component with customizable styling and positioning.
 * Supports custom press handlers and various positioning options.
 * @version 1.0.0
 */

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from "react-native";

/**
 * Props for the BackButton component
 * @interface BackButtonProps
 * @property {() => void} [onPress] - Custom function to execute on button press
 * @property {string} [text="Back"] - Text to display next to the back icon
 * @property {ViewStyle} [style] - Additional styles for the button container
 * @property {TextStyle} [textStyle] - Additional styles for the button text
 * @property {'top'|'corner'|'top-right'|'bottom-left'} [position="corner"] - Position of the button on screen
 */
interface BackButtonProps {
  onPress?: () => void;
  text?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  position?: "top" | "corner" | "top-right" | "bottom-left";
}

/**
 * BackButton Component
 * 
 * A reusable back button that supports custom actions and positioning.
 * Falls back to router navigation if no custom handler is provided.
 * 
 * @component
 * @param {BackButtonProps} props - Component properties
 * @returns {JSX.Element} Rendered back button
 * 
 * @example
 * // Basic usage with default position
 * <BackButton />
 * 
 * @example
 * // With custom text and position
 * <BackButton text="Go Back" position="top" />
 * 
 * @example
 * // With custom press handler
 * <BackButton onPress={() => console.log('Custom back action')} />
 */
export default function BackButton({
  onPress,
  text = "Back",
  style,
  textStyle,
  position = "corner",
}: BackButtonProps) {
  const router = useRouter();

  /**
   * Handles the button press event.
   * Executes custom onPress handler if provided, otherwise uses router navigation.
   * @private
   */
  const handlePress = () => {
    if (onPress) {
      console.log("BackButton: Using custom onPress handler");
      onPress();
    } else {
      console.log("BackButton: Using default router.back()");
      // Always try to go back first, let the router handle navigation
      router.back();
    }
  };

  const buttonStyle =
    position === "top"
      ? defaultStyles.topButton
      : position === "top-right"
      ? defaultStyles.topRightButton
      : position === "bottom-left"
      ? defaultStyles.bottomLeftButton
      : defaultStyles.cornerButton;

  return (
    <TouchableOpacity style={[buttonStyle, style]} onPress={handlePress}>
      <Ionicons name="arrow-back" size={20} color="#0f9336" />
      <Text style={[defaultStyles.backButtonText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
}

/**
 * Default styles for the BackButton component
 * @type {Object}
 */
const defaultStyles = StyleSheet.create({
  /**
   * Styles for the corner button position (default)
   */
  cornerButton: {
    position: "absolute" as const,
    top: 60,
    left: 20,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingVertical: 12,
    paddingHorizontal: 8,
    zIndex: 1000,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  /**
   * Styles for the top-right positioned button
   */
  topRightButton: {
    position: "absolute" as const,
    top: 60,
    right: 20,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingVertical: 12,
    paddingHorizontal: 8,
    zIndex: 1000,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  /**
   * Styles for the top positioned button
   */
  topButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingVertical: 15,
    paddingHorizontal: 0,
    marginBottom: 20,
  },
  /**
   * Styles for the bottom-left positioned button
   */
  bottomLeftButton: {
    position: "absolute" as const,
    bottom: 80,
    left: 20,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingVertical: 12,
    paddingHorizontal: 8,
    zIndex: 9999,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
  },
  /**
   * Styles for the back button text
   */
  backButtonText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#0f9336",
    fontWeight: "700" as const,
    textTransform: "uppercase" as const
  }
});
