"use client";
import Layout from "@/components/layout";
import { getFontStyle } from "@/utils/fontHelper";
import { useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

export default function AboutScreen() {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isSmallMobile = width < 640;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: "#fff",
          top: 40,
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
          color: "#0f9336",
          marginBottom: isSmallMobile ? 20 : isMobile ? 24 : 32,
          textAlign: "left",
        },
        textContainer: {
          maxWidth: isMobile
            ? width - (isSmallMobile ? 32 : 40)
            : Math.min(width * 0.9, 1200),
          alignItems: "flex-start",
          alignSelf: "center",
          width: isMobile ? "100%" : "auto",
          textAlign: "left",
          marginTop: isMobile ? 28 : 36,
        },
        paragraph: {
          fontSize: isSmallMobile ? 18 : isMobile ? 20 : 22,
          ...getFontStyle("Montserrat", "400"),
          color: "#1a1a1a",
          marginBottom: isSmallMobile ? 12 : isMobile ? 14 : 18,
          lineHeight: isSmallMobile ? 26 : isMobile ? 28 : 32,
          textAlign: "left",
        },
        bold: {
          fontWeight: "bold",
        },
        bulletList: {
          width: "100%",
          maxWidth: "100%",
          paddingLeft: isSmallMobile ? 12 : 16,
          marginBottom: isSmallMobile ? 12 : isMobile ? 14 : 18,
          alignItems: "flex-start",
        },
        bulletItem: {
          fontSize: isSmallMobile ? 18 : isMobile ? 20 : 22,
          ...getFontStyle("Montserrat", "400"),
          color: "#1a1a1a",
          marginBottom: isSmallMobile ? 10 : isMobile ? 12 : 16,
          lineHeight: isSmallMobile ? 26 : isMobile ? 28 : 32,
          textAlign: "left",
        },
      }),
    [width, isMobile, isSmallMobile]
  );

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
                  • to maintaining your car through an honest and expert
                  technician.
                </Text>
              </View>
              <Text style={styles.paragraph}>
                <Text style={styles.bold}>Join our Mailing List </Text>to see
                how we're revolutionizing car ownership.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Layout>
  );
}
