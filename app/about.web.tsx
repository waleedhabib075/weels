"use client";
import Layout from "@/components/layout";
import { getFontStyle } from "@/utils/fontHelper";
import { useRouter } from "expo-router";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const isDesktop = Dimensions.get("window").width >= 768;

export default function AboutScreen() {
  const router = useRouter();

  return (
    <Layout>
      <View style={styles.backButtonContainer}>
        {/* <CustomButton
          title="Back"
          onPress={() => router.push("/")}
          icon="arrow-back"
          style={styles.backButton}
        /> */}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionHeading}>OUR MISSION</Text>
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/car.png")}
            style={styles.aboutImage}
            resizeMode="contain"
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.paragraph}>
            <Text style={styles.bold}>weels</Text> is on a mission to empower
            car owners.
          </Text>
          <Text style={styles.paragraph}>
            A car is your lifeline to work, school, and your daily activities.
          </Text>
          <Text style={styles.paragraph}>
            It should be reliable, low cost, attractive, and fun.
          </Text>
          <Text style={styles.paragraph}>
            We'll look out for your best interest in buying and maintaining your
            car by:
          </Text>
          <View style={styles.bulletList}>
            <Text style={styles.bulletItem}>
              • Searching for a reliable, maintainable, and good-value car.
            </Text>
            <Text style={styles.bulletItem}>
              • Informing you of needed repairs and guiding you to trustworthy
              service.
            </Text>
          </View>
          <Text style={styles.paragraph}>
            Join our Mailing List to see how we plan to{" "}
            <Text style={styles.bold}>"OCCUPY BIG AUTO"</Text>
          </Text>
        </View>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  backButtonContainer: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 100,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 80,
  },
  section: {
    padding: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    top: 100,
  },
  sectionHeading: {
    fontSize: 30,
    ...getFontStyle("Montserrat", "700"),
    color: "#2C4EEE",
    marginBottom: 18,
  },
  imageContainer: { width: "100%", alignItems: "center", marginBottom: 24 },
  aboutImage: {
    width: isDesktop ? "80%" : "100%",
    height: SCREEN_HEIGHT * 0.3,
    maxHeight: 400,
  },
  textContainer: { maxWidth: 600, alignItems: "flex-start" },
  paragraph: { fontSize: 18, color: "#000", marginBottom: 15, lineHeight: 27 },
  bold: { fontWeight: "bold" },
  bulletList: { width: "100%", paddingLeft: 20, marginBottom: 15 },
  bulletItem: { fontSize: 18, color: "#000", marginBottom: 9, lineHeight: 27 },
});
