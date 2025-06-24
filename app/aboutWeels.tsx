import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import CustomBottomNavigation from "./components/customBottomNavigation";

export default function AboutWeels() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>About weels</Text>
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/car.png")}
            style={styles.aboutImage}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.text}>
          weels is on a mission to empower car owners.{"\n\n"}A car is your
          lifeline to work, school, and your daily activities.{"\n\n"}
          It should be reliable, low cost, attractive, and fun.{"\n\n"}
          we'el look out for your best interest in buying and maintaining your
          car.{"\n\n"}
          You're now in control.
        </Text>
      </View>
      <CustomBottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 0,
    margin: 0,
  },
  card: {
    backgroundColor: "#f5f5f5",
    borderRadius: 20,
    padding: 24,
    width: "90%",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 0,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
    color: "#222",
    zIndex: 2,
  },
  text: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginTop: 8,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 16,
    marginTop: 0,
  },
  aboutImage: {
    width: 260, // Make image bigger
    height: 160,
    marginBottom: 8,
    marginTop: -12, // Pull image closer to heading
  },
});
