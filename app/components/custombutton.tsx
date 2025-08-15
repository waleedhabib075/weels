import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
};

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress, icon, style }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      {icon && <Ionicons name={icon} size={20} color="#fff" style={styles.buttonIcon} />}
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center", // ensures vertical centering
    backgroundColor: "#2C4EEE",
    paddingVertical: 10,
    
    paddingHorizontal: 16, // consistent side padding
    borderRadius: 8,
    width: 200,
    height: 44,
  },
  buttonIcon: {
    marginRight: 8, // fixed space between icon and text
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default CustomButton;
