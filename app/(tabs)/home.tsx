import SocialIcons from "@/components/SocialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#000000", "#1a1a1a", "#ffffff"]}
        style={styles.heroContainer}
      >
        <View style={styles.socialIconsContainer}>
          <SocialIcons />
        </View>
        <View style={styles.heroTextMobile}>
          <Text style={styles.heroHeadingMobile}>
            Finding and maintaining{"\n"}
            your perfect used car
          </Text>
        </View>
        <View style={styles.heroImageContainerMobile}>
          <Image
            source={require("../../assets/images/lamboo.png")}
            style={styles.heroImageMobile}
            resizeMode="contain"
          />
          <Text
            style={styles.aboutLink}
            onPress={() => router.push("/aboutWeels")}
          >
            About weels
          </Text>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      >
        {/* Additional content */}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  heroContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: screenWidth,
    height: screenHeight,
  },
  heroContentMobile: {
    marginTop: 20, // Adjusted to move text to the top
    alignItems: "center",
  },
  heroTextMobile: {
    marginTop: screenHeight * 0.2, // Adjusted to make text visible
    alignItems: "center",
  },
  heroHeadingMobile: {
    fontSize: 32, // Increased font size
    fontWeight: "bold",
    textAlign: "center",
    color: "white",
  },
  heroImageContainerMobile: {
    marginTop: 20,
    alignItems: "center",
  },
  heroImageMobile: {
    width: "90%", // Increased car image size
    height: 300, // Adjusted height for better visibility
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: screenHeight * 0.05, // Adjust top position
    left: screenWidth * 0.001, // Adjust left position
  },
  logo: {
    width: screenWidth * 0.15,
    height: screenHeight * 0.05,
  },
  mainContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  carImage: {
    width: 200,
    height: 200,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    padding: screenWidth * 0.03, // 3% of screen width
    marginBottom: screenHeight * 0.03, // Add margin from bottom
  },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 10, // Rounded corners
    padding: screenHeight * 0.02, // 2% of screen height
    width: "40%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5, // Shadow for Android
  },
  buttonText: {
    color: "#fff",
    fontSize: screenWidth * 0.045, // 4.5% of screen width
    fontWeight: "bold",
  },
  featuredCarsContainer: {
    width: "100%",
    padding: screenWidth * 0.03, // 3% of screen width
  },
  sectionTitle: {
    fontSize: screenWidth * 0.055, // 5.5% of screen width
    fontWeight: "bold",
    marginBottom: screenHeight * 0.02, // 2% of screen height
    color: "#333", // Dark text color
  },
  socialIconsContainer: {
    position: "absolute",
    top: screenHeight * 0.03, // Lowered position for better visibility
    left: 0,
    right: 0,
    zIndex: 10,
    paddingTop: 10,
    backgroundColor: "#000", // Optional: to match the header bg
    alignItems: "center",
  },
  aboutLink: {
    marginTop: 10,
    fontSize: 18,
    color: "#007BFF", // Styled link
    textDecorationLine: "underline",
  },
});
