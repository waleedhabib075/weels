import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function aboutWeels() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionHeading}>About weels</Text>
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/car.png")}
            style={styles.aboutImage}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeading}>Our Mission</Text>
        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>weels</Text> is on a mission to change
            your car experience.
            {"\n\n"}
            We're committed to:
          </Text>

          <View style={styles.bulletList}>
            <Text style={styles.bulletItem}>
              • Honesty, trust, and transparency
            </Text>
            <Text style={styles.bulletItem}>
              • A holistic approach during the life of your car
            </Text>
          </View>

          <Text style={styles.paragraph}>
            A car is your lifeline to work, school, and all of your daily
            activities — and a significant expense.
          </Text>

          <Text style={styles.boldParagraph}>You deserve better.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f8ff", // Light blue background
    paddingHorizontal: 20,
    marginTop: 30,
  },
  section: {
    marginVertical: 20,
    backgroundColor: "#ffffff", // White background for sections
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 20,
    borderWidth: 1,
    borderColor: "#ddd", // Added subtle border
  },
  sectionHeading: {
    fontSize: 28, // Larger font size
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333", // Darker text color
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  aboutImage: {
    width: "100%", // Full width for better visual impact
    height: 250, // Adjusted height
    borderRadius: 10, // Slightly rounded corners
    marginBottom: 20,
  },
  textContainer: {
    marginTop: 20,
  },
  paragraph: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
    color: "#555", // Softer text color
  },
  bold: {
    fontWeight: "bold",
    color: "#000", // Bold text color
  },
  bulletList: {
    marginVertical: 10,
    paddingLeft: 20,
  },
  bulletItem: {
    fontSize: 16,
    textAlign: "left",
    marginBottom: 5,
    color: "#555",
  },
  boldParagraph: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    color: "#000",
  },
});
