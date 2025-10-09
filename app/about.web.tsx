"use client";
import Layout from "@/components/layout";
import { getFontStyle } from "@/utils/fontHelper";
import { useRouter } from "expo-router";
import { 
  Dimensions, 
  Image, 
  StyleSheet, 
  Text, 
  View,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { useMemo } from "react";

export default function AboutScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  
  const isMobile = width < 768;
  const isSmallMobile = width < 640;
  const isVerySmallHeight = height < 700;
  
  const styles = useMemo(() => StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: isMobile ? 40 : 60,
    },
    backButtonContainer: {
      paddingTop: isMobile ? 140 : 20,
      paddingLeft: isMobile ? 16 : 20,
      paddingBottom: isMobile ? 4 : 10,
    },
    backButton: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      minWidth: 80,
    },
    section: {
      paddingTop: isMobile ? 8 : 40,
      paddingHorizontal: isSmallMobile ? 16 : isMobile ? 20 : 40,
      paddingBottom: isMobile ? 16 : 20,
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "center",
    },
    sectionHeading: {
      fontSize: isSmallMobile ? 20 : isMobile ? 22 : 30,
      ...getFontStyle("Montserrat", "700"),
      color: "#2C4EEE",
      marginBottom: isSmallMobile ? 10 : isMobile ? 12 : 18,
      textAlign: "center",
    },
    imageContainer: { 
      width: "100%", 
      alignItems: "center", 
      marginBottom: isSmallMobile ? 12 : isMobile ? 16 : 24,
    },
    aboutImage: {
      width: isMobile ? "100%" : "80%",
      height: isVerySmallHeight 
        ? height * 0.18 
        : isSmallMobile 
          ? height * 0.2 
          : isMobile 
            ? height * 0.22 
            : height * 0.3,
      maxHeight: isSmallMobile ? 150 : isMobile ? 200 : 400,
    },
    textContainer: { 
      maxWidth: isMobile ? width - (isSmallMobile ? 32 : 40) : 600, 
      alignItems: "flex-start",
      width: "100%",
    },
    paragraph: { 
      fontSize: isSmallMobile ? 14 : isMobile ? 15 : 18, 
      color: "#000", 
      marginBottom: isSmallMobile ? 10 : isMobile ? 12 : 15, 
      lineHeight: isSmallMobile ? 21 : isMobile ? 23 : 27,
    },
    bold: { 
      fontWeight: "bold" 
    },
    bulletList: { 
      width: "100%", 
      paddingLeft: isSmallMobile ? 16 : 20, 
      marginBottom: isSmallMobile ? 10 : isMobile ? 12 : 15,
    },
    bulletItem: { 
      fontSize: isSmallMobile ? 14 : isMobile ? 15 : 18, 
      color: "#000", 
      marginBottom: isSmallMobile ? 7 : isMobile ? 8 : 9, 
      lineHeight: isSmallMobile ? 21 : isMobile ? 23 : 27,
    },
  }), [width, height, isMobile, isSmallMobile, isVerySmallHeight]);
  
  return (
    <Layout>
      <View style={styles.container}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={isMobile}
        >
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
        </ScrollView>
      </View>
    </Layout>
  );
}