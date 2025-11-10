import { useRouter } from "expo-router";
import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import BackButton from "./components/BackButton";
import CustomBottomNavigation from "./components/customBottomNavigation";

export default function Aboutweels() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <BackButton
        text="Back"
        position="bottom-left"
        onPress={() => router.push("/(tabs)/home")}
      />
      <View style={styles.card}>
        <Text style={styles.heading}>About weels</Text>
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/car.png")}
            style={styles.aboutImage}
            resizeMode="contain"
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            A car is your lifeline for work, school, and other activities.
          </Text>
          <Text style={styles.paragraph}>
            It should be reliable, low cost, attractive, and fun.
          </Text>
          <Text style={styles.paragraph}>
            But, car ownership is difficult and expensive.
          </Text>
          <Text style={styles.paragraph}>
            Our goal is to be your trusted advisor:
          </Text>
          <View style={styles.bulletList}>
            <Text style={styles.bulletItem}>
              • from finding a reliable car at an affordable cost
            </Text>
            <Text style={styles.bulletItem}>
              • to maintaining your car through an honest and expert technician.
            </Text>
          </View>
          <Text style={styles.paragraph}>
            Join our Mailing List to see how we're revolutionizing car
            ownership.
          </Text>
        </View>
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
    marginBottom: 100,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
    color: "#222",
    zIndex: 2,
  },
  textContainer: {
    width: "100%",
    alignItems: "flex-start",
    marginTop: 8,
  },
  paragraph: {
    fontSize: 16,
    color: "#333",
    textAlign: "left",
    marginBottom: 12,
    lineHeight: 22,
  },
  bold: {
    fontWeight: "bold",
  },
  bulletList: {
    paddingLeft: 10,
    marginBottom: 12,
  },
  bulletItem: {
    fontSize: 16,
    color: "#333",
    textAlign: "left",
    marginBottom: 8,
    lineHeight: 22,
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
