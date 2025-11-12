import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

type CustomButtonProps = {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
};

const CustomButton: React.FC<CustomButtonProps> = ({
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
  button: {
    flexDirection: "row",
    alignItems: "center", // ensures icon + text align vertically
    justifyContent: "center", // center both in the button
    backgroundColor: "#0f9336",
    paddingHorizontal: 16,
    borderRadius: 8,
    minHeight: 45,
  },
  buttonIcon: {
    marginRight: 8,
    alignSelf: "center", // makes sure the icon aligns with text middle
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textAlignVertical: "center", // fixes Android text vertical alignment
    includeFontPadding: false, // removes extra padding
    lineHeight: 20, // helps balance text height with icon
    textTransform: "uppercase",
  },
});

export default CustomButton;
