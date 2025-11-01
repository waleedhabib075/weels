import React from "react";
import { Image, Platform, StyleSheet, View } from "react-native";

interface LogoProps {
  scale?: number; // optional scale, default to match 40x40 logo size
}

export default function Logo({ scale = 1 }: LogoProps) {
  // Base size increased for better visibility
  const logoSize = 120 * scale; // will be 120 by default
  const fontSize = 32 * scale; // scale font proportionally

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/weels_official.png")}
        style={[styles.logo, { height: logoSize, width: logoSize * 1.2 }]}
        resizeMode="contain"
      />
      {/* <Text style={[styles.text, { fontSize }]}>weels</Text> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: 10,
    top: 35,
  },
  logo: {
    resizeMode: "contain",
    marginRight: 0,
  },
  text: {
    fontFamily:
      Platform.OS === "web" ? '"Utendo", sans-serif' : "Utendo-Regular",
    fontWeight: Platform.OS === "web" ? "400" : "normal",
    letterSpacing: 0.1,
    color: "#000000",
    includeFontPadding: false,
    textAlignVertical: "center",
    paddingLeft: 5,
    fontSize: 25,
  },
});
