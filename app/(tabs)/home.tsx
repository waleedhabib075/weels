import React from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      >
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/weelzLogo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.mainContent}>
          <Text style={styles.title}>
            Searching, buying, and maintaining your perfect used car
          </Text>
          <Image
            source={require("../../assets/images/lamboo.png")}
            style={styles.carImage}
            resizeMode="contain"
          />
        </View>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Search Cars</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>View Deals</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.featuredCarsContainer}>
          <Text style={styles.sectionTitle}>Featured Cars</Text>
          {/* Add carousel or grid here */}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9", // Light background
    paddingHorizontal: screenWidth * 0.05, // 5% of screen width
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: screenHeight * 0.05, // Adjust top position
    left: screenWidth * 0.05, // Adjust left position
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
});
