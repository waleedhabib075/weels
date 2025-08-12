import React from "react";
import { View, Image, Text, StyleSheet, Platform } from "react-native";

interface LogoProps {
  scale?: number; // optional scale, default to match 40x40 logo size
}

export default function Logo({ scale = 40 / 60 }: LogoProps) {
  // 60 is original base size, scale to make logo 40 (40/60 = 0.666...)
  const logoSize = 60 * scale; // will be 40 by default
  const fontSize = 30 * scale; // scale font proportionally

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/weelzLogo.png")}
        style={[styles.logo, { width: logoSize, height: logoSize }]}
        resizeMode="contain"
      />
      <Text style={[styles.text, { fontSize }]}>weels</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: 10,
  },
  logo: {
    resizeMode: "contain",
    marginRight: 0,
  },
  text: {
    fontFamily:
      Platform.OS === "web" ? '"Poppins", sans-serif' : "Poppins-Regular",
    fontWeight: Platform.OS === "web" ? "400" : "normal",
    letterSpacing: 0.1,
    color: "#000000",
    includeFontPadding: false,
    textAlignVertical: "center",
  },
});
