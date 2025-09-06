import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface BackButtonProps {
  onPress?: () => void;
  text?: string;
  style?: any;
  textStyle?: any;
  position?: "top" | "corner" | "top-right" | "bottom-left";
}

export default function BackButton({
  onPress,
  text = "Back",
  style,
  textStyle,
  position = "corner",
}: BackButtonProps) {
  const router = useRouter();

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
      <Ionicons name="arrow-back" size={20} color="#2C4EEE" />
      <Text style={[defaultStyles.backButtonText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
}

const defaultStyles = {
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
  topButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingVertical: 15,
    paddingHorizontal: 0,
    marginBottom: 20,
  },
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
  backButtonText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#2C4EEE",
    fontWeight: "500" as const,
  },
};
