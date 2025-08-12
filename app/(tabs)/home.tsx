import SocialIconsMobile from "@/components/SocialIconMobile";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useTheme } from "../../hooks/useTheme";

import theme from "@/constants/theme";
import { getFontStyle } from "@/utils/fontHelper";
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
import CustomBottomNavigation from "../components/customBottomNavigation";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <SafeAreaView style={styles.container}>
      {/* Weelz Logo Header */}
      
      
      <LinearGradient
        colors={["#000000", "#000000", "#ffffff"]}
        locations={[0, 0.5, 1]}
        style={styles.heroContainer}
      >
        <View style={styles.socialIconsContainer}>
          <SocialIconsMobile />

         
        </View>

        <View style={styles.heroContentCentered}>
          <Text style={styles.heroHeadingMobile}>
            Finding and maintaining{"\n"}
            your perfect used car
          </Text>

          <Image
            source={require("../../assets/images/lamboo.png")}
            style={styles.heroImageMobile}
            resizeMode="contain"
          />
           

          <TouchableOpacity
            style={styles.aboutButton}
            onPress={() => router.push("/aboutWeels")}
          >
            <Text style={styles.aboutButtonText}>About weels</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      >
        {/* Additional content */}
        
        {/* Logo and Text in bottom left corner */}
        <View style={styles.bottomLeftContainer}>
          <View style={styles.logoAndTextContainer}>
            <Image 
              source={require("../../assets/images/weelzLogo.png")} 
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.typewriterText}>weels</Text>
          </View>
        </View>
        
      </KeyboardAvoidingView>

      {/* Bottom navigation */}
      <CustomBottomNavigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bottomLeftContainer: {
    position: 'absolute',
    bottom: 75,
    left: -190,
    width: '100%',
    zIndex: 10,
  },
  logoAndTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: 20,
    width: '100%',
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 0,
  },
  typewriterText: {
    fontFamily: Platform.OS === 'web' ? '"Poppins", sans-serif' : 'Poppins-SemiBold',
    fontSize: 30,
    fontWeight: Platform.OS === 'web' ? '500' : 'normal',
    letterSpacing: 0.1,
    marginLeft: 2,
    color: '#000000',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  heroContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: screenWidth,
    height: screenHeight,
  },
  heroTextMobile: {
    marginBottom: 20,
    color: 'white',
  },
  heroImageContainerMobile: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginTop: 0, // Move image a little above
  },
  heroHeadingMobile: {
    fontSize: 24, // Increased font size
    fontWeight: "500",
    textAlign: "left",
    color: "white",
  },
  heroImageMobile: {
    width: screenWidth * 0.9,
    height: 300,
    marginVertical: 20,
  },
  heroContentCentered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 0,
    marginTop: screenHeight * 0.1, // Offset below social icons
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: screenHeight * 0.05, // Adjust top position
    left: screenWidth * 0.001, // Adjust left position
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
    marginBottom: screenHeight * 0.15, // Add margin from bottom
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
    alignItems: "flex-start",
  },
  aboutButton: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.screenPadding,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.primary, // Use primary color from theme
  },
  aboutButtonText: {
    color: "#fff", // White font
    ...getFontStyle("Montserrat", "600"),
    letterSpacing: 0.5, // Optional: for consistency
  },
});
