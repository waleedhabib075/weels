"use client";
import Layout from "@/components/layout";
import { Ionicons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  Image,
  ImageStyle,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewStyle,
} from "react-native";

interface Styles {
  container: ViewStyle;
  scrollContent: ViewStyle;
  contentWrapper: ViewStyle;
  textSection: ViewStyle;
  titleText: TextStyle;
  imageSection: ViewStyle;
  carImage: ImageStyle;
  buttonContainer: ViewStyle;
  button: ViewStyle;
  buttonText: TextStyle;
  buttonIcon: ViewStyle;
}

export default function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  // Mobile breakpoints
  const isExtraSmallMobile = width < 360; // Very small phones
  const isSmallMobile = width >= 360 && width < 480; // Small phones
  const isMediumMobile = width >= 480 && width < 640; // Medium phones
  const isLargeMobile = width >= 640 && width < 768; // Large phones/phablets
  const isTabletPortrait = width >= 768 && width < 900; // Small tablets

  // Desktop breakpoints
  const isSmallDesktop = width >= 900 && width < 1024; // Small desktop/tablet landscape
  const isMediumDesktop = width >= 1024 && width < 1280; // Medium desktop
  const isLargeDesktop = width >= 1280 && width < 1536; // Large desktop
  const isExtraLargeDesktop = width >= 1536 && width < 1920; // XL desktop
  const isUltraLargeDesktop = width >= 1920; // 4K and above

  // Height breakpoints
  const isExtraShortScreen = height < 568; // iPhone SE, very short
  const isShortScreen = height >= 568 && height < 667; // iPhone 8
  const isMediumScreen = height >= 667 && height < 800; // Standard phones
  const isTallScreen = height >= 800 && height < 900; // Tall phones
  const isExtraTallScreen = height >= 900; // Very tall screens

  // Combined checks
  const isMobile = width < 768;
  const isDesktop = width >= 768;

  // Get responsive values
  const getFontSize = () => {
    if (isExtraSmallMobile) return 24;
    if (isSmallMobile) return 26;
    if (isMediumMobile) return 28;
    if (isLargeMobile) return 30;
    if (isTabletPortrait) return 32;
    if (isSmallDesktop) return 34;
    if (isMediumDesktop) return 36;
    if (isLargeDesktop) return 38;
    if (isExtraLargeDesktop) return 42;
    if (isUltraLargeDesktop) return 46;
    return 26;
  };

  const getLineHeight = () => {
    if (isExtraSmallMobile) return 28;
    if (isSmallMobile) return 30;
    if (isMediumMobile) return 32;
    if (isLargeMobile) return 34;
    if (isTabletPortrait) return 36;
    if (isSmallDesktop) return 40;
    if (isMediumDesktop) return 44;
    if (isLargeDesktop) return 50;
    if (isExtraLargeDesktop) return 54;
    if (isUltraLargeDesktop) return 60;
    return 30;
  };

  const getPadding = () => {
    if (isExtraSmallMobile) return 12;
    if (isSmallMobile) return 14;
    if (isMediumMobile) return 16;
    if (isLargeMobile) return 18;
    if (isTabletPortrait) return 24;
    if (isSmallDesktop) return 28;
    if (isMediumDesktop) return 32;
    if (isLargeDesktop) return 40;
    if (isExtraLargeDesktop) return 48;
    if (isUltraLargeDesktop) return 56;
    return 16;
  };

  const getTextPaddingTop = () => {
    if (isExtraShortScreen) return 30;
    if (isShortScreen) return 40;
    if (isMediumScreen && isMobile) return 50;
    if (isTallScreen && isMobile) return 60;
    if (isMobile) return 55;
    return 60;
  };

  const getImageHeight = () => {
    if (isExtraShortScreen) return height * 0.15;
    if (isShortScreen) return height * 0.18;
    if (isMediumScreen && isMobile) return height * 0.2;
    if (isTallScreen && isMobile) return height * 0.22;
    if (isExtraTallScreen && isMobile) return height * 0.24;
    if (isTabletPortrait) return height * 0.28;
    if (isDesktop) return height * 0.3;
    return height * 0.2;
  };

  const getMaxImageHeight = () => {
    if (isExtraSmallMobile) return 140;
    if (isSmallMobile) return 160;
    if (isMediumMobile) return 200;
    if (isLargeMobile) return 240;
    if (isTabletPortrait) return 300;
    if (isSmallDesktop) return 320;
    if (isMediumDesktop) return 350;
    if (isLargeDesktop) return 400;
    if (isExtraLargeDesktop) return 450;
    if (isUltraLargeDesktop) return 500;
    return 200;
  };

  const getImageWidth = () => {
    if (isExtraSmallMobile) return "95%";
    if (isSmallMobile) return "90%";
    if (isMediumMobile) return "88%";
    if (isLargeMobile) return "85%";
    if (isTabletPortrait) return "80%";
    if (isSmallDesktop) return "75%";
    if (isMediumDesktop) return "70%";
    if (isLargeDesktop) return "65%";
    if (isExtraLargeDesktop) return "60%";
    if (isUltraLargeDesktop) return "55%";
    return "90%";
  };

  const getButtonPaddingBottom = () => {
    if (isExtraShortScreen) return 40;
    if (isShortScreen) return 45;
    if (isMediumScreen && isMobile) return 50;
    if (isTallScreen && isMobile) return 55;
    if (isExtraTallScreen && isMobile) return 60;
    if (isTabletPortrait) return 60;
    return 70;
  };

  const getButtonMinWidth = () => {
    if (isExtraSmallMobile) return 110;
    if (isSmallMobile) return 120;
    if (isMediumMobile) return 130;
    if (isLargeMobile) return 140;
    if (isTabletPortrait) return 150;
    if (isDesktop) return 160;
    return 120;
  };

  const getButtonGap = () => {
    if (isExtraSmallMobile) return 12;
    if (isSmallMobile) return 15;
    if (isMediumMobile) return 18;
    if (isLargeMobile) return 20;
    if (isTabletPortrait) return 24;
    if (isDesktop) return 28;
    return 15;
  };

  const getContentGap = () => {
    if (isExtraShortScreen) return 20;
    if (isShortScreen && isMobile) return 25;
    if (isMediumScreen && isMobile) return 30;
    if (isTallScreen && isMobile) return 35;
    if (isExtraTallScreen && isMobile) return 40;
    return isMobile ? 30 : 0;
  };

  const getImagePaddingVertical = () => {
    if (isExtraShortScreen) return 15;
    if (isShortScreen) return 20;
    if (isMediumScreen && isMobile) return 25;
    if (isTallScreen && isMobile) return 30;
    if (isMobile) return 28;
    if (isTabletPortrait) return 30;
    return 40;
  };

  const styles = useMemo(
    (): Styles =>
      StyleSheet.create<Styles>({
        container: {
          flex: 1,
          width: "100%",
        },
        scrollContent: {
          flexGrow: 1,
          width: "100%",
        },
        contentWrapper: {
          flex: 1,
          width: "100%",
          padding: getPadding(),
          justifyContent: isMobile ? "center" : "space-between",
          minHeight: height,
          gap: getContentGap(),
        },
        textSection: {
          width: "100%",
          alignItems: "center",
          paddingHorizontal: isMobile ? 8 : 16,
          paddingTop: getTextPaddingTop(),
        },
        titleText: {
          color: "#ffffff",
          fontWeight: "700",
          fontSize: getFontSize(),
          lineHeight: getLineHeight(),
          textAlign: "left",
          textShadowColor: "rgba(0, 0, 0, 0.8)",
          textShadowOffset: { width: 0, height: 2 },
          textShadowRadius: 8,
        },
        imageSection: {
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: getImagePaddingVertical(),
        },
        carImage: {
          width: getImageWidth(),
          height: getImageHeight(),
          aspectRatio: 1.5,
          maxWidth: 700,
          maxHeight: getMaxImageHeight(),
        },
        buttonContainer: {
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: getButtonGap(),
          paddingHorizontal: getPadding(),
          paddingBottom: getButtonPaddingBottom(),
          flexWrap: "wrap",
          width: "100%",
        },
        button: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2C4EEE",
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderRadius: 8,
          minWidth: getButtonMinWidth(),
        },
        buttonText: {
          color: "#fff",
          fontSize: 16,
          fontWeight: "500",
          textAlignVertical: "center",
          includeFontPadding: false,
          lineHeight: 20,
        },
        buttonIcon: {
          marginRight: 8,
          alignSelf: "center",
        },
      }),
    [width, height, isMobile, isDesktop]
  );

  return (
    <Layout>
      <SafeAreaView style={{ flex: 1, width: "100%" }}>
        <LinearGradient
          colors={["#000000", "#1a1a1a", "#ffffff"]}
          style={styles.container}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={styles.contentWrapper}>
              <View style={styles.textSection}>
                <Text style={styles.titleText}>
                  Finding and maintaining{"\n"}your perfect used car
                </Text>
              </View>

              <View style={styles.imageSection}>
                <Image
                  source={require("../assets/images/homecar.png")}
                  style={styles.carImage}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/join")}
                >
                  <View style={styles.buttonIcon}>
                    <Ionicons name="mail" size={24} color="white" />
                  </View>
                  <Text style={styles.buttonText}>Join</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/about")}
                >
                  <View style={styles.buttonIcon}>
                    <Ionicons
                      name="information-circle"
                      size={24}
                      color="white"
                    />
                  </View>
                  <Text style={styles.buttonText}>About</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </Layout>
  );
}