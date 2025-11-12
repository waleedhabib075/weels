import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
};

const PaymentButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  icon,
  style,
}) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color="#fff"
          style={styles.buttonIcon}
        />
      )}
      <Text style={styles.buttonText}>{title.toUpperCase()}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // ... existing code ...
  button: {
    flexDirection: "row",
    alignItems: "center", // vertical alignment
    justifyContent: "center", // horizontal centering
    backgroundColor: "#0f9336",
    paddingHorizontal: 16,
    borderRadius: 8,
    minHeight: 45,
    flexWrap: "nowrap", // prevents text wrapping
  },
  buttonIcon: {
    width: 24, // fixed width so all icons take equal horizontal space
    textAlign: "center",
    marginRight: 8, // spacing between icon and text
    alignItems: "center", // centers icon within its container
    justifyContent: "center", // centers icon within its container
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center", // centers text within its container
    flexShrink: 0, // prevents text from shrinking
    textTransform: "uppercase",
  },
  // ... existing code ...
});

export default PaymentButton;
