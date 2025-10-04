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

  const isVerySmall = height < 600;
  const isSmallHeight = height < 700;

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
          minHeight: height,
        },
        contentWrapper: {
          flex: 1,
          width: "100%",
          padding: width < 640 ? 12 : width < 1024 ? 20 : 32,
          justifyContent: "space-evenly",
        },
        textSection: {
          width: "100%",
          alignItems: "center",
          paddingHorizontal: 16,
          flex: 1,
          justifyContent: "center",
          minHeight: height * 0.25,
        },
        titleText: {
          color: "#ffffff",
          fontWeight: "700",
          fontSize:
            width >= 1280
              ? 40
              : width >= 1024
                ? 36
                : width >= 768
                  ? 28
                  : width >= 640
                    ? 22
                    : isVerySmall
                      ? 16
                      : 18,
          lineHeight:
            width >= 1280
              ? 56
              : width >= 1024
                ? 44
                : width >= 768
                  ? 36
                  : width >= 640
                    ? 28
                    : isVerySmall
                      ? 22
                      : 24,
          textAlign: "left",
          textShadowColor: "rgba(0, 0, 0, 0.8)",
          textShadowOffset: { width: 0, height: 2 },
          textShadowRadius: 8,
          maxWidth: "90%",
        },
        imageSection: {
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          flex: 1.5,
          minHeight: height * 0.35,
        },
        carImage: {
          width:
            width >= 1280
              ? "60%"
              : width >= 1024
                ? "70%"
                : width >= 768
                  ? "80%"
                  : "90%",
          height: undefined,
          aspectRatio: 1.5,
          maxWidth: 700,
          maxHeight: height * 0.35,
          bottom: height * 0.05,
        },
        buttonContainer: {
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: width < 640 ? 15 : 24,
          paddingHorizontal: 20,
          flexWrap: "wrap",
          width: "100%",
          flex: 0.8,
          minHeight: height * 0.15,
        },

        button: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#2C4EEE",
          paddingHorizontal: 16,
          borderRadius: 8,
          minHeight: 45,
          minWidth: width < 640 ? 110 : 150,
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
    [width, height, isVerySmall, isSmallHeight]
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
