import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function RepairScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Repair Screen!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
